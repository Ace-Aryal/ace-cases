import React, { Suspense } from "react";
import DownloadPrintingData from "./inner-page";
import Loading from "./loading";

function page() {
  return (
    <Suspense fallback={<Loading />}>
      <DownloadPrintingData />
    </Suspense>
  );
}

export default page;
