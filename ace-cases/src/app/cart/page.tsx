import MaxWidthComponent from "@/components/containers/max-width-container";
import React from "react";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { prisma } from "@/lib/prisma";
import CartCard from "./cart-card";
import { Metadata } from "next";
import { constructMetadata } from "@/lib/utils";
export const metadata: Metadata = constructMetadata({
  title: "Your Cart ",
});
async function ViewCartsPage() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  if (!user) {
    return (
      <MaxWidthComponent className=" flex justify-center items-center h-full w-full py-8">
        <p>Sorry ! Unable to get authenticate you. Please login</p>
      </MaxWidthComponent>
    );
  }
  const cart = await prisma.cart.findMany({
    where: {
      userId: user.id,
    },
    include: {
      configuration: true,
    },
  });
  return (
    <MaxWidthComponent className=" flex justify-center py-8">
      <div className="max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-8">
          Your cart
        </h1>
        {cart.length > 0 ? (
          <div className="w-fit grid grid-cols-1 gap-6 sm:grid-cols-3">
            {cart.map((cartItem) => {
              return <CartCard key={cartItem.id} orderObject={cartItem} />;
            })}
          </div>
        ) : (
          <p>Your cart is empty</p>
        )}
      </div>
    </MaxWidthComponent>
  );
}

export default ViewCartsPage;
