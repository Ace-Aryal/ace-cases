import PhonePreview from "@/components/molecules/phone-preview";
import { Button } from "@/components/ui/button";
import {
  Cart,
  configuration,
  Order,
  ShippingAddress,
} from "@/generated/prisma";
import { formatPrice } from "@/lib/utils";
import { Check } from "lucide-react";
import Link from "next/link";
import React from "react";

type DecodedData = {
  configuration: configuration;
} & Cart;
async function ViewCartpage({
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
  const { configuration } = decoded;
  const {
    color,
    croppedImageurl,
    model,
    material,
    finish,
    id: configId,
  } = configuration;

  return (
    <div className="bg-white">
      <div className="mx-auto  max-w-3xl px-4 py-16 sm:px-6 sm:py-24  lg:px-8">
        <div className="max-w-xl ">
          <p className="text-base font-medium text-primary">
            Hello dear customer!
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl ">
            Your own design in your cart!
          </h1>
          <p className="mt-2 text-base text-zinc-500">{}</p>
        </div>
        <div className="mt-10 border-t border-zinc-200">
          <div className="mt-10 flex flex-auto flex-col">
            <h4 className="text-zinc-900 font-semibold">
              You made a great design!
            </h4>
            <p className="mt-2 text-sm text-zinc-600">
              We at AceCases believe in delivering the best customized phone
              cases for our customers. Your imagination and our execution. Order
              now to get one for you or your special person.
            </p>
          </div>
        </div>
        <div className="flex space-x-6 overflow-hidden mt-4 rounded-xl bg-gray-900/5 ring-1 ring-inset ring-gray-900/10 lg:rounded-2xl">
          <PhonePreview color={color!} croppedImageUrl={croppedImageurl!} />
        </div>

        <div className="w-full mt-8 border p-4 border-gray-300 bg-gray-50 rounded-lg flex flex-col gap-1">
          <p className="font-medium text-lg">Specifications</p>
          <div className="w-full grid grid-cols-3">
            <span className="col-span-2">Color</span>
            <span className="capitalize">{color}</span>
          </div>
          <div className="w-full grid grid-cols-3">
            <span className="col-span-2">Phone Model</span>
            <span className="capitalize">{model}</span>
          </div>
          <div className="w-full grid grid-cols-3">
            <span className="col-span-2">Material</span>
            <span className="capitalize">{material}</span>
          </div>
          <div className="w-full grid grid-cols-3">
            <span className="col-span-2">Finish</span>
            <span className="capitalize">{finish}</span>
          </div>
          <div className="w-full h-px bg-gray-200 mt-4" />
          <Link href={`/configure/preview?id=${configId}`} className="mt-2">
            <Button className="">Checkout</Button>
          </Link>
        </div>

        <ul className="mx-auto mt-8">
          <li>
            <div className="flex gap-2  items-center">
              <Check className="h-4 w-4 text-green-600" /> Delivery all over
              Kathmandu valley{" "}
            </div>
          </li>
          <li>
            <div className="flex gap-2  items-center">
              <Check className="h-4 w-4 text-green-600" /> Delivery outside
              valley on demand{" "}
            </div>
          </li>
          <li>
            <div className="flex gap-2  items-center">
              <Check className="h-4 w-4 text-green-600" /> High quality printing{" "}
            </div>
          </li>
          <li>
            <div className="flex gap-2  items-center">
              <Check className="h-4 w-4 text-green-600" /> Durable material{" "}
            </div>
          </li>
          <li>
            <div className="flex gap-2  items-center">
              <Check className="h-4 w-4 text-green-600" /> Active customer
              support{" "}
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ViewCartpage;
