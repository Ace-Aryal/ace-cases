// verify that search params are valid during prod
// this is the thank you page
"use client";
import { useRouter } from "next/navigation";
import React from "react";

function SuccessPage() {
  const router = useRouter();
  return <div onClick={() => router.push("/")}>SuccessPage</div>;
}

export default SuccessPage;
