"use server";

import { OrderStatus } from "@/generated/prisma";
import { prisma } from "@/lib/prisma";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export const switchOrderStatus = async ({
  orderId,
  status,
}: {
  orderId: string;
  status: OrderStatus;
}) => {
  const { getPermissions } = getKindeServerSession();
  const response = await getPermissions();
  console.log(response);
  const isAdmin = response?.permissions.includes("order-administrator");
  if (!isAdmin) {
    throw new Error("Unauthorized");
  }
  const updateResponse = await prisma.order.update({
    where: {
      id: orderId,
    },
    data: {
      status,
    },
  });
  if (!updateResponse.id) {
    throw new Error("Internal server error");
  }
};
