//first verify search params on production
"use client";
import MaxWidthComponent from "@/components/containers/max-width-container";
import React from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
function PaymentFailurePage() {
  const router = useRouter();
  return (
    <MaxWidthComponent className="w-full h-full flex-1  flex flex-col items-center justify-center text-red-700 px-4">
      <div className="">
        <div className="flex flex-col items-center gap-4 max-w-md text-center">
          <AlertTriangle className="h-16 w-16 text-red-500" />
          <h1 className="text-3xl font-bold">Payment Failed</h1>
          <p className="text-lg">
            Something went wrong while processing your payment. Please try
            again.
          </p>
          <Button
            onClick={() => router.push("/")}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white"
          >
            Go Back Home
          </Button>
        </div>
      </div>
    </MaxWidthComponent>
  );
}

export default PaymentFailurePage;
