import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { Download } from "lucide-react";
import { notFound } from "next/navigation";
import React from "react";
import StatusDropdown from "./status-dropdown";

async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ page: number }>;
}) {
  let { page } = await searchParams;
  if (!page) {
    page = 1;
  }
  const { getPermissions } = getKindeServerSession();
  const permissionsObj = await getPermissions();
  const isAdmin = permissionsObj?.permissions.includes("order-administrator");
  if (!isAdmin) {
    notFound();
  }
  const limit = 3;
  const orders = await prisma.order.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      user: true,
      shippingAddress: true,
    },
    skip: (page - 1) * limit,
    take: limit,
  });
  const totalPages = await prisma.order.count();
  const lastWeekSum = await prisma.order.aggregate({
    where: {
      isPaid: true,
      createdAt: {
        gte: new Date(new Date().setDate(new Date().getDate() - 7)),
      },
    },
    _sum: {
      amount: true,
    },
  });
  const lastMonthSum = await prisma.order.aggregate({
    where: {
      isPaid: true,
      createdAt: {
        gte: new Date(new Date().setDate(new Date().getDate() - 10)),
      },
    },
    _sum: {
      amount: true,
    },
  });
  const WEEKLY_GOAL = 60_000;
  const MONTHLY_GOAL = 250_000;
  return (
    <div className="flex min-h-screen w-full bg-muted/40 px-2">
      <div className="max-w-7xl flex flex-col sm:gap-4 w-full mx-auto sm:py-4">
        <div className="flex flex-col gap-16">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader className="">
                <CardDescription>Last Week</CardDescription>
                <CardTitle className="text-4xl">
                  {formatPrice(lastWeekSum._sum.amount ?? 0)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm  text-muted-foreground">
                  of {formatPrice(WEEKLY_GOAL)} goal
                </div>
              </CardContent>
              <CardFooter>
                <Progress
                  value={((lastWeekSum._sum.amount ?? 0) / WEEKLY_GOAL) * 100}
                />
              </CardFooter>
            </Card>
            <Card>
              <CardHeader className="">
                <CardDescription>Last Month</CardDescription>
                <CardTitle className="text-4xl">
                  {formatPrice(lastWeekSum._sum.amount ?? 0)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm  text-muted-foreground">
                  of {formatPrice(MONTHLY_GOAL)} goal
                </div>
              </CardContent>
              <CardFooter>
                <Progress
                  value={((lastMonthSum._sum.amount ?? 0) / MONTHLY_GOAL) * 100}
                />
              </CardFooter>
            </Card>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">Incoming Orders</h1>
          <Table className="">
            <TableHeader className="">
              <TableRow className="">
                <TableHead className="hidden sm:table-cell">Order ID</TableHead>
                <TableHead className="hidden sm:table-cell">
                  Ordered At
                </TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden sm:table-cell">Paid</TableHead>
                <TableHead className="hidden sm:table-cell">Amount</TableHead>
                <TableHead className="text-right">Download data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="hidden sm:table-cell">
                    {order.id}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {order.createdAt.toDateString()}
                  </TableCell>
                  <TableCell className="font-medium">
                    {order.user.email}
                  </TableCell>
                  <TableCell className="font-medium capitalize">
                    <StatusDropdown id={order.id} orderStatus={order.status} />
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {order.isPaid ? "Yes" : "No"}
                  </TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {order.amount}
                  </TableCell>
                  <TableCell className="flex justify-end w-full">
                    <div className="flex gap-2 ">
                      <Button className="cursor-pointer">
                        <div className="flex gap-1 items-center text-sm">
                          <Download className="h-4 w-4 text-white" /> Printing
                        </div>
                      </Button>

                      <Button className="cursor-pointer">
                        <div className="flex gap-1 items-center text-sm">
                          <Download className="h-4 w-4 text-white" /> Shipping
                        </div>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
