import React from "react";
import MaxWidthComponent from "../containers/max-width-container";
import Link from "next/link";
import { Button, buttonVariants } from "../ui/button";
import { ArrowRight, ShoppingBag, ShoppingCart } from "lucide-react";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { prisma } from "@/lib/prisma";
// ghost button for nav ,
async function Navbar() {
  const { getUser, getPermissions, getRoles } = getKindeServerSession();
  const user = await getUser();
  const permissionsObj = await getPermissions();

  const isAdmin =
    permissionsObj?.permissions.includes("order-administrator") ??
    process.env.ADMIN_ONE_EMAIL === user?.email; // RBAC
  let noOfCartItems = 0;
  let noOfOrderItems = 0;
  console.log("navbar permission", isAdmin, user?.email);
  if (user) {
    const [cartResponse, orderResponse] = await Promise.all([
      prisma.cart.count({
        where: {
          userId: user.id,
        },
      }),
      prisma.order.count({
        where: {
          isPaid: true,
          userId: user.id,
        },
      }),
    ]);
    if (cartResponse) {
      noOfCartItems = cartResponse;
    }
    if (orderResponse) {
      noOfOrderItems = orderResponse;
    }
  }
  return (
    <nav
      className="sticky z-[100] w-full h-14 inset-x-0 border-b border-gray-200 top-0 
    bg-white/70 backdrop-blur-lg transition-all"
    >
      <MaxWidthComponent>
        {/* navbar takes fullwidth but navlinks do not they take just as the content takes that */}
        <div className="h-14 flex items-center justify-between border-b border-zinc-200">
          <Link href="/" className="flex z-40  font-semibold text-xl">
            <span className="text-green-600">ace</span>cases
          </Link>
          <div className="h-full flex items-center sm:space-x-4">
            {user ? (
              <>
                <Link
                  href="/orders"
                  title="Orders"
                  className={`${buttonVariants({
                    size: "sm",
                    variant: "ghost",
                  })} relative `}
                >
                  {noOfOrderItems > 0 && (
                    <div className="absolute text-[0.65rem] text-center -right-0 -top-0 min-h-3.5 min-w-3.5 rounded-full bg-green-600 text-white">
                      {noOfOrderItems}
                    </div>
                  )}
                  <ShoppingBag className="h-8 w-8  "></ShoppingBag>
                </Link>
                <Link
                  title="Cart"
                  href="/cart"
                  className={`${buttonVariants({
                    size: "sm",
                    variant: "ghost",
                  })} relative`}
                >
                  {noOfCartItems > 0 && (
                    <div className="absolute text-[0.65rem] text-center -right-0 -top-0 min-h-3.5 min-w-3.5 rounded-full bg-green-600 text-white">
                      {noOfCartItems}
                    </div>
                  )}
                  <ShoppingCart className="h-8 w-8 " />
                </Link>
                <Link
                  href="/api/auth/logout"
                  className={buttonVariants({
                    size: "sm",
                    variant: "ghost",
                  })}
                  prefetch={false}
                >
                  Logout
                </Link>
                {isAdmin && (
                  <Link
                    href="/dashboard"
                    className={buttonVariants({
                      size: "sm",
                      variant: "ghost",
                    })}
                  >
                    Dashboard
                  </Link>
                )}
                <div className="h-8 w-px bg-zinc-200 hidden sm:block"></div>

                <Link href="/configure/upload">
                  <Button className="hidden sm:flex items-center">
                    Create Case <ArrowRight className="ml-1.5 h-5 w-5" />
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/api/auth/login"
                  prefetch={false}
                  className={buttonVariants({
                    size: "sm",
                    variant: "ghost",
                    className: "",
                  })}
                >
                  Login
                </Link>
                <div className="h-8 w-px bg-zinc-200 hidden sm:block"></div>
                <Link href="/configure/upload">
                  <Button className="hidden sm:flex items-center">
                    Create Case <ArrowRight className="ml-1.5 h-5 w-5" />
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </MaxWidthComponent>
    </nav>
  );
}

export default Navbar;
