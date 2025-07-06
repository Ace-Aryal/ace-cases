// resuable component to define max-width for our pages , only defines some px,mx ane width no y axis p and m
import { cn } from "@/lib/utils";
import React from "react";

function MaxWidthComponent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "h-full mx-auto w-full max-w-screen-xl px-2.5 md:px-20",
        className
      )}
    >
      {children}
    </div>
  );
}

export default MaxWidthComponent;
