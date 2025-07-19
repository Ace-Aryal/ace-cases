import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import React from "react";
import DesignPreview from "./design-preview";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { use } from "motion/react-client";
import { ShippingAddress, User } from "@/generated/prisma";

type PreviewPageProps = {
  searchParams: Promise<{ [key: string]: string | undefined }>;
};
async function PreviewPage({ searchParams }: PreviewPageProps) {
  const { id } = await searchParams;
  if (!id || typeof id !== "string") {
    return notFound();
  }
  const { getUser } = getKindeServerSession();
  const userAuthDetails = await getUser();
  const configuration = await prisma.configuration.findUnique({
    where: {
      id,
    },
  });
  if (!configuration) {
    return notFound();
  }
  let user: (User & { shippingAddress: ShippingAddress | null }) | null = null;

  if (userAuthDetails) {
    user = await prisma.user.findFirst({
      where: {
        id: userAuthDetails.id,
      },
      include: { shippingAddress: true },
    });
  }
  if (!user?.id) {
    notFound();
  }
  return (
    <DesignPreview
      shippingAddress={null}
      configuration={configuration}
      userId={user?.id}
    />
  );
}

export default PreviewPage;
