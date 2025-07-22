import React, { Suspense } from "react";
import DownloadPrintingData from "./inner-page";

function page() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <DownloadPrintingData />
    </Suspense>
  );
}

export default page;
