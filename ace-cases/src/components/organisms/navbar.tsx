import React from "react";
import MaxWidthComponent from "../containers/max-width-container";
import Link from "next/link";
import { Button, buttonVariants } from "../ui/button";
import { ArrowRight, ShoppingBag, ShoppingCart } from "lucide-react";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
// ghost button for nav ,
async function Navbar() {
  const { getUser, getPermissions } = getKindeServerSession();
  const user = await getUser();
  const permissionsObj = await getPermissions();
  const isAdmin = permissionsObj?.permissions.includes("order-administrator"); // RBAC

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
          <div className="h-full flex items-center space-x-2 sm:space-x-4">
            {user ? (
              <>
                <Link
                  href="/orders"
                  title="Orders"
                  className={buttonVariants({
                    size: "sm",
                    variant: "ghost",
                  })}
                >
                  <ShoppingBag className="h-6 w-6" />
                </Link>
                <Link
                  title="Cart"
                  href="/cart"
                  className={buttonVariants({
                    size: "sm",
                    variant: "ghost",
                  })}
                >
                  <ShoppingCart className="h-6 w-6 " />
                </Link>
                <Link
                  href="/api/auth/logout"
                  className={buttonVariants({
                    size: "sm",
                    variant: "ghost",
                  })}
                >
                  Logout
                </Link>
                {!!isAdmin && (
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
