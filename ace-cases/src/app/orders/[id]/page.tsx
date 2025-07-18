import { configuration, Order, ShippingAddress } from "@/generated/prisma";
import React from "react";

type DecodedData = {
  configuration: configuration;
  shippingAddress: ShippingAddress;
} & Order;
async function viewOrderPage({
  searchParams,
  params,
}: {
  searchParams: Promise<{ data: string }>;
  params: Promise<{ id: string }>;
}) {
  const { data } = await searchParams;
  // decode
  const decoded: DecodedData = JSON.parse(
    Buffer.from(data, "base64").toString()
  );
  console.log("decoded", decoded);
  const { configuration, shippingAddress, amount, status, id } = decoded;
  const { color } = configuration;
  const statusHeading =
    status === "awaiting_shipment"
      ? "Your order has been confirmed!"
      : status === "on_the_way"
      ? "Your case is on the way!"
      : "Your order has been delivered.";
  const statusMessage =
    status === "awaiting_shipment"
      ? "We’ve received your order! It will be packed and shipped shortly."
      : status === "on_the_way"
      ? "Your order is on the way. Sit tight — it's headed to your doorstep!"
      : "Your package has been delivered. Thank you for shopping with us!";
  return (
    <div className="bg-white">
      <div className="mx-auto  max-w-3xl px-4 py-16 sm:px-6 sm:py-24  lg:px-8">
        <div className="max-w-xl ">
          <p className="text-base font-medium text-primary">Thank you!</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl ">
            {statusHeading}{" "}
          </h1>
          <p className="mt-2 text-base text-zinc-500">{statusMessage}</p>
          <div className="mt-12 text-sm font-medium">
            <p className="text-zinc-900">Order ID</p>
            <p className="mt-2 text-zinc-500">{id}</p>
          </div>
        </div>
        <div className="mt-10 border-t border-zinc-200">
          <div className="mt-10 flex flex-auto flex-col">
            <h4 className="text-zinc-900 font-semibold">
              You made a great choice!
            </h4>
            <p className="mt-2 text-sm text-zinc-600">
              We at AceCases believe in delivering the best quality products to
              our customers. We offer a year of print guarantee: If your case
              isn't of high quality or there are any defects we will replace
              your case with a brand new case for free.
            </p>
          </div>
        </div>
        <div className="flex space-x-6 overflow-hidden mt-4 rounded-xl bg-gray-900/5 ring-1 ring-inset ring-gray-900/10 lg:rounded-2xl"></div>
      </div>
    </div>
  );
}

export default viewOrderPage;
