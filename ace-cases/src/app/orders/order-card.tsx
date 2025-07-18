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
  const productName = `AceCases ${configuration.material!} ${configuration.finish!}   phone case`;
  const base64 = Buffer.from(JSON.stringify(orderObject)).toString("base64");

  return (
    <Link href={`orders/${id}?data=${base64}`}>
      {" "}
      <div className="border border-green-600 rounded-xl p-4 space-y-1 bg-green-50 text-green-600">
        <div className="flex items-center gap-2">
          <span className=" text-lg font-medium leading-tight">
            {productName}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <BadgeCheck className="w-4 h-4" />
          <span className="text-sm">{mapOrderStatus(status)}</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span className="text-sm">Orderd: {createdAt.toDateString()}</span>
        </div>
      </div>
    </Link>
  );
}
