/** Boya göre çap. Hesaplayıcı ve tablolar buradan okur (istemciye tüm içerik taşınmasın diye ayrı dosya). */
export const BOYLAR = [
  { cap: 55, max: 165, metin: "165 cm ve altı" },
  { cap: 65, max: 179, metin: "166-179 cm" },
  { cap: 75, max: 190, metin: "180-190 cm" },
  { cap: 85, max: 999, metin: "191 cm ve üzeri" },
] as const;
export const capBul = (boy: number) => BOYLAR.find((b) => boy <= b.max)!.cap;
