// Sohbet botunun bilgi tarafı (yalnız sunucu). Cevaplar sitenin kendi içeriğinden gelir; uydurma yapmaz.
import { TOP_SSS, URUNLER, BOYLAR, capBul, bulSlug, enAz, enCok, tl, yol, Urun } from "./urunler";
import { ICERIK } from "./icerik";
import { ILLER, ilSlug, sadelestir } from "./iller";
import type { AkisAdi } from "./sohbet-ac";

export type Kart = { ad: string; alt: string; href: string; art: string; cap?: number };
export type Cevap = { metin: string; kartlar?: Kart[]; cip?: { ad: string; akis?: AkisAdi; soru?: string; href?: string; canli?: boolean }[]; bilgi?: Record<string, string> };

const kart = (u: Urun): Kart => ({ ad: u.ad, alt: enAz(u) ? `${tl(enAz(u)!)}'den başlayan örnekler` : u.ozet[0][1], href: yol(u), art: u.art, cap: u.cap });
const DUR = new Set("bir ve ile icin mi mu ne nasil kac hangi bu su o da de cok daha en olur olmali var yok istiyorum almak alacagim lazim bana beni benim siz sen acaba merhaba selam pilates cm gibi olan kadar".split(" "));
const kelime = (s: string) => sadelestir(s).split(/[^a-z0-9]+/).filter((x) => x.length > 1 && !DUR.has(x));

type Kayit = { u: Urun; soru: string; cevap: string; k: Set<string> };
const HAVUZ: Kayit[] = URUNLER.flatMap((u) => [
  ...u.sss.map(([s, c]) => ({ u, soru: s, cevap: c })),
  ...u.secim.map(([s, c]) => ({ u, soru: s, cevap: c })),
  ...(ICERIK[u.slug] || []).filter((b) => b.m || b.adim || b.l).map((b) => ({ u, soru: b.b, cevap: b.m ? b.m[0] : (b.adim || b.l)!.slice(0, 4).map((x, i) => (b.adim ? `${i + 1}. ` : "• ") + x).join("\n") })),
  ...(u.slug === "65-cm" ? TOP_SSS.map(([s, c]) => ({ u, soru: s, cevap: c })) : []),
].map((x) => ({ ...x, k: new Set(kelime(x.soru + " " + u.ad)) })));

const ES: [RegExp, string][] = [
  [/ikinci el|2\. ?el|kullanilmis/, "ikinci-el-reformer"], [/reformer/, "reformer-pilates-aleti"], [/cadillac|kadillak|tower/, "cadillac-pilates-aleti"], [/sandalye|wunda|chair/, "pilates-sandalyesi"],
  [/bosu|yarim (pilates )?top/, "bosu"], [/fistik/, "fistik"], [/dikenli|tirtikli/, "dikenli"], [/hamile|dogum top|gebe/, "hamile"], [/kucuk top|mini top|2[05] ?cm/, "kucuk"], [/tipa|pompa|sisir/, "pompa-ve-tipa"],
  [/cember|halka/, "pilates-cemberi"], [/foam|rulo|roller/, "foam-roller"], [/corap/, "pilates-corabi"], [/bant|bandi|lasti/, "pilates-bandi"], [/\bmat|minder/, "pilates-mati"], [/\bset|malzeme/, "pilates-seti"],
  [/55 ?cm/, "55-cm"], [/65 ?cm/, "65-cm"], [/75 ?cm|buyuk top/, "75-cm"], [/85 ?cm/, "85-cm"],
];
export const urunBul = (m: string) => { const e = ES.find(([r]) => r.test(sadelestir(m))); return e ? bulSlug(e[1]) : null; };

function boyBul(m: string): number | null {
  const s = m.replace(",", ".");
  const a = s.match(/\b([12])[.\s]([0-9]{2})\b/); if (a) return +a[1] * 100 + +a[2];
  const b = s.match(/\b(1[4-9]\d|20\d|21\d)\b(?!\s*(tl|₺))/i); return b ? +b[1] : null;
}
const SAGLIK = /agri|fiti[kg]|ameliyat|hastalik|kanama|tansiyon|kalp|kirik|ilac|tedavi|dogum sancisi|sanci/;

