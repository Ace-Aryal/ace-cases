"use server";

import { PRODUCT_PRICES } from "@/config/products";
import { Order } from "@/generated/prisma";
import { prisma } from "@/lib/prisma";
import { NEPALMOBILEREGEX } from "@/lib/utils";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import z from "zod";
import { v4 as uuidV4 } from "uuid";
import { generateEsewaSignature } from "@/lib/generateEsewaSignature";

const shippingAddressSchema = z.object({
  province: z.string(),
  city: z.string().min(3),
  deliveryCharge: z.number().min(0, "Invalid delivery charge"),
  localLevel: z.string().min(3),
  street: z.string().min(3),
  address: z.string().min(5),
  phoneNumber: z
    .string()
    .regex(NEPALMOBILEREGEX, "Invalid Nepal mobile number"),
});
const checkoutSchema = z.object({
  shippingAddress: shippingAddressSchema,
});
const requiredEnvVars = [
  "NEXT_PUBLIC_BASE_URL",
  "ESEWA_MERCHANT_CODE",
  "ESEWA_SECRET_KEY",
];

type CheckoutSchema = z.infer<typeof checkoutSchema>;
// check at last all the schema are valid for order object
type ShippingAddressSchema = z.infer<typeof shippingAddressSchema>;
export const createCheckoutSession = async ({
  configId,
  noOfItems,
  shippingAddress,
}: {
  configId: string;
  noOfItems: number;
  shippingAddress: ShippingAddressSchema;
}) => {
  for (const envVar of requiredEnvVars) {
    if (!process.env[envVar]) {
      throw new Error("Environment varibale not found " + envVar);
    }
  }
  // note : never pass risky information like this from clinet via server actions or api , these should always
  // be called from server and used here internally
  if (noOfItems > 10 || noOfItems < 1) {
    throw new Error("Invalid quantity: " + noOfItems);
  }
  const configuration = await prisma.configuration.findUnique({
    where: {
      id: configId,
    },
  });
  if (!configuration) {
    throw new Error("Can't find configuration");
  }
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  if (!user) {
    throw new Error("Unauthorized : not logged in");
  }
  // this math also happens on server directly via database data
  const { material, finish } = configuration;
  let totalprice = PRODUCT_PRICES.material[material!];
  if (finish === "textured") {
    totalprice += PRODUCT_PRICES.finished.textured;
  }
  totalprice = noOfItems * totalprice;
  let order: Order | undefined = undefined;
  const existingOrder = await prisma.order.findFirst({
    where: {
      userId: user.id,
      configurationId: configuration.id,
    },
  });
  // order gets created but only gets the paid turned true if payment is sucessful
  const isInCart = await prisma.cart.findFirst({
    where: {
      configurationId: configuration.id,
    },
  });
  if (isInCart?.id) {
    const response = await prisma.cart.delete({
      where: {
        id: isInCart?.id,
      },
    });
    if (!response.id) {
      throw new Error("Failed to clear cart");
    }
  }
  if (existingOrder) {
    order = existingOrder;
  } else {
    order = await prisma.order.create({
      data: {
        shippingAddress: {
          create: shippingAddress,
        },
        amount: totalprice,
        numberOfItems: noOfItems,
        user: { connect: { id: user.id } },
        configuration: { connect: { id: configId } },
      },
    });
  }
  //
  console.log("initiating esewa payment");
  //

  const esewaConfig = {
    amount: totalprice,
    tax_amount: "0",
    total_amount: totalprice + shippingAddress.deliveryCharge,
    transaction_uuid: order.id,
    product_code: process.env.ESEWA_MERCHANT_CODE,
    product_service_charge: "0",
    product_delivery_charge: shippingAddress.deliveryCharge,
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
    failure_url: `${process.env.NEXT_PUBLIC_BASE_URL}`,
    signed_field_names: "total_amount,transaction_uuid,product_code",
  };
  const signatureString = `total_amount=${esewaConfig.total_amount},transaction_uuid=${esewaConfig.transaction_uuid},product_code=${esewaConfig.product_code}`;
  const signature = generateEsewaSignature(
    process.env.ESEWA_SECRET_KEY!,
    signatureString
  );
  console.log("eSewa config:", { ...esewaConfig, signature });
  return {
    order,
    esewa: {
      ...esewaConfig,
      signature,
      product_service_charge: Number(esewaConfig.product_service_charge),
      product_delivery_charge: Number(esewaConfig.product_delivery_charge),
      tax_amount: Number(esewaConfig.tax_amount),
      total_amount: Number(esewaConfig.total_amount),
    },
  };
};

export const addToCartServerAction = async ({
  configurationId,
  userId,
}: {
  configurationId: string;
  userId: string;
}) => {
  if (!configurationId) {
    throw new Error("Configuration not found");
  }
  if (!userId) {
    throw new Error("Invalid user");
  }
  const cartAlreadyExists = await prisma.cart.findFirst({
    where: {
      configurationId,
    },
  });
  if (cartAlreadyExists) {
    throw new Error("Item already added to cart");
  }
  const createCartResponse = await prisma.cart.create({
    data: {
      user: { connect: { id: userId } },
      configuration: { connect: { id: configurationId } },
    },
  });
  if (!createCartResponse.id) {
    throw new Error("Failed to add item to cart");
  }
  return createCartResponse;
};

// export const finishOrder = async ({ paymentId }) => {
//   //
// };
