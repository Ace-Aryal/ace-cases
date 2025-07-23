import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { notFound } from "next/navigation";
import React from "react";
import { DashboardDatatable } from "./data-table";
import { ErrorBoundary } from "@/components/templates/error-boundary";
import ErrorCard from "@/components/templates/general-error-page";

async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ page: number }>;
}) {
  let { page } = await searchParams;
  if (!page) {
    page = 1;
  }
  const { getPermissions, getUser } = getKindeServerSession();
  const user = await getUser();
  const permissionsObj = await getPermissions();
  const isAdmin =
    permissionsObj?.permissions.includes("order-administrator") ??
    process.env.ADMIN_ONE_EMAIL === user?.email;
  if (!isAdmin) {
    notFound();
  }

  const orders = await prisma.order.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      user: true,
      shippingAddress: true,
      configuration: true,
    },
  });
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
          <ErrorBoundary fallback={<ErrorCard />}>
            <DashboardDatatable orders={orders} />
          </ErrorBoundary>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
