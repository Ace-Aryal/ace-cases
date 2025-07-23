import MaxWidthComponent from "@/components/containers/max-width-container";
import React from "react";
import OrderCard from "./order-card";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { prisma } from "@/lib/prisma";
import { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";
export const metadata: Metadata = constructMetadata({
  title: "Your orders ",
});
async function ViewOrdersPage() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  if (!user) {
    return (
      <MaxWidthComponent className=" flex justify-center items-center h-full w-full py-8">
        <p>Sorry ! Unable to get authenticate you. Please login</p>
      </MaxWidthComponent>
    );
  }
  const orders = await prisma.order.findMany({
    where: {
      userId: user.id,
      isPaid: true,
    },
    include: {
      configuration: true,
      shippingAddress: true,
    },
  });
  return (
    <MaxWidthComponent className=" flex justify-center py-8">
      <div className="max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-8">
          Your orders
        </h1>
        {orders.length > 0 ? (
          <div className="w-fit grid grid-cols-1 gap-6 sm:grid-cols-3">
            {orders.map((order) => {
              return <OrderCard key={order.id} orderObject={order} />;
            })}
          </div>
        ) : (
          <p>Your order list is empty</p>
        )}
      </div>
    </MaxWidthComponent>
  );
}

export default ViewOrdersPage;
