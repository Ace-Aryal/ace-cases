import { BadgeCheck, Clock, PackageCheck } from "lucide-react";
import Link from "next/link";

interface OrderCardProps {
  productName: string;
  status: string;
  orderedAt: string;
}

export default function OrderCard({
  productName,
  status,
  orderedAt,
}: OrderCardProps) {
  return (
    <Link href="/">
      {" "}
      <div className="border border-green-600 rounded-xl p-4 space-y-1 bg-white text-green-600">
        <div className="flex items-center gap-2">
          <span className=" text-lg font-medium leading-tight">
            {productName}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <BadgeCheck className="w-4 h-4" />
          <span className="text-sm">{status}</span>
        </div>

        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span className="text-sm">Orderd: {orderedAt}</span>
        </div>
      </div>
    </Link>
  );
}
