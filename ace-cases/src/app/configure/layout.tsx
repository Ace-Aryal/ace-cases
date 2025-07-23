import MaxWidthComponent from "@/components/containers/max-width-container";
import Steps from "@/components/organisms/steps";
import { ErrorBoundary } from "@/components/templates/error-boundary";
import ErrorCard from "@/components/templates/general-error-page";
import React from "react";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <MaxWidthComponent className="flex-1 flex flex-col">
      <Steps />
      <ErrorBoundary fallback={<ErrorCard />}>{children}</ErrorBoundary>
    </MaxWidthComponent>
  );
}

export default Layout;
