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
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error("Environment varibale not found " + envVar);
  }
}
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
  totalprice *= noOfItems;
  let order: Order | undefined = undefined;
  const existingOrder = await prisma.order.findFirst({
    where: {
      userId: user.id,
      configurationId: configuration.id,
    },
  });
  // order gets created but only gets the paid turned true if payment is sucessful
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
  return order;
};
