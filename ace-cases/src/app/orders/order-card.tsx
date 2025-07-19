import { Button } from "@/components/ui/button";
import { configuration, Order, ShippingAddress } from "@/generated/prisma";
import { mapOrderStatus } from "@/lib/utils";
import { BadgeCheck, Clock, PackageCheck } from "lucide-react";
import Link from "next/link";

interface OrderCardProps {
  orderObject: {
    configuration: configuration;
    shippingAddress: ShippingAddress;
  } & Order;
}

export default function OrderCard({ orderObject }: OrderCardProps) {
  const { createdAt, status, configuration, id } = orderObject;
  const productName = `AceCases ${configuration.finish!} ${configuration.material!}  phone case`;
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
        <span className="text-sm">{mapOrderStatus(status)}</span>
      </div>

      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4" />
        <span className="text-sm text-gray-500">
          Orderd: {createdAt.toDateString()}
        </span>
      </div>
      <div className="mt-3">
        <Link
          href={`/orders/${id}?data=${base64}`}
          className="w-full cursor-pointer"
        >
          <Button className="w-full">View Order</Button>
        </Link>
      </div>
    </div>
  );
}
