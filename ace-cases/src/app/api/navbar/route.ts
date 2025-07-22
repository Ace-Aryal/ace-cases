import { prisma } from "@/lib/prisma";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  const { getUser } = getKindeServerSession();
  try {
    const user = await getUser();
    console.log("user", user);
    if (!user) {
      throw new Error("Unauthorized");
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
    return NextResponse.json(
      {
        data: {
          cartResponse,
          orderResponse,
        },
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Server error" },
      { status: 500 }
    );
  }
}
