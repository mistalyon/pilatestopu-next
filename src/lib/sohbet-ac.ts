/** Sohbeti sayfadaki herhangi bir düğmeden, belirli bir akışla açar. */
export type AkisAdi = "al" | "sat" | "ders" | "studyo" | "toptan" | "ara";
export const sohbetAc = (akis?: AkisAdi, bilgi: Record<string, string> = {}) => window.dispatchEvent(new CustomEvent("sohbet:ac", { detail: { akis, bilgi } }));
