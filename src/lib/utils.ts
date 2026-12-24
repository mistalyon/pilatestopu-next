import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
  }

/** Veritabanındaki "120+ salon" gibi doğrulanmamış sayıları metinden çıkarır. */
export function sayisiz<T extends string | null | undefined>(m: T): T {
  return (typeof m === "string" ? m.replace(/\b\d+\+\s*/g, "").replace(/\. salon,/g, ". Salon,") : m) as T;
}
