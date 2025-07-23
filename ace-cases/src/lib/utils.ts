import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { capitalize } from "./capitalize";
import { Metadata } from "next";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  const formatter = new Intl.NumberFormat("en-NP", {
    currency: "NPR",
    style: "currency",
  });
  return formatter.format(price);
}
export const NEPALMOBILEREGEX = /^(9[78]\d{8})$/;

export function mapOrderStatus(rawOrderStatus: string) {
  return capitalize(rawOrderStatus).replaceAll("_", " ");
}

export function constructMetadata({
  title,
  description = "Create high quality custom phone cases in seconds by your own hand",
  image = "/acecases-high-resolution-logo.png",
  icons = "/favicon.ico",
}: {
  title?: string;
  description?: string;
  image?: string;
  icons?: string;
}): Metadata {
  return {
    authors: [
      { name: "Dipesh Aryal", url: "aryaldipesh.com.np" },
      { name: "Ace Aryal" },
    ],
    keywords: [
      "Ace Cases",
      "acecases",
      "phone cases",
      "phone",
      "cover",
      "phone cover",
      "iphone",
      "cases",
      "iphone phone cases",
      "custom phone cases",
    ],
    title: title
      ? `${title} | AceCases `
      : "AceCases | Create your own custom phone cases",
    description,
    openGraph: {
      title,
      description,
      images: [{ url: image }],
      siteName: "AceCases",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "Dipesh Aryal",
      creatorId: "acearyal404@twitter.io",
    },
    icons,
  };
}
