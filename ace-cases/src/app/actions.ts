"use server";
import { prisma } from "@/lib/prisma";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { error } from "console";

export async function getOrdersAndCartStats() {
  const { getUser } = getKindeServerSession();
  try {
    const user = await getUser();
    console.log("user", user);
    if (!user) {
      return {
        error: "No user found",
        cartResponse: null,
        orderResponse: null,
      };
    }
    const [cartResponse, orderResponse] = await Promise.all([
      prisma.cart.count({
        where: {
          userId: user.id,
        },
      }),
      prisma.order.count({
        where: {
          isPaid: true,
          userId: user.id,
        },
      }),
    ]);
    console.log(cartResponse, orderResponse);
    return {
      error: null,
      cartResponse,
      orderResponse,
    };
  } catch (error) {
    console.error(error);
    return {
      error,
      cartResponse: null,
      orderResponse: null,
    };
  }
}
