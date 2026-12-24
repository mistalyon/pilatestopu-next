// Veritabanındaki yazıları yayına hazırlar: ürün markaları çıkar, kırık iç bağlantı onarılır, ikinci H1 düzelir.
import { parse, HTMLElement, NodeType } from "node-html-parser";
import { supabase } from "./supabase";
import { MARKA, MARKA_G } from "./marka.mjs";

export type YaziOzet = { slug: string; title: string; excerpt: string | null; created_at: string };

/** Yerine ürün sayfası geçen, tamamı marka listesi olan yazılar (middleware bunları yönlendirir). */
export const KALKAN: Record<string, string> = {
  "pilates-topu-fiyatlari-ve-en-iyi-markalar": "/pilates-topu",
  "pilates-topu-satin-alma-rehberi": "/pilates-topu",
};
// Eğitim okullarını anlatan yazılar ürün yazısı değildir; okul adları orada konunun kendisidir.
const EGITIM = /sertifika|okullari|klasik-vs|egitmen|continuing|kulturlerarasi|joseph|ucretsiz-pilates|youtube/;
const EGITIM_CUMLE = /sertifika|akredite|okul|eğitmen/i;
const URUN_SOZU = /ekipman|reformer|fiyat|\bTL\b|₺/i;

export async function tumYazilar(): Promise<YaziOzet[]> {
  const { data } = await supabase.from("blog_posts").select("slug, title, excerpt, created_at").eq("status", "published").order("created_at", { ascending: false }).limit(1000);
  return ((data as YaziOzet[]) || []).filter((y) => !KALKAN[y.slug]).map((y) => ({ ...y, title: duzMetin(y.title), excerpt: y.excerpt && duzMetin(y.excerpt) }));
}

