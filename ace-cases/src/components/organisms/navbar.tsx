import React from "react";
import MaxWidthComponent from "../containers/max-width-container";
import Link from "next/link";
import { Button, buttonVariants } from "../ui/button";
import { ArrowRight } from "lucide-react";
// ghost button for nav ,
function Navbar() {
  const user = true;
  const isAdmin = true;
  return (
    <nav
      className="sticky z-[100] w-full h-14 inset-x-0 border-b border-gray-200 top-0 
    bg-white/70 backdrop-blur-lg transition-all"
    >
      <MaxWidthComponent>
        {/* navbar takes fullwidth but navlinks do not they take just as the content takes that */}
        <div className="h-14 flex items-center justify-between border-b border-zinc-200">
          <Link href="/" className="flex z-40  font-semibold text-xl">
            ace<span className="text-green-600">cases</span>
          </Link>
          <div className="h-full flex items-center space-x-4">
            {user ? (
              <>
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

                <Link
                  href="/configure/upload"
                  className={buttonVariants({
                    size: "sm",
                    className: "hidden sm:flex items-center gap-1",
                  })}
                >
                  Create Case
                  <ArrowRight className="ml-1.5 h-5 w-5" />
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/api/auth/register"
                  className={buttonVariants({
                    size: "sm",
                    variant: "ghost",
                  })}
                >
                  Register
                </Link>

                <Link
                  href="/api/auth/login"
                  className={buttonVariants({
                    size: "sm",
                    className: "hidden sm:flex items-center gap-1",
                  })}
                >
                  Login
                </Link>
                <div className="h-8 w-px bg-zinc-200 hidden sm:block"></div>
                <Link
                  href="/configure/upload"
                  className={buttonVariants({
                    size: "sm",
                    className: "hidden sm:flex items-center gap-1",
                  })}
                >
                  Create Case
                  <ArrowRight className="ml-1.5 h-5 w-5" />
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
