import PhonePreview from "@/components/molecules/phone-preview";
import { configuration, Order, ShippingAddress } from "@/generated/prisma";
import { formatPrice } from "@/lib/utils";
import React from "react";

type DecodedData = {
  configuration: configuration;
  shippingAddress: ShippingAddress;
} & Order;
async function viewOrderPage({
  searchParams,
}: {
  searchParams: Promise<{ data: string }>;
  params: Promise<{ id: string }>;
}) {
  const { data } = await searchParams;
  // decode
  const decoded: DecodedData = JSON.parse(
    Buffer.from(data, "base64").toString()
  );
  const { configuration, shippingAddress, amount, status, id, isPaid } =
    decoded;
  const { color, croppedImageurl } = configuration;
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
          <p className="text-base font-medium text-primary">
            Thank you {shippingAddress.receiverName}!
          </p>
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
        <div className="flex space-x-6 overflow-hidden mt-4 rounded-xl bg-gray-900/5 ring-1 ring-inset ring-gray-900/10 lg:rounded-2xl">
          <PhonePreview color={color!} croppedImageUrl={croppedImageurl!} />
        </div>
        <div className="grid grid-cols-2 gap-x-6 py-10 text-sm">
          <div>
            <p className="font-medium text-gray-900">Shipping Address</p>
            <div className="mt-2 text-zinc-700">
              <address className="font-normal">
                <span className="block">{shippingAddress.address}</span>
                <span className="block capitalize">
                  {shippingAddress.localLevel}
                </span>
                <span className="block capitalize">
                  {shippingAddress.city}, {shippingAddress.province}
                </span>
              </address>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-6 border-t border-zinc-200 py-10 text-sm">
          <div>
            <p className="font-medium text-zinc-900">Payment Status</p>
            <p className="mt-2 text-zinc-700">Paid</p>
          </div>
          <div>
            <p className="font-medium text-zinc-900">Shipping Method</p>
            <p className="mt-2 text-zinc-700">
              Nepal Can Move, can take upto 3 working days
            </p>
          </div>
        </div>
        <div className="space-y-6 border-t pt-10 border-zinc-200 text-sm">
          <div className="flex  justify-between">
            <p className="font-medium text-zinc-900">Sub total</p>
            <p className=" text-zinc-700">
              {formatPrice(amount - shippingAddress.deliveryCharge)}
            </p>
          </div>
          <div className="flex  justify-between">
            <p className="font-medium text-zinc-900">Shipping Charge</p>
            <p className=" text-zinc-700">
              {formatPrice(shippingAddress.deliveryCharge)}
            </p>
          </div>
          <div className="flex  justify-between">
            <p className="font-medium text-zinc-900">Total</p>
            <p className=" text-zinc-700">{formatPrice(amount)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default viewOrderPage;
