"use client";
import ErrorCard from "@/components/templates/general-error-page";
import React from "react";
// note :this error boundary only works for SSR pages not for CSR like our navbar
function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return <ErrorCard error={error} />;
}

export default ErrorPage;
