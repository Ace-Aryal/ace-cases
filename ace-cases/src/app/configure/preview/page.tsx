import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import React from "react";
import DesignPreview from "./design-preview";
type PreviewPageProps = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};
async function PreviewPage({ searchParams }: PreviewPageProps) {
  const data = await searchParams;
  const { id } = await searchParams;
  if (!id || typeof id !== "string") {
    return notFound();
  }
  const configuration = await prisma.configuration.findUnique({
    where: {
      id,
    },
  });
  if (!configuration) {
    return notFound();
  }
  return <DesignPreview configuration={configuration} />;
}

export default PreviewPage;
