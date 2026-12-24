// Veritabanındaki yazıları yayına hazırlar: ürün markaları çıkar, kırık iç bağlantı onarılır, ikinci H1 düzelir.
import { parse, HTMLElement, NodeType } from "node-html-parser";
import { supabase } from "./supabase";
import { MARKA, MARKA_G } from "./marka.mjs";
import Harf from "./turkce-harf";
import { sadelestir } from "./iller";

export type YaziOzet = { slug: string; title: string; excerpt: string | null; created_at: string };

/** Yerine ürün sayfası geçen, tamamı marka listesi olan yazılar (middleware bunları yönlendirir). */
export const KALKAN: Record<string, string> = {
  "pilates-topu-fiyatlari-ve-en-iyi-markalar": "/pilates-topu",
  "pilates-topu-satin-alma-rehberi": "/pilates-topu",
};
// Eğitim okullarını anlatan yazılar ürün yazısı değildir; okul adları orada konunun kendisidir.
const EGITIM = /sertifika|okullari|klasik-vs|egitmen|continuing|kulturlerarasi|joseph|ucretsiz-pilates|youtube/;
const EGITIM_CUMLE = /sertifika|akredite|okul|eğitmen/i;
const EKIPMAN_CUMLE = /ekipman|marka|cihaz|makine|alet|kullan/i;
const URUN_SOZU = /ekipman|reformer|fiyat|\bTL\b|₺/i;

