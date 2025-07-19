import { Button } from "@/components/ui/button";
import {
  Cart,
  configuration,
  Order,
  ShippingAddress,
} from "@/generated/prisma";
import { mapOrderStatus } from "@/lib/utils";

import {
  BadgeCheck,
  Clock,
  PackageCheck,
  Phone,
  Rainbow,
  Smartphone,
} from "lucide-react";
import Link from "next/link";

interface CartCardProps {
  orderObject: {
    configuration: configuration;
  } & Cart;
}

export default function CartCard({ orderObject }: CartCardProps) {
  const { configuration, id } = orderObject;
  const { color, model, id: configId } = configuration;
  const productName = `AceCases ${configuration.material!} ${configuration.finish!}   phone case`;
  const base64 = Buffer.from(JSON.stringify(orderObject)).toString("base64");

  return (
    <div className="border border-gray-300 rounded-xl p-3 bg-gray-50 space-y-1  ">
      <div className="flex items-center gap-2 mb-2">
        <span className=" text-lg font-semibold leading-tight">
          {productName}
        </span>
      </div>

      <div className="flex items-center gap-2 ">
        <BadgeCheck className="w-4 h-4" />
        <span className="text-sm capitalize">Color: {color}</span>
      </div>

      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4" />
        <span className="text-sm text-gray-500 capitalize">{model}</span>
      </div>
      <div className="mt-3 flex flex-col gap-2">
        <Link
          href={`/cart/${id}?data=${base64}`}
          className="w-full cursor-pointer"
        >
          <Button className="w-full">View Item</Button>
        </Link>
        <Link
          href={`/configure/preview?id=${configId}`}
          className="w-full cursor-pointer"
        >
          <Button
            variant="outline"
            className="bg-gray-50 border-green-600 text-green-600 w-full"
          >
            Checkout
          </Button>
        </Link>
      </div>
    </div>
  );
}
