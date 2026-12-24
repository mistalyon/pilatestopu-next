import type { AkisAdi } from "@/lib/sohbet-ac";
export type Adim = { id: string; soru: string | ((c: Record<string, string>) => string); secenek?: string[]; tip?: "metin" | "il" | "ad" | "telefon"; ipucu?: string; atla?: boolean; coklu?: boolean; eger?: (c: Record<string, string>) => boolean };

const SON: Adim[] = [
  { id: "Ad", soru: "Sana nasıl hitap edelim? Adını yazar mısın?", tip: "ad", ipucu: "Adın" },
  { id: "Telefon", soru: (c) => `Teşekkürler ${c.Ad?.split(" ")[0] || ""}. Seni hangi numaradan arayalım? Numaranı yalnız bu talep için kullanırız.`, tip: "telefon", ipucu: "05xx xxx xx xx" },
];
const SEHIR: Adim = { id: "sehir", soru: "Hangi şehirdesin?", tip: "il", ipucu: "Şehir yaz" };

export const AKIS: Record<AkisAdi, { tur: string; giris: string; adimlar: Adim[]; bitis: string }> = {
  al: { tur: "Almak istiyor", giris: "Sana uygun ürünü bulmak için birkaç kısa sorum var.", bitis: "Talebini aldım. İhtiyacına uygun seçenekleri bulup seni arayacağız.", adimlar: [
    { id: "urun", soru: "Ne almak istiyorsun?", secenek: ["Pilates topu", "Reformer", "Mat", "Bant veya çember", "Cadillac / tower", "Ev seti", "Başka bir ürün"], tip: "metin", ipucu: "Ürünü yaz" },
    { id: "Boy", soru: "Topu kullanacak kişinin boyu kaç cm?", tip: "metin", ipucu: "Örneğin 168", atla: true, eger: (c) => /top/i.test(c.urun || "") && !/\d{2} cm/.test(c.urun || "") },
    { id: "Kullanım", soru: "Nerede kullanacaksın?", secenek: ["Evde", "Stüdyoda", "Klinikte", "Hediye"], eger: (c) => !/top|mat|bant/i.test(c.urun || "") },
    { id: "Durum", soru: "Sıfır mı, ikinci el mi?", secenek: ["Sıfır", "İkinci el", "Fark etmez"], eger: (c) => /reformer|cadillac|tower|sandalye/i.test(c.urun || "") },
    { id: "Bütçe", soru: "Aklında bir bütçe var mı?", secenek: ["En uygunu", "Orta", "Kaliteli olsun, fark etmez"], tip: "metin", ipucu: "Tutar da yazabilirsin", atla: true },
    { id: "Ne zaman", soru: "Ne zaman almak istiyorsun?", secenek: ["Bu hafta", "Bu ay", "Araştırıyorum"] }, SEHIR, ...SON ] },
  sat: { tur: "Satmak istiyor", giris: "Aletini alıcıyla buluşturmak için bilgilerini alayım. Ücretsiz.", bitis: "Bilgilerini aldım. İnceleyip seni arayacağız; fotoğrafları o görüşmede isteyeceğiz.", adimlar: [
    { id: "urun", soru: "Ne satıyorsun?", secenek: ["Reformer", "Cadillac / tower", "Pilates sandalyesi", "Birden fazla alet", "Küçük ekipman"], tip: "metin", ipucu: "Ürünü yaz" },
    { id: "Model ve yaş", soru: "Modelini ve kaç yıllık olduğunu yazar mısın?", tip: "metin", ipucu: "Örneğin: ahşap, 3 yıllık" },
    { id: "Durum", soru: "Durumu nasıl?", secenek: ["Çok iyi", "İyi, küçük kusuru var", "Bakım ister"] },
    { id: "Beklenen fiyat", soru: "Beklediğin fiyat nedir?", tip: "metin", ipucu: "Tutar yaz", atla: true }, SEHIR, ...SON ] },
  ders: { tur: "Ders arıyor", giris: "Sana uygun dersi bulmak için birkaç kısa sorum var.", bitis: "Talebini aldım. Şehrindeki uygun stüdyo için seni arayacağız.", adimlar: [
    SEHIR, { id: "İlçe veya semt", soru: "Hangi ilçe veya semt?", tip: "metin", ipucu: "İlçe veya semt", atla: true },
    { id: "Ders türü", soru: "Nasıl bir ders istiyorsun?", secenek: ["Reformer", "Mat", "Klinik pilates", "Hamile pilatesi", "Online", "Emin değilim"] },
    { id: "Birebir / grup", soru: "Birebir mi, grup mu?", secenek: ["Birebir", "İki kişilik", "Grup", "Fark etmez"] },
    { id: "Deneyim", soru: "Daha önce pilates yaptın mı?", secenek: ["İlk kez", "Biraz", "Düzenli yapıyorum"] },
    { id: "Uygun zaman", soru: "Hangi zamanlar uygun?", secenek: ["Hafta içi gündüz", "Hafta içi akşam", "Hafta sonu"] }, ...SON ] },
  studyo: { tur: "Stüdyo kaydı (sohbet)", giris: "Stüdyonu şehrinde ders arayanlarla buluşturalım.", bitis: "Başvurunu aldım. Bilgileri doğrulamak için seni arayacağız.", adimlar: [
    { id: "urun", soru: "Stüdyonun adı nedir?", tip: "metin", ipucu: "Stüdyo adı" }, SEHIR,
    { id: "İlçe", soru: "Hangi ilçede?", tip: "metin", ipucu: "İlçe" },
    { id: "Dersler", soru: "En çok hangi dersleri veriyorsun?", secenek: ["Reformer", "Mat", "Klinik", "Hepsi"], tip: "metin", ipucu: "Dersleri yaz" },
    { id: "İhtiyaç", soru: "Sana en çok ne lazım?", secenek: ["Yeni üye", "Ekipman almak", "Ekipman satmak", "Hepsi"] }, ...SON ] },
  ara: { tur: "Geri arama istiyor", giris: "Ekibimiz seni arasın.", bitis: "Notunu aldım. Seni arayacağız.", adimlar: [
    { id: "Konu", soru: "Hangi konuda arayalım?", secenek: ["Ürün", "Ders", "Stüdyo kaydı", "Ekipman satışı"], tip: "metin", ipucu: "Konuyu yaz" }, ...SON ] },
  toptan: { tur: "Toptan almak istiyor", giris: "Toplu alım için birkaç bilgi alayım.", bitis: "Talebini aldım. Toptan teklifleri toplayıp seni arayacağız.", adimlar: [
    { id: "urun", soru: "Hangi ürünleri istiyorsun?", secenek: ["Mat", "Pilates topu", "Bant", "Reformer", "Stüdyo kurulumu"], tip: "metin", ipucu: "Ürünleri yaz" },
    { id: "Adet", soru: "Kaç adet?", tip: "metin", ipucu: "Örneğin: 20 mat, 10 top" },
    { id: "Kurum", soru: "Kim için?", secenek: ["Stüdyo", "Klinik", "Okul", "Otel / spor salonu", "Satış için"] },
    { id: "Ne zaman", soru: "Ne zaman lazım?", secenek: ["Bu hafta", "Bu ay", "Fiyat araştırıyorum"] }, SEHIR, ...SON ] },
};
