"use client";
import React, { useEffect, useMemo, useState } from "react";
import MaxWidthComponent from "../containers/max-width-container";
import Link from "next/link";
import { Button, buttonVariants } from "../ui/button";
import { ArrowRight, ShoppingBag, ShoppingCart } from "lucide-react";
import { useKindeAuth } from "@kinde-oss/kinde-auth-nextjs";
import { useQuery } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
// ghost button for nav ,
function Navbar() {
  const pathname = usePathname();
  const { getPermissions, isAuthenticated } = useKindeAuth();
  const [numberOfCarts, setNumberOfCarts] = useState(0);
  const [numberOfOrders, setNumberOfOrders] = useState(0);
  const permissions = getPermissions();
  const isAdmin = useMemo(() => {
    return permissions?.permissions?.includes("order-administrator");
  }, [permissions]);
  const {
    data: res,
    isFetched,
    error,
  } = useQuery({
    queryKey: ["getNoOfOrdersAndCart"],
    queryFn: async () => {
      const response = await fetch("/api/navbar");
      const data: {
        data: {
          cartResponse: number;
          orderResponse: number;
        };
      } = await response.json();
      return data;
    },
  });

  useEffect(() => {
    if (res?.data?.cartResponse) {
      setNumberOfCarts(res.data.cartResponse);
    }
    if (res?.data?.orderResponse) {
      setNumberOfOrders(res.data.orderResponse);
    }
  }, [isFetched, res]);
  const isActive = (initialPath: string) => {
    if (
      (pathname === initialPath || pathname.startsWith(initialPath)) &&
      pathname !== "/"
    ) {
      return true;
    }
    return false;
  };
  return (
    <nav
      className="sticky z-[100] w-full h-14 inset-x-0 border-b border-gray-200 top-0 
    bg-white/70 backdrop-blur-lg transition-all"
    >
      <MaxWidthComponent>
        {/* navbar takes fullwidth but navlinks do not they take just as the content takes that */}
        <div
          className={cn(
            "h-14 flex items-center justify-between border-b border-zinc-200",
            {}
          )}
        >
          <Link href="/" className="flex z-40  font-semibold text-xl">
            <span className="text-green-600">ace</span>cases
          </Link>
          <div className="h-full flex items-center sm:space-x-4">
            {isAuthenticated ? (
              <>
                <Link
                  href="/orders"
                  title="Orders"
                  className={cn(
                    `${buttonVariants({
                      size: "sm",
                      variant: "ghost",
                    })} relative `,
                    {
                      "bg-green-100 text-green-600": isActive("/orders"),
                    }
                  )}
                >
                  {numberOfOrders > 0 && (
                    <div
                      className={cn(
                        `absolute text-[0.65rem] text-center -right-0 -top-0 min-h-3.5 min-w-3.5 rounded-full
                     bg-green-600 text-white`,
                        {}
                      )}
                    >
                      {numberOfOrders}
                    </div>
                  )}
                  <ShoppingBag className="h-8 w-8  "></ShoppingBag>
                </Link>
                <Link
                  title="Cart"
                  href="/cart"
                  className={cn(
                    `${buttonVariants({
                      size: "sm",
                      variant: "ghost",
                    })} relative`,
                    {
                      "bg-green-100 text-green-600": isActive("/cart"),
                    }
                  )}
                >
                  {numberOfCarts > 0 && (
                    <div
                      className={cn(
                        `absolute text-[0.65rem] text-center -right-0 -top-0 min-h-3.5 min-w-3.5 rounded-full
                     bg-green-600 text-white`
                      )}
                    >
                      {numberOfCarts}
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
                    className={cn(
                      buttonVariants({
                        size: "sm",
                        variant: "ghost",
                      }),
                      {
                        "bg-green-100 text-green-600": isActive("/dashboard"),
                      }
                    )}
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
