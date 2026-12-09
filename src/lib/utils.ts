import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};

export const toImageSize = ({ width, height }: { width?: number; height?: number }) =>
  width && height ? { width, height } : { inferSize: true as const };
