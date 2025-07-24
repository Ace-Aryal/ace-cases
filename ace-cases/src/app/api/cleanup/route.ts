import cloudinary from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
const oneMinuteAgo = new Date(Date.now() - 60 * 1000);
// const sevenDaysAgo = new Date();
// sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
// const fiveDaysAgo = new Date();
// fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
const sevenDaysAgo = oneMinuteAgo;
const fiveDaysAgo = oneMinuteAgo;
export async function GET() {
  try {
    const staleOrders = await prisma.order.findMany({
      where: {
        OR: [
          {
            status: "delivered",
            updatedAt: {
              lt: fiveDaysAgo,
            },
          },
          {
            isPaid: false,
            updatedAt: { lt: sevenDaysAgo },
          },
        ],
      },
      include: {
        configuration: true,
      },
    });
    console.log("stale orders", staleOrders);
    const staleCarts = await prisma.cart.findMany({
      where: {
        createdAt: {
          lt: sevenDaysAgo,
        },
      },
      include: {
        configuration: true,
      },
    });
    console.log("stale carts", staleCarts);
    const orderDeleteResponse = await prisma.order.deleteMany({
      where: {
        OR: [
          {
            status: "delivered",
            updatedAt: {
              lt: fiveDaysAgo,
            },
          },
          {
            isPaid: false,
            updatedAt: { lt: sevenDaysAgo },
          },
        ],
      },
    });
    console.log(orderDeleteResponse, "orders delete");
    const staleCartsDeleteResponse = await prisma.cart.deleteMany({
      where: {
        createdAt: {
          lt: sevenDaysAgo,
        },
      },
    });
    console.log(staleCartsDeleteResponse, "cart delete");
    const userDeleteResponse = await prisma.user.deleteMany({
      where: {
        AND: {
          Order: {
            none: {},
          },
        },
      },
    });
    console.log("user delete response", userDeleteResponse);
    const shippingAddressDeleteResponse =
      await prisma.shippingAddress.deleteMany({
        where: {
          Order: {
            none: {},
          },
        },
      });
    console.log(
      shippingAddressDeleteResponse,
      "shipping address delete response"
    );

    const staleOrderImagesId = staleOrders.map(({ configuration }) => [
      configuration.id,
      configuration.croppedImagePublicId,
    ]);
    const staleCartImagesId = staleCarts.map(({ configuration }) => [
      configuration.id,
      configuration.croppedImagePublicId,
    ]);
    const allStaleImagesId = [
      ...staleOrderImagesId.flat(),
      ...staleCartImagesId.flat(),
    ];
    const deleteImagesPromise = allStaleImagesId.map(async (imageId, index) => {
      if (typeof imageId === "string") {
        const result = await cloudinary.uploader.destroy(imageId);
        console.log("Result for index ", index, " ", result);
        return result;
      }
      return null;
    });

    const deleteResults = await Promise.all(deleteImagesPromise);
    console.log("delete all images, result", deleteResults);
    return NextResponse.json(
      {
        success: "All done",
      },
      {
        status: 200,
      }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Server error",
      },
      {
        status: 500,
      }
    );
  }
}
