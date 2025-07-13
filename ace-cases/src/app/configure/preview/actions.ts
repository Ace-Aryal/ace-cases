"use server";

import { PRODUCT_PRICES } from "@/config/products";
import { Order } from "@/generated/prisma";
import { prisma } from "@/lib/prisma";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export const createCheckoutSession = async ({
  configId,
  noOfItems,
}: {
  configId: string;
  noOfItems: number;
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
        amount: totalprice,
        numberOfItems: noOfItems,
        configurationId: configuration.id,
        userId: user.id,
      },
    });
  }
};