export function cevapla(mesaj: string, sayfa: string): Cevap {
  const s = sadelestir(mesaj);
  const sayfaUrunu = URUNLER.find((u) => yol(u) === sayfa) || null;
  const u = urunBul(mesaj) || (/\btop/.test(s) ? null : sayfaUrunu);
  const il = ILLER.find((x) => new RegExp(`\\b${ilSlug(x)}`).test(s));

  if (/kanama|bayil|gogus agrisi|nefes alam|cok siddetli/.test(s)) return { metin: "Bu acil olabilir. Lütfen egzersizi bırak ve hemen 112'yi ara ya da en yakın sağlık kuruluşuna git." };
  if (/temsilci|canli|insan|yetkili|birisi|musteri hizmet/.test(s)) return { metin: "Seni ekibimize bağlayabilirim. Şu an kimse yanıt vermezse numaranı bırak, arayalım.", cip: [{ ad: "Canlı temsilciye bağlan", canli: true }, { ad: "Beni arayın", akis: "al" }] };
  if (/(studyo|salon|isletme)(m|muz|mu|yum)?\b.*(ekle|kayit|listele|uye)|studyom var|egitmenim|salonum/.test(s)) return { metin: "Harika. Stüdyonu birlikte ekleyelim, birkaç soru yeterli. İstersen ayrıntılı kaydı kendi sayfasında da yapabilirsin.", cip: [{ ad: "Burada başla", akis: "studyo" }, { ad: "Ayrıntılı kayıt sayfası", href: "/studyonu-ekle" }] };
  if (/\bsat(mak|ayim|acag|iyorum|ilik|abilir)|elden cikar/.test(s)) return { metin: "Aletini satmana yardımcı olabilirim. Model, yaş ve şehri alayım, ücretsiz.", bilgi: u ? { urun: u.ad } : {}, cip: [{ ad: "Satış bilgilerini gir", akis: "sat" }, { ad: "Satarken nelere dikkat?", href: "/urunler/ikinci-el-reformer" }] };
  if (/toptan|adet|okul|klinik icin|studyo icin/.test(s)) return { metin: "Toplu alımda ürün, adet ve şehir bilgisini alıp teklif toplamana yardımcı oluyoruz.", bilgi: u ? { urun: u.ad } : {}, cip: [{ ad: "Toptan teklif iste", akis: "toptan" }] };
  if (il && !u || /\bders|kurs|studyo|salon|egitmen|yakinim/.test(s)) return { metin: il ? `${il} için ders arıyorsan ihtiyacını alayım, uygun stüdyo için seni arayalım. Kayıtlı stüdyolara da bakabilirsin.` : "Ders arıyorsan şehrini ve ders türünü alayım, uygun stüdyo için seni arayalım.", bilgi: il ? { sehir: il } : {}, cip: [{ ad: "Ders talebi bırak", akis: "ders" }, ...(il ? [{ ad: `${il} stüdyoları`, href: `/p-c/${ilSlug(il)}` }] : [{ ad: "Şehirlere bak", href: "/p-c" }])] };

  const boy = boyBul(mesaj);
  if (boy && (!u || u.grup === "top") && !/tl|lira/.test(s)) {
    const cap = capBul(boy), t = bulSlug(`${cap}-cm`), h = /hamile|gebe/.test(s);
    return { metin: `${boy} cm boy için uygun ölçü ${cap} cm.${boy >= 160 && boy <= 170 ? " Sınıra yakınsın: bacak boyun uzunsa 65 cm, kısaysa 55 cm daha rahat gelir." : ""}${h ? " Hamilelikte kullanmadan önce doktoruna veya ebene danış." : ""}`, kartlar: [kart(t), kart(bulSlug(h ? "hamile" : "pompa-ve-tipa"))], bilgi: { urun: t.ad, "Boy": `${boy} cm` }, cip: [{ ad: "Bana uygun teklif bul", akis: "al" }, { ad: "Ne kadar?", soru: `${cap} cm pilates topu fiyatı` }] };
  }
  if (/fiyat|kac (para|tl|lira)|ne kadar|ucret|butce/.test(s)) {
    if (/ders|seans/.test(s)) return { metin: "Ders ücretleri şehre, ders türüne ve paket sayısına göre çok değişiyor. Şehrini alırsam sana uygun seçenekleri sorabiliriz.", cip: [{ ad: "Ders talebi bırak", akis: "ders" }] };
    if (u && enAz(u)) return { metin: `${u.ad} için bu yıl gördüğümüz örnekler ${tl(enAz(u)!)}${enCok(u) !== enAz(u) ? ` ile ${tl(enCok(u)!)} arasında` : " civarında"}. Fiyatlar değişebilir; bütçeni söylersen sana uygun olanı bulalım.`, kartlar: [kart(u)], bilgi: { urun: u.ad }, cip: [{ ad: "Bana teklif bul", akis: "al" }] };
    if (u) return { metin: `${u.ad} için yayınlayabileceğimiz sağlam bir fiyat örneği yok, çoğu satıcı teklifle çalışıyor. İhtiyacını alıp fiyat sorabiliriz.`, kartlar: [kart(u)], bilgi: { urun: u.ad }, cip: [{ ad: "Fiyat sorulsun", akis: "al" }] };
    return { metin: "Hangi ürünün fiyatına bakalım?", cip: ["65 cm pilates topu", "Reformer", "Pilates matı", "Pilates bandı", "Bosu topu"].map((x) => ({ ad: x, soru: `${x} fiyatı` })) };
  }
  if (/hangi top|top (onerisi|secimi|almak|alacag|istiyorum)|kac cm|topu? boy/.test(s) && !(u && u.slug !== "hamile" && /ne ise|nedir/.test(s))) return { metin: `Pilates topu boya göre seçilir. Boyun kaç cm? Örneğin "168" yazman yeterli.\n${BOYLAR.map((b) => `${b.metin}: ${b.cap} cm`).join("\n")}`, cip: ["160", "168", "175", "185"].map((x) => ({ ad: `${x} cm`, soru: `Boyum ${x}` })) };

  const q = kelime(mesaj);
  if (q.length) {
    const en = HAVUZ.map((h) => ({ h, p: q.reduce((n, x) => n + (h.k.has(x) ? 1 : x.length > 4 && [...h.k].some((y) => y.startsWith(x.slice(0, 5))) ? 0.7 : 0), 0) / Math.sqrt(q.length) + (u && h.u === u ? 0.6 : 0) })).sort((a, b) => b.p - a.p)[0];
    if (en && en.p >= 1.25) return { metin: en.h.cevap + (SAGLIK.test(s) ? "\n\nBu genel bilgidir. Kendi durumun için doktoruna veya fizyoterapistine danış." : ""), kartlar: [kart(en.h.u)], bilgi: { urun: en.h.u.ad }, cip: [{ ad: "Bu ürün için teklif", akis: "al" }] };
  }
  if (u) return { metin: u.cevap, kartlar: [kart(u), ...u.ilgili.slice(0, 1).map((x) => kart(bulSlug(x)))], bilgi: { urun: u.ad }, cip: [{ ad: "Bana teklif bul", akis: "al" }, { ad: "Fiyatı ne kadar?", soru: `${u.ad} fiyatı` }] };
  if (SAGLIK.test(s)) return { metin: "Sağlık durumunla ilgili karar için doktoruna veya fizyoterapistine danışman gerekir. İstersen sana yakın, fizyoterapist eşliğinde çalışan stüdyo arayalım.", cip: [{ ad: "Klinik pilates arıyorum", akis: "ders" }] };
  if (/^(merhaba|selam|iyi (gunler|aksamlar)|slm|mrb)/.test(s)) return { metin: "Merhaba! Top seçimi, alet alım satımı, ders bulma veya stüdyo kaydı için yardımcı olabilirim.", cip: [{ ad: "Top seçeceğim", soru: "Hangi top" }, { ad: "Alet alacağım", akis: "al" }, { ad: "Aletimi satacağım", akis: "sat" }, { ad: "Ders arıyorum", akis: "ders" }] };
  if (/tesekkur|sagol|eyvallah/.test(s)) return { metin: "Rica ederim. Başka bir sorun olursa buradayım." };
  return { metin: "Bunu tam anlayamadım ve yanlış bilgi vermek istemem. Aşağıdakilerden biri mi, yoksa ekibimiz mi yardımcı olsun?", cip: [{ ad: "Ürün alacağım", akis: "al" }, { ad: "Aletimi satacağım", akis: "sat" }, { ad: "Ders arıyorum", akis: "ders" }, { ad: "Canlı temsilci", canli: true }] };
}
