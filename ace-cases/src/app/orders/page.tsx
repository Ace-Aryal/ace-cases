import MaxWidthComponent from "@/components/containers/max-width-container";
import React from "react";
import OrderCard from "./order-card";

function ViewOrdersPage() {
  return (
    <MaxWidthComponent className=" flex justify-center py-8">
      <div className="max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-center mb-8">
          Your orders
        </h1>
        <div className="w-fit grid grid-cols-1 sm:grid-cols-3">
          <OrderCard
            productName="Ace Cases Silicone Textured Phone Case"
            orderedAt="2025-05-05"
            status="On the way"
          />
        </div>
      </div>
    </MaxWidthComponent>
  );
}

export default ViewOrdersPage;
