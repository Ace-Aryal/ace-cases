import MaxWidthComponent from "@/components/containers/max-width-container";
import Steps from "@/components/organisms/steps";
import { ErrorBoundary } from "@/components/templates/error-boundary";
import ErrorCard from "@/components/templates/general-error-page";
import { constructMetadata } from "@/lib/utils";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = constructMetadata({
  title: "Design my phone case",
});
function Layout({ children }: { children: React.ReactNode }) {
  return (
    <MaxWidthComponent className="flex-1 flex flex-col">
      <Steps />
      <ErrorBoundary fallback={<ErrorCard />}>{children}</ErrorBoundary>
    </MaxWidthComponent>
  );
}

export default Layout;
