import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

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
