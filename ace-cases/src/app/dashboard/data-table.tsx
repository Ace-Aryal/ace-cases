"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import {
  ArrowUpDown,
  ChevronDown,
  Download,
  MoreHorizontal,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  caseColor,
  CaseFinish,
  CaseMaterial,
  configuration,
  Order,
  OrderStatus,
  ShippingAddress,
  User,
} from "@/generated/prisma";
import { cn, formatPrice } from "@/lib/utils";
import StatusDropdown from "./status-dropdown";
import Link from "next/link";
import { capitalize } from "@/lib/capitalize";
import { printingPdfData } from "../download/printing/inner-page";
import { shippingPdfData } from "../download/shipping/inner-page";

export const columns: ColumnDef<TableData>[] = [
  {
    accessorKey: "id",
    header: "Order ID",
    cell: ({ row }) => <div className="">{row.getValue("id")}</div>,
  },
  {
    accessorKey: "createdAt",
    header: ({ column }) => {
      return (
        <Button
          className="px-0"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Ordered At
          <ArrowUpDown />
        </Button>
      );
    },
    cell: ({ row }) => {
      const orderedAt: Date = row.getValue("createdAt");

      return <div className="pl-3">{orderedAt.toDateString()}</div>;
    },
  },

  {
    // this is the way to do for the nested objects
    id: "receiver", // or "userEmail" to be more precise
    accessorFn: (row) => row.shippingAddress.receiverName,
    header: "Reciever",
    cell: ({ getValue }) => getValue(),
    filterFn: "includesString", // built-in string matchinga
  },
  {
    // this is the way to do for the nested objects
    id: "user", // or "userEmail" to be more precise
    accessorFn: (row) => row.user.email,
    header: "Email",
    cell: ({ getValue }) => getValue(),
    filterFn: "includesString", // built-in string matching
  },
  {
    accessorKey: "isPaid",
    header: "paid",
    cell: ({ row }) => {
      const isPaid: boolean = row.getValue("isPaid");

      return (
        <div
          className={cn(" font-medium text-center rounded-lg", {
            "text-red-600 bg-red-100": !isPaid,
            "text-green-600 bg-green-100": isPaid,
          })}
        >
          {isPaid ? "Yes" : "No"}
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: () => <div className="">Status</div>,
    cell: ({ row }) => {
      const status: OrderStatus = row.getValue("status");

      return <StatusDropdown id={row.getValue("id")} orderStatus={status} />;
    },
  },
  {
    accessorKey: "amount",
    header: () => <div className="">Amount</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("amount"));

      const formatted = formatPrice(amount);

      return <div className=" font-medium">{formatted}</div>;
    },
  },
  {
    id: "actions",
    enableHiding: false,
    header: () => <p className="text-right">Download Data</p>,
    cell: ({ row }) => {
      const {
        configuration,
        shippingAddress,
        id: orderId,
        user,
      } = row.original;
      const {
        color,
        material,
        model,
        finish,
        originalImageUrl,
        croppedImageurl,
      } = configuration;

      const { email } = user;
      const printingPdfData: printingPdfData = {
        receiverName: shippingAddress.receiverName,
        orderId,
        material: material as CaseMaterial,
        color: color as caseColor,
        model: model as string,
        finish: finish as CaseFinish,
        originalImageUrl,
        croppedImageurl: croppedImageurl as string,
        email,
      };

      const shippingPdfData: shippingPdfData = {
        shippingAddress,
        color: color as caseColor,
        email,
        name: `AceCases ${capitalize(model!)} ${capitalize(
          finish!
        )} ${capitalize(material!)} phone case`,
        orderId,
      };
      const printingDataEncoded = Buffer.from(
        JSON.stringify(printingPdfData)
      ).toString("base64");
      const shippingDataEncoded = Buffer.from(
        JSON.stringify(shippingPdfData)
      ).toString("base64");
      return (
        <div className="flex gap-2 w-full justify-end">
          <Button className="cursor-pointer">
            <Link
              href={`/download/printing?id=${printingDataEncoded}`}
              className="flex gap-1 items-center text-sm"
            >
              <Download className="h-4 w-4 text-white" /> Printing
            </Link>
          </Button>

          <Button
            variant={"outline"}
            className="cursor-pointer border-green-600 border text-green-600"
          >
            <Link
              href={`/download/shipping?id=${shippingDataEncoded}`}
              className="flex gap-1 items-center text-sm"
            >
              <Download className="h-4 w-4 " /> Shipping
            </Link>
          </Button>
        </div>
      );
    },
  },
];

type TableData = {
  shippingAddress: ShippingAddress;
  user: User;
  configuration: configuration;
} & Order;

export function DashboardDatatable({ orders }: { orders: TableData[] }) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [pagination, setPagination] = React.useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const table = useReactTable({
    data: orders,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
      pagination,
    },
  });

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Filter emails..."
          value={(table.getColumn("user")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("user")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="ml-auto">
              Columns <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell className="py-1.25" key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
