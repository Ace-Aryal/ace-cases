import React, { Suspense } from "react";
import DownloadShippingData from "./inner-page";

function page() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <DownloadShippingData />
    </Suspense>
  );
}

export default page;
