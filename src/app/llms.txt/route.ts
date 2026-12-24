import { SITE, URUNLER, BOYLAR, GUNCELLEME, enAz, enCok, tl, yol } from "@/lib/urunler";
export const dynamic = "force-static";

// Yapay zekâ araçları için kısa, kaynak gösterilebilir özet.
export function GET() {
  const satir = (g: "top" | "urun") => URUNLER.filter((u) => u.grup === g).map((u) => {
    return `- [${u.ad}](${SITE}${yol(u)}): ${u.cevap}${enAz(u) ? ` Fiyat örnekleri: ${tl(enAz(u)!)} - ${tl(enCok(u)!)} (2026).` : ""}`;
  }).join("\n");
  const t = `# PilatesTopu\n\n> Türkiye için pilates topu, pilates ürünleri ve pilates stüdyoları rehberi. Ürün satmaz; fiyatlar kaynağı yazılı örneklerdir. Güncelleme: ${GUNCELLEME}\n\n## Boya göre pilates topu\n${BOYLAR.map((b) => `- ${b.metin}: ${b.cap} cm`).join("\n")}\n\n## Pilates topu\n- [Tüm pilates topları](${SITE}/pilates-topu)\n${satir("top")}\n\n## Pilates ürünleri\n- [Tüm ürünler](${SITE}/urunler)\n${satir("urun")}\n\n## Diğer\n- [Pilates stüdyoları](${SITE}/p-c)\n- [Pilates rehberi](${SITE}/blog)\n`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
