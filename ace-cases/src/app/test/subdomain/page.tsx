"use client";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

const tenantDisplay = [
  {
    slug: "tenant-1",
    text: "Hello i am tenant 1",
  },
  { slug: "tenant-2", text: "Hello i am tenant 2" },
];
export default function Test() {
  // this will be in the provider
  const fullUrl = window.location.href;
  const spliliitedByDot = fullUrl.split(".")[0];
  const tenantSubdomain = spliliitedByDot.split("//")[1];
  console.log(tenantSubdomain, "tenant-subdomain");

  console.log(fullUrl, "pathname");
  const tenant = tenantDisplay.find(
    (tenant) => tenant.slug === tenantSubdomain
  );

  return (
    <div className="bg-white flex items-center justify-center pt-40">
      <p className="text-black">{tenant ? tenant?.text : "404 not found"}</p>
    </div>
  );
}
