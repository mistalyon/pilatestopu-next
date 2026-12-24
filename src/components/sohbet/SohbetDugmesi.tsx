"use client";
import { sohbetAc, type AkisAdi } from "@/lib/sohbet-ac";

export default function SohbetDugmesi({ akis, bilgi, children, className = "btn" }: { akis?: AkisAdi; bilgi?: Record<string, string>; children: React.ReactNode; className?: string }) {
  return <button type="button" className={className} onClick={() => sohbetAc(akis, bilgi)}>{children}</button>;
}
