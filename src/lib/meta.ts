import type { Metadata } from "next";
import { SITE } from "./urunler";
export const meta = (title: string, description: string, yol: string, ek: Metadata = {}): Metadata => ({ title: { absolute: title }, description, alternates: { canonical: SITE + yol }, openGraph: { title, description, url: SITE + yol, type: "website", siteName: "PilatesTopu", locale: "tr_TR" }, twitter: { card: "summary_large_image", title, description }, ...ek });
