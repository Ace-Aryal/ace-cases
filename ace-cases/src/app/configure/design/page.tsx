// server component that directly communicates to db
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import DesignConfigurator from "./design-configurator";

async function DesignPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { publicId } = await searchParams;
  if (!publicId || typeof publicId !== "string") {
    return notFound();
  }
  const configuration = await prisma.configuration.findUnique({
    where: {
      id: publicId,
    },
  });
  if (!configuration?.id) {
    notFound();
  }
  const { height, width, originalImageUrl } = configuration;
  return (
    <DesignConfigurator
      imageURL={originalImageUrl}
      publicId={publicId}
      imageDimensions={{
        height,
        width,
      }}
    />
  );
}

export default DesignPage;
