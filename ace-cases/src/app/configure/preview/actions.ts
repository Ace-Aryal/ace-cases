"use server";

import { PRODUCT_PRICES } from "@/config/products";
import { prisma } from "@/lib/prisma";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export const createCheckoutSession = async ({
  configId,
}: {
  configId: string;
}) => {
  // note : never pass risky information like this from clinet via server actions or api , these should always
  // be called from server and used here internally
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
};