/** Tür adına dönüşmüş markalar cümleyi bozmadan değişir. */
const genel = (m: string) => m
  .replace(/direnç band[ıi] ve thera-?band/giu, "Direnç bandı").replace(/direnç band[ıi] \(thera-?band\)/giu, "Direnç bandı")
  .replace(/direnç band[ıi] \(thera-?band, /giu, "Direnç bandı (")
  .replace(/thera-?band['’]?(?:lar|da|la)?(?![\p{L}])/giu, "direnç bandı")
  .replace(/, fitball| veya fitball|fitball, /gi, "").replace(/direnç bandı dirençleri/gi, "direnç dereceleri");

export function duzMetin(m: string): string {
  let t = genel(m);
  if (t !== m) t = t.charAt(0).toLocaleUpperCase("tr") + t.slice(1);
  if (!MARKA.test(t)) return t;
  t = t.replace(/\s*\([^()]*\)/g, (p) => (MARKA.test(p) ? "" : p)); // yalnız marka sayan parantezler
  t = t.replace(/^(\s*(?:Orta segment|Profesyonel|Giriş seviyesi|Uygun|Premium|Üst segment)[^:]*:\s*[^.]*?(?:TL|₺)[^.]*\.)\s*.*$/i, (a, b) => (MARKA.test(b) ? a : b));
  if (!MARKA.test(t)) return t.trim();
  const c = t.split(/(?<=[.!?…])\s+(?=[\p{Lu}\d"“])/u).filter((x) => !MARKA.test(x));
  return c.join(" ").trim();
}

const sade = (s: string) => s.replace(/-(rehberi|rehber|egzersizleri|hareketleri)$/g, "").split("-").filter((x) => x.length > 2 && x !== "pilates" && x !== "icin");
/** Olmayan yazıya giden bağlantı için en yakın gerçek yazı; yeterince yakın değilse null. */
export function enYakin(slug: string, hepsi: string[]): string | null {
  const a = sade(slug); if (!a.length) return null;
  let en: string | null = null, puan = 0;
  for (const h of hepsi) {
    const b = sade(h); const ortak = a.filter((x) => b.some((y) => y === x || (x.length > 4 && y.startsWith(x.slice(0, 5))))).length;
    const p = ortak / Math.max(a.length, 1) - Math.max(0, b.length - a.length) * 0.05;
    if (ortak && p > puan) { puan = p; en = h; }
  }
  return puan >= 0.6 ? en : null;
}

export function yaziHazirla(html: string, slug: string, slugs: string[]): string {
  const kok = parse(html, { comment: false });
  const var_ = new Set(slugs);
  kok.querySelectorAll("script,style,iframe").forEach((e) => e.remove());
  // Sayfanın kendi H1'i var: yazının başındaki tekrar silinir, aradakiler H2 olur.
  const ilk = kok.childNodes.find((n) => n.nodeType === NodeType.ELEMENT_NODE) as HTMLElement | undefined;
  if (ilk?.tagName === "H1") ilk.remove();
  kok.querySelectorAll("h1").forEach((e) => { e.tagName = "H2"; });

  kok.querySelectorAll("a").forEach((a) => {
    const ham = (a.getAttribute("href") || "").replace(/^https?:\/\/(www\.)?pilatestopu\.com/i, "");
    if (/wa\.me|whatsapp/i.test(ham)) { a.replaceWith(a.innerHTML); return; }
    if (!ham.startsWith("/")) { if (/^https?:/.test(ham)) { if (MARKA.test(ham) || MARKA.test(a.text)) a.replaceWith(a.innerHTML); else { a.setAttribute("rel", "noopener nofollow"); a.setAttribute("target", "_blank"); } } return; }
    const yol = ham.split(/[?#]/)[0].replace(/\/$/, "");
    const m = yol.match(/^\/blog\/([^/]+)$/);
    if (!m) { a.setAttribute("href", ham); return; }
    if (KALKAN[m[1]]) { a.setAttribute("href", KALKAN[m[1]]); return; }
    if (var_.has(m[1]) || !slugs.length) { a.setAttribute("href", yol); return; }
    const y = enYakin(m[1], slugs.filter((s) => s !== slug));
    if (y) a.setAttribute("href", `/blog/${y}`); else a.replaceWith(a.innerHTML);
  });

  const egitim = EGITIM.test(slug);
  const yaprak = (e: HTMLElement) => !e.querySelector("p,li,td,th,h2,h3,h4");
  kok.querySelectorAll("p,li,td,th,h2,h3,h4,h5,blockquote,summary").filter(yaprak).forEach((e) => {
    const t = e.text;
    if (!MARKA.test(t) && !/fitball/i.test(t)) return;
    if (egitim && !(e.tagName === "LI" && URUN_SOZU.test(t)) && !/ekipman/i.test(t)) return;
    if (EGITIM_CUMLE.test(t) && !/reformer ekipman|marka/i.test(t)) { const s = e.innerHTML.replace(/<[^>]+>/g, ""); if (genel(s) !== s) e.set_content(genel(e.innerHTML)); return; }
    const satir = e.tagName === "TD" ? e.parentNode : null;
    const g = genel(e.innerHTML);
    if (!MARKA.test(g.replace(/<[^>]+>/g, " "))) { e.set_content(g); return; }
    const yeni = duzMetin(e.innerHTML.replace(/<[^>]+>/g, ""));
    if (yeni.replace(/[^\p{L}]/gu, "").length < 12) (satir ?? e).remove(); else e.set_content(yeni);
  });
  kok.querySelectorAll("ul,ol,table").forEach((e) => { if (!e.text.trim()) e.remove(); });
  // İçeriği kalmayan alt başlıkları kaldır.
  kok.querySelectorAll("h2,h3,h4").forEach((h) => {
    if (MARKA.test(h.text) && !egitim) { h.set_content(h.text.replace(MARKA_G, "").replace(/\s+/g, " ").trim()); if (h.text.length < 8) { h.remove(); return; } }
    let n = h.nextSibling; while (n && n.nodeType === NodeType.TEXT_NODE && !n.text.trim()) n = (n as unknown as HTMLElement).nextSibling as typeof n;
    const el = n as HTMLElement | null;
    if (!el || (el.tagName && /^H[2-4]$/.test(el.tagName) && Number(el.tagName[1]) <= Number(h.tagName[1]))) h.remove();
  });
  return kok.toString();
}

export const KONULAR = [
  { k: "urunler", ad: "Ürün ve ekipman", r: /topu|top-|mat[iı]?-sec|mati|minder|band|lasti|cember|circle|roller|bosu|reformer|cadillac|tower|chair|barrel|spine-corrector|ekipman|aksesuar|corap|kiyafet|jumpboard|fiyat|maliyet|butce/ },
  { k: "hareketler", ad: "Hareketler ve programlar", r: /hareket|egzersizi|program|challenge|teaser|swan|roll|stretch|hundred|saw|criss|footwork|serisi|straps|evde|nefes-(tek|pren)|prensibi|rutin/ },
  { k: "hamilelik", ad: "Hamilelik ve kadın sağlığı", r: /hamile|gebelik|trimester|dogum|postpartum|sezary|emzirme|menopoz|regl|pcos|pkos|pms|adet|vajin|endomet|pelvik|kadin|infertil/ },
  { k: "spor", ad: "Sporcular için", r: /sporcu|futbol|basket|voleybol|tenis|golf|yuzu|kosu|bisiklet|kayak|dagci|binici|crossfit|fitness|dansci/ },
  { k: "beslenme", ad: "Beslenme ve uyku", r: /beslen|protein|vitamin|hidras|su-tuket|diyet|uyku|kreatin|omega|magnez|kollajen|elektrolit|mikrob|kilo|zayif/ },
  { k: "sehirler", ad: "Şehir rehberleri", r: /(ankara|istanbul|izmir|bursa|antalya|eskisehir|konya|mersin|adana|gaziantep|trabzon|sakarya|kayseri|samsun|diyarbakir|sanliurfa|denizli|aydin|tekirdag|manisa|ordu|malatya|hatay|usak)/ },
  { k: "saglik", ad: "Sağlık ve rehabilitasyon", r: /./ },
] as const;
export const konuBul = (slug: string) => KONULAR.find((x) => x.r.test(slug))!.k;

/** Google'da kesilmesin: marka eki yalnız sığarsa eklenir. */
export const sayfaBasligi = (t: string) => ({ absolute: t.length <= 46 && !/PilatesTopu/.test(t) ? `${t} | PilatesTopu` : t.replace(/\s*[|–-]\s*PilatesTopu\s*$/, "") });
