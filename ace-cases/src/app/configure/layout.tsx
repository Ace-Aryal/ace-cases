import MaxWidthComponent from "@/components/containers/max-width-container";
import Steps from "@/components/organisms/steps";
import React from "react";

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <MaxWidthComponent className="flex-1 flex flex-col">
      <Steps />
      {children}
    </MaxWidthComponent>
  );
}

export default Layout;
