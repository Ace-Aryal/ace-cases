import React, { Suspense } from "react";
import DownloadShippingData from "./inner-page";
import Loading from "./loading";

function page() {
  return (
    <Suspense fallback={<Loading />}>
      <DownloadShippingData />
    </Suspense>
  );
}

export default page;
