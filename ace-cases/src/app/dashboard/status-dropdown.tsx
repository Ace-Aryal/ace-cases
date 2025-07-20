"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { OrderStatus } from "@/generated/prisma";
import { cn } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";
import { Check, ChevronsUpDown } from "lucide-react";
import React from "react";
import { switchOrderStatus } from "./actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

function StatusDropdown({
  id,
  orderStatus,
}: {
  id: string;
  orderStatus: OrderStatus;
}) {
  const router = useRouter();
  const { mutate: changeOrderStatus, isPending } = useMutation({
    mutationKey: ["switch-order-status"],
    mutationFn: switchOrderStatus,
    onError: (error) => toast.error(error.message),
    onSuccess: () => {
      router.refresh();
      toast.success("Order status changed sucessfully for order " + id);
    },
  });
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          disabled={isPending}
          variant={"outline"}
          className="w-52 flex justify-between items-center capitalize"
        >
          {isPending ? "Updating..." : orderStatus.replaceAll("_", " ")}
          <ChevronsUpDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="space-y-1">
        {Object.keys(OrderStatus).map((status) => (
          <DropdownMenuItem
            onClick={() =>
              changeOrderStatus({ orderId: id, status: status as OrderStatus })
            }
            key={status}
            className={cn(
              "capitalize w-52 flex justify-between items-center text-sm p-1.5 ",
              {
                "bg-gray-100": orderStatus === status,
              }
            )}
          >
            {status.replaceAll("_", " ")}{" "}
            {orderStatus === status && (
              <Check className="h-4 w-4 text-green-600" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default StatusDropdown;