export async function tumYazilar(): Promise<YaziOzet[]> {
  const { data } = await supabase.from("blog_posts").select("slug, title, excerpt, created_at").eq("status", "published").order("created_at", { ascending: false }).limit(1000);
  return ((data as YaziOzet[]) || []).filter((y) => !KALKAN[y.slug]).map((y) => ({ ...y, title: baslikMetni(y.slug, y.title), excerpt: y.excerpt && baslikMetni(y.slug, y.excerpt) }));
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

/** Okulun kendisini anlatan yazıda ad kalır; diğerlerinde metin tamamen boşalırsa aslı korunur. */
export const baslikMetni = (slug: string, m: string) => (EGITIM.test(slug) ? m : duzMetin(m) || m.replace(MARKA_G, "").replace(/\s+/g, " ").trim());
/** Yalnız görünen yazıyı değiştirir; bağlantı adresi gibi etiket içlerine dokunmaz. */
const yaziyaUygula = (h: string, f: (m: string) => string) => h.replace(/(<[^>]+>)|([^<]+)/g, (b, etiket) => (etiket ? b : f(b)));
const parantez = (m: string) => m.replace(/\s*\([^()]*\)/g, (p) => (MARKA.test(p) ? "" : p));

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
    if (egitim && !/gratz/i.test(t) && !(e.tagName === "LI" && URUN_SOZU.test(t)) && !/ekipman/i.test(t)) return;
    if (EGITIM_CUMLE.test(t) && !/reformer ekipman|marka/i.test(t)) {
      const c = e.innerHTML.replace(/<(?!\/?(?:strong|a)\b)[^>]+>/g, "").split(/(?<=[.!?])\s+(?=[\p{Lu}\d"“<])/u).map((x) => (egitim ? x : yaziyaUygula(x, parantez)));
      const kalan = egitim ? c : c.filter((x) => !(MARKA.test(x) && EKIPMAN_CUMLE.test(x) && !/sertifika|mezun/i.test(x)));
      if (kalan.length < c.length) { if (kalan.join("").replace(/<[^>]+>/g, "").length < 25) { e.remove(); return; } e.set_content(kalan.join(" ")); }
      e.set_content(yaziyaUygula(e.innerHTML, (x) => genel(egitim ? x : parantez(x)))); return;
    }
    const satir = e.tagName === "TD" ? e.parentNode : null;
    const g = yaziyaUygula(e.innerHTML, genel);
    if (!MARKA.test(g.replace(/<[^>]+>/g, " "))) { e.set_content(g); return; }
    const yeni = duzMetin(e.innerHTML.replace(/<[^>]+>/g, ""));
    if (yeni.replace(/^[^:.]{2,45}:\s*/, (b) => (yeni.length > b.length + 3 ? b : "")).replace(/[^\p{L}]/gu, "").length < 12) (satir ?? e).remove(); else e.set_content(yeni);
  });
  kok.querySelectorAll("ul,ol,table").forEach((e) => { if (!e.text.trim()) e.remove(); });
  // İçeriği kalmayan alt başlıkları kaldır.
  kok.querySelectorAll("h2,h3,h4").forEach((h) => {
    if (MARKA.test(h.text) && !egitim) { h.set_content(h.text.replace(MARKA_G, "").replace(/\s+/g, " ").trim()); if (h.text.length < 8) { h.remove(); return; } }
    // Metin düğümünde nextSibling yok; sıradaki etiketi ebeveynden bul.
    const kardes = h.parentNode!.childNodes, sonra = kardes.slice(kardes.indexOf(h) + 1).find((x) => x.nodeType === NodeType.ELEMENT_NODE || x.text.trim());
    const el = sonra as HTMLElement | undefined;
    if (!el || (el.tagName && /^H[2-4]$/.test(el.tagName) && Number(el.tagName[1]) <= Number(h.tagName[1]))) h.remove();
  });
  return kok.toString();
}

const kacis = (m: string) => m.replace(/&(?!\w+;)/g, "&amp;").replace(/</g, "&lt;");
const ici = (m: string) => kacis(m).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>');
/** Türkçe harfsiz (studyo, saglikli) yazılmış metni düzeltir; normal metne dokunmaz. */
export const harfDuzelt = (m: string) => (m.length > 25 && !/[şğıŞĞİ]/.test(m) ? new Harf().deasciify(m).replace(/Talaş/g, "Talas") : m);

/** Şehir yazılarının çoğu veritabanında düz metin veya Markdown; başlık, liste, tablo ve paragrafa çevrilir. */
export function metniHtmlYap(ham: string, yazilar: string[]): string {
  if (/<(p|h2|li)[\s>]/i.test(ham)) return ham;
  const o: string[] = []; let liste = "", ilk = true, icLink = false;
  const kapat = () => { if (liste) { o.push(`</${liste}>`); liste = ""; } };
  const ekle = (tur: string, m: string) => { if (liste !== tur) { kapat(); o.push(`<${tur}>`); liste = tur; } o.push(`<li>${m}</li>`); };
  const satirlar = harfDuzelt(ham).replace(/\r/g, "").split("\n").map((x) => x.trim());
  for (let i = 0; i < satirlar.length; i++) {
    let s = satirlar[i]; if (!s) continue;
    const basta = ilk; ilk = false;
    const h = s.match(/^(#{1,4})\s+(.*)$/);
    const duzBaslik = !h && s.length < 95 && !/[.:;,!]$/.test(s) && !/^[-*•\d|]/.test(s) && !s.startsWith("**") && !satirlar[i - 1] && !/^[^:]{2,40}:\s/.test(s);
    if (basta && (h?.[1] === "#" || duzBaslik || s.length < 110)) continue; // sayfanın H1'i zaten var
    if (h || duzBaslik) {
      kapat(); const b = (h ? h[2] : s).replace(/\*\*/g, "");
      icLink = /ic link/.test(sadelestir(b));
      o.push((h ? h[1].length > 2 : /[^?]$/.test(b) && b.split(" ").length < 5 && !/sonu[cç]|sorular|fiyat|rehber/i.test(b)) ? `<h3>${ici(b)}</h3>` : `<h2>${icLink ? "İlgili yazılar" : ici(b)}</h2>`); continue;
    }
    if (/^\|.*\|$/.test(s)) { kapat(); const t: string[] = []; while (i < satirlar.length && /^\|.*\|$/.test(satirlar[i])) { if (!/^[|\s:-]+$/.test(satirlar[i])) t.push(satirlar[i]); i++; } i--; o.push("<table>" + t.map((r, j) => "<tr>" + r.slice(1, -1).split("|").map((c) => (j ? `<td>${ici(c.trim())}</td>` : `<th>${ici(c.trim())}</th>`)).join("") + "</tr>").join("") + "</table>"); continue; }
    // Kaynağı olmayan indirim vaatleri yayınlanmaz.
    if (/%\s?\d+.*indirim|indirim.*%\s?\d+/i.test(s)) { s = s.split(/(?<=[.?!])\s+/).filter((c) => !/indirim/i.test(c)).join(" "); if (!s || /\?\**$/.test(s)) continue; }
    const m = s.match(/^[-*•]\s+(.*)$/), n = s.match(/^\d+[.)]\s+(.*)$/);
    if (m && icLink) { const a = enYakin(sadelestir(m[1].split(/[:?]/)[0]).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""), yazilar); if (a) ekle("ul", `<a href="/blog/${a}">${ici(m[1])}</a>`); continue; }
    if (m) { ekle("ul", ici(m[1])); continue; }
    if (n) { ekle("ol", ici(n[1])); continue; }
    kapat();
    const e = s.match(/^([^:.*]{2,45}):\s+(.+)$/);
    s = s.replace(/^\*\*(.+?)\*\*\s+[—–-]\s+/, "**$1:** ");
    o.push(`<p>${e ? `<strong>${ici(e[1])}:</strong> ${ici(e[2])}` : ici(s)}</p>`);
  }
  kapat();
  return o.join("\n").replace(/(<li>.*?<\/strong>)\s+[—–]\s+/g, "$1: ").replace(/\s—\s/g, ", ");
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

/** Google'da kesilmesin: uzun başlık iki noktadan veya tireden bölünür, marka eki yalnız sığarsa eklenir. */
export const sayfaBasligi = (h: string) => {
  let t = h.replace(/\s*[|–-]\s*PilatesTopu\s*$/, "").trim();
  if (t.length > 65) { const k = t.split(/\s*[:|–—]\s+|\s-\s/); let b = k[0]; if (k[1] && `${b}: ${k[1]}`.length <= 65) b = `${b}: ${k[1]}`; if (b.length >= 18) t = b; }
  if (t.length > 70) { const k = t.replace(/\s*\([^)]*\)/g, ""); if (k.length >= 18) t = k; }
  return { absolute: t.length <= 46 && !/PilatesTopu/.test(t) ? `${t} | PilatesTopu` : t };
};
