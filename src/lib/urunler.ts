// Ticari sayfaların tek kaynağı: /pilates-topu/* ve /urunler/*.
// Kural: fiyatlar yalnız gerçekten görülen ilanlardan, kaynağıyla yazılır. Puan, yorum, stok uydurulmaz.

export const SITE = "https://www.pilatestopu.com";
export const GUNCELLEME = "2026-12-24";

export type Art =
  | "ball" | "mini" | "peanut" | "spiky" | "bosu" | "pump" | "mat" | "band"
  | "ring" | "roller" | "reformer" | "cadillac" | "chair" | "set" | "sock";

export type Fiyat = { urun: string; tl: number; kaynak: "cimri" | "teknosa" | "koctas" | "akakce" | "idefix" | "n11" | "trendyol" };

export type Urun = {
  grup: "top" | "urun";
  slug: string;
  ad: string;
  h1: string;
  title: string;
  desc: string;
  art: Art;
  cap?: number;
  cevap: string;
  ozet: [string, string][];
  secim: [string, string][];
  fiyat?: Fiyat[];
  fiyatNot?: string;
  sss: [string, string][];
  ilgili: string[];
  yazi?: [string, string][];
};

export const KAYNAK: Record<Fiyat["kaynak"], string> = {
  cimri: "Cimri", teknosa: "Teknosa", koctas: "Koçtaş", akakce: "Akakçe", idefix: "idefix", n11: "n11", trendyol: "Trendyol",
};

export { BOYLAR, capBul } from "./boy";

const T = (x: Omit<Urun, "grup">): Urun => ({ grup: "top", ...x });
const U = (x: Omit<Urun, "grup">): Urun => ({ grup: "urun", ...x });

export const URUNLER: Urun[] = [
  // ───────────── PİLATES TOPU ─────────────
  T({
    slug: "55-cm", ad: "55 cm pilates topu", art: "ball", cap: 55,
    h1: "55 cm pilates topu",
    title: "55 cm Pilates Topu: Kimlere Uygun, Fiyatları ve Seçimi",
    desc: "55 cm pilates topu 165 cm ve altındaki boylar için uygundur. Güncel fiyat örnekleri, 55 mi 65 mi sorusunun cevabı ve alırken bakılacaklar.",
    cevap: "55 cm pilates topu, boyu 165 cm ve altında olanlar için uygun ölçüdür. Topun üzerine oturduğunda dizlerin yaklaşık 90 derece bükülüyor ve ayak tabanların yere tam basıyorsa ölçü doğrudur.",
    ozet: [["Uygun boy", "165 cm ve altı"], ["Kullanım", "Oturma, köprü, karın, esneme"], ["Bir üst ölçü", "65 cm"]],
    secim: [
      ["55 cm mi, 65 cm mi?", "Boyun 160-168 cm arasındaysa sınırdasın. Bacakların gövdene göre uzunsa 65 cm, kısaysa 55 cm daha rahat gelir. Topu biraz az şişirerek ölçüyü 2-3 cm küçültebilirsin ama büyütemezsin; kararsızsan 65 cm daha esnek bir seçimdir."],
      ["Patlamaya karşı dayanıklı yapı", "Ürün adında veya kutuda \"anti-burst\" ibaresini ara. Bu topta delinme olursa hava birden değil yavaşça boşalır."],
      ["Pompa ve tıpa", "Bazı modellerde pompa ayrı satılır. Fiyatları karşılaştırırken pompa ve yedek tıpanın dahil olup olmadığına bak."],
    ],
    fiyat: [
      { urun: "USR GB553 55 cm", tl: 488.9, kaynak: "cimri" },
      { urun: "USR GB552 55 cm", tl: 521.9, kaynak: "cimri" },
      { urun: "Avessa 55 cm, pompalı", tl: 527.06, kaynak: "cimri" },
      { urun: "USR 553B 55 cm + pompa", tl: 589.9, kaynak: "cimri" },
      { urun: "Bloom LB7051 55 cm", tl: 757.29, kaynak: "cimri" },
    ],
    sss: [
      ["55 cm pilates topu kaç boy için?", "165 cm ve altındaki boylar için uygundur."],
      ["1.65 boya kaç cm pilates topu?", "165 cm sınır değerdir. 55 cm uygundur; bacak boyun uzunsa 65 cm'yi de rahat kullanırsın."],
      ["55 cm top hamilelikte kullanılır mı?", "Boyun 165 cm ve altındaysa ölçü olarak uygundur. Hamilelikte topla egzersize başlamadan önce doktoruna veya ebene danış."],
    ],
    ilgili: ["65-cm", "kucuk", "hamile", "pompa-ve-tipa"],
    yazi: [["pilates-topu-boyutu-secimi", "Boy ölçüsüne göre top seçimi"], ["yeni-baslayanlar-icin-pilates-topu-hareketleri", "Yeni başlayanlar için top hareketleri"]],
  }),
  T({
    slug: "65-cm", ad: "65 cm pilates topu", art: "ball", cap: 65,
    h1: "65 cm pilates topu",
    title: "65 cm Pilates Topu: Fiyatları, Kaç Boya Uygun, Nasıl Seçilir",
    desc: "65 cm pilates topu 166-179 cm boy aralığı içindir. Delta, USR, Voit ve Busso modellerinden güncel fiyat örnekleri ve seçim ölçütleri.",
    cevap: "65 cm pilates topu, 166-179 cm boy aralığı için uygun ölçüdür ve evde ortak kullanım için en esnek seçenektir. Aralık 2026'da gördüğümüz modellerin fiyatı 348 TL ile 800 TL arasındaydı.",
    ozet: [["Uygun boy", "166-179 cm"], ["Kullanım", "Tüm vücut egzersizi, oturma, esneme"], ["Komşu ölçüler", "55 cm ve 75 cm"]],
    secim: [
      ["Aynı evde farklı boylar", "Evde biri 160, diğeri 175 cm ise tek top için 65 cm en mantıklı ortadır. Kısa olan kişi için topu biraz daha az şişirmek yeterlidir."],
      ["Fiyat farkı nereden geliyor?", "Marka, malzeme kalınlığı ve pompanın dahil olup olmaması fiyatı belirler. Aynı ölçüde iki katı aşan farklar normaldir; önce taşıma kapasitesi ve anti-burst bilgisini karşılaştır."],
      ["Taşıma kapasitesi", "Üreticiler genelde iki değer verir: durağan yük ve hareketli kullanım. Senin için önemli olan hareketli kullanım değeridir ve kutuda yazmalıdır."],
    ],
    fiyat: [
      { urun: "Delta Dura-Strong Deluxe 65 cm", tl: 348, kaynak: "cimri" },
      { urun: "USR GB652 65 cm", tl: 542.9, kaynak: "cimri" },
      { urun: "Busso 65 cm", tl: 584.91, kaynak: "cimri" },
      { urun: "USR 652B 65 cm + pompa", tl: 639.9, kaynak: "cimri" },
      { urun: "Rebuwo 65 cm", tl: 756, kaynak: "cimri" },
      { urun: "Voit Gymball 65 cm, pompalı", tl: 799.9, kaynak: "cimri" },
    ],
    sss: [
      ["65 cm pilates topu kaç boya uygun?", "166-179 cm boy aralığına uygundur."],
      ["65 cm pilates topu ne kadar?", "24 Aralık 2026'da baktığımız modellerde fiyatlar 348 TL ile 799,90 TL arasındaydı. Kampanyalara göre değişir."],
      ["65 cm top tam şişince kaç cm olmalı?", "Yerden en üst noktasına kadar 65 cm olmalı. Duvara 65 cm yüksekliğe bant yapıştırıp topu yanına koyarak kolayca ölçebilirsin."],
    ],
    ilgili: ["55-cm", "75-cm", "dikenli", "pompa-ve-tipa"],
    yazi: [["pilates-topu-fiyatlari-ve-en-iyi-markalar", "Pilates topu markaları"], ["pilates-topu-hareketleri-rehberi", "Pilates topu hareketleri"]],
  }),
  T({
    slug: "75-cm", ad: "75 cm pilates topu", art: "ball", cap: 75,
    h1: "75 cm pilates topu (büyük boy)",
    title: "75 cm Pilates Topu (Büyük Boy): Fiyatları ve Kimlere Uygun",
    desc: "75 cm büyük boy pilates topu 180-190 cm boy aralığı için uygundur. Güncel fiyat örnekleri, büyük topun farkı ve seçim ölçütleri.",
    cevap: "75 cm pilates topu, 180-190 cm boy aralığı için uygun olan büyük boy ölçüdür. Daha kısa biri kullandığında ayakları yere tam basmaz ve denge zorlaşır.",
    ozet: [["Uygun boy", "180-190 cm"], ["Diğer adı", "Büyük boy pilates topu"], ["Kapladığı alan", "Yaklaşık 75 × 75 cm"]],
    secim: [
      ["Büyük top daha mı iyi?", "Hayır. Doğru top, boyuna uyan toptur. Büyük alındığında kalça dizden yukarıda kalır, karın hareketlerinde kontrol azalır."],
      ["Oturma topu olarak", "Çalışma masasında oturmak için alıyorsan masa yüksekliğini de hesaba kat. Standart masada 75 cm top çoğu kişiyi fazla yükseltir."],
      ["Saklama yeri", "Şişik halde ciddi yer kaplar. Duvar askısı veya filesi düşün, ya da kullanmadığın dönemde havasını indir."],
    ],
    fiyat: [
      { urun: "Delta DS 9969 75 cm", tl: 440, kaynak: "cimri" },
      { urun: "USR GB753 75 cm", tl: 630.9, kaynak: "cimri" },
      { urun: "Avessa 75 cm, pompalı", tl: 670, kaynak: "teknosa" },
      { urun: "USR 753B 75 cm + pompa", tl: 729.9, kaynak: "cimri" },
    ],
    sss: [
      ["Büyük pilates topu kaç cm?", "Türkiye'de büyük boy denince genelde 75 cm kastedilir. En büyük yaygın ölçü 85 cm'dir."],
      ["1.75 boya 75 cm top olur mu?", "175 cm için önerimiz 65 cm. 75 cm'yi ancak bacak boyun belirgin şekilde uzunsa düşün."],
      ["75 cm pilates topu fiyatı ne kadar?", "Aralık 2026'da gördüğümüz örnekler 440 TL ile 730 TL arasındaydı."],
    ],
    ilgili: ["65-cm", "85-cm", "fistik", "pompa-ve-tipa"],
    yazi: [["pilates-topu-buyuk-swiss-ball", "Büyük pilates topu rehberi"]],
  }),
  T({
    slug: "85-cm", ad: "85 cm pilates topu", art: "ball", cap: 85,
    h1: "85 cm pilates topu (en büyük boy)",
    title: "85 cm Pilates Topu: En Büyük Boy Kimlere Uygun?",
    desc: "85 cm, yaygın satılan en büyük pilates topu ölçüsüdür ve 190 cm üzeri boylar içindir. Seçim, yer ihtiyacı ve alternatifleri.",
    cevap: "85 cm, Türkiye'de yaygın satılan en büyük pilates topu ölçüsüdür ve 190 cm üzerindeki boylar için uygundur. Boyun 180-190 cm arasındaysa 75 cm genellikle daha kontrollüdür.",
    ozet: [["Uygun boy", "191 cm ve üzeri"], ["Diğer adı", "En büyük boy"], ["Bir alt ölçü", "75 cm"]],
    secim: [
      ["Önce 75 cm'yi dene", "Bir spor mağazasında 75 cm topa otur. Dizlerin kalçandan yüksekte kalıyorsa 85 cm'ye geç."],
      ["Yer hesabı", "Topla hareket ederken her yönde en az bir kol boyu boşluk gerekir; 85 cm top için yaklaşık 2,5 × 2,5 metrelik alan rahattır."],
      ["Model az, bilgi önemli", "Bu ölçüde seçenek sınırlıdır. Taşıma kapasitesi yazmayan ürünü alma."],
    ],
    sss: [
      ["En büyük pilates topu kaç cm?", "Yaygın satılan en büyük ölçü 85 cm'dir."],
      ["85 cm top 1.80 boya uygun mu?", "180 cm için 75 cm öneriyoruz. 85 cm, 190 cm üzerindeki boylarda anlamlıdır."],
    ],
    ilgili: ["75-cm", "65-cm", "pompa-ve-tipa"],
  }),
  T({
    slug: "kucuk", ad: "Küçük pilates topu", art: "mini", cap: 25,
    h1: "Küçük pilates topu (20-25 cm mini top)",
    title: "Küçük Pilates Topu: 20-25 cm Mini Top Fiyatları ve Kullanımı",
    desc: "20 cm ve 25 cm mini pilates topu ne işe yarar, hangisini almalı? Delta, USR ve Busso mini toplarda güncel fiyat örnekleri.",
    cevap: "Küçük pilates topu 20-25 cm çapındadır; üzerine oturulmaz, bacak arasında, bel boşluğunda veya sırt altında destek ve direnç için kullanılır. İç bacak ve karın çalışması için alınan toptur, boya göre seçilmez.",
    ozet: [["Çap", "20-25 cm"], ["Kullanım", "İç bacak, karın, bel desteği"], ["Boya göre seçim", "Gerekmez"]],
    secim: [
      ["20 cm mi, 25 cm mi?", "Bacak arası sıkma ve bel desteği için 20 cm, sırt altında karın çalışması için 25 cm daha rahattır. Tek top alacaksan 25 cm daha çok hareketi karşılar."],
      ["Yumuşaklık", "Mini top tam sert şişirilmez. Elinle bastırdığında yaklaşık üçte bir çökmesi iyi bir ayardır."],
      ["Şişirme şekli", "Çoğu mini top pipetle ağızdan şişirilir. Pompa almana gerek olmayabilir; kutu içeriğine bak."],
    ],
    fiyat: [
      { urun: "Delta Dura-Strong 20 cm mini", tl: 123, kaynak: "cimri" },
      { urun: "Delta Dura-Strong Deluxe 25 cm", tl: 129, kaynak: "cimri" },
      { urun: "USR GB202 20 cm mini", tl: 131.9, kaynak: "cimri" },
      { urun: "Busso GYM-20 20 cm", tl: 139, kaynak: "cimri" },
      { urun: "Tryon 20 cm", tl: 177.75, kaynak: "cimri" },
      { urun: "Dynamic 20 cm", tl: 349, kaynak: "teknosa" },
    ],
    sss: [
      ["Küçük pilates topu kaç cm olmalı?", "20-25 cm arası olmalı. Çok yönlü kullanım için 25 cm iyi bir başlangıçtır."],
      ["Küçük pilates topu ne işe yarar?", "Bacak arasında sıkıldığında iç bacağı, bel ve sırt altına konduğunda karın kaslarını çalıştırmaya yardım eder; ayrıca destek sağlar."],
      ["Küçük top büyük topun yerini tutar mı?", "Hayır. Üzerine oturulan veya gövdeyle yaslanılan hareketler için boyuna uygun büyük top gerekir."],
    ],
    ilgili: ["55-cm", "pilates-seti", "pilates-cemberi", "dikenli"],
    yazi: [["kucuk-pilates-topu-ile-karin-hareketleri", "Küçük topla karın hareketleri"]],
  }),
  T({
    slug: "fistik", ad: "Fıstık pilates topu", art: "peanut",
    h1: "Fıstık pilates topu",
    title: "Fıstık Pilates Topu: 45x90 cm Ölçüsü, Fiyatı ve Kullanımı",
    desc: "Fıstık şeklindeki pilates topu iki yana yuvarlanmadığı için daha dengelidir. Ölçüleri, kimlere uygun olduğu ve fiyat örnekleri.",
    cevap: "Fıstık pilates topu, ortası dar iki küreden oluşan ve yalnız ileri-geri yuvarlanan toptur. Yanlara kaymadığı için yuvarlak topa göre daha dengelidir. En yaygın ölçüsü 45 × 90 cm'dir.",
    ozet: [["Yaygın ölçü", "45 × 90 cm"], ["Farkı", "Yana yuvarlanmaz"], ["Kimler için", "Yeni başlayan, denge çalışan"]],
    secim: [
      ["Kimler tercih etmeli?", "Yuvarlak topta dengeyi zor bulanlar ve çocuklarla veya fizyoterapist eşliğinde çalışanlar için daha güvenli bir başlangıçtır."],
      ["Kimler için gereksiz?", "Amacın denge ve karın kaslarını zorlamaksa yuvarlak top daha etkilidir; fıstık top işi kolaylaştırır."],
      ["Ölçü nasıl okunur?", "İlk sayı yükseklik, ikinci sayı uzunluktur. Oturacaksan yüksekliğe bak: 45 cm, kısa boylular için uygun bir oturma yüksekliğidir."],
    ],
    fiyat: [{ urun: "Clifton fıstık 90 × 45 cm, pompalı", tl: 454, kaynak: "trendyol" }],
    sss: [
      ["Fıstık pilates topu ne işe yarar?", "Denge kaybını azaltarak oturma, uzanma ve esneme hareketlerini daha kontrollü yapmanı sağlar."],
      ["Fıstık top mu, yuvarlak top mu?", "Denge konusunda çekiniyorsan fıstık, tüm vücut egzersizi istiyorsan yuvarlak top al."],
    ],
    ilgili: ["dikenli", "65-cm", "bosu", "hamile"],
  }),
  T({
    slug: "dikenli", ad: "Dikenli pilates topu", art: "spiky",
    h1: "Dikenli pilates topu",
    title: "Dikenli Pilates Topu: Ne İşe Yarar, 55-85 cm Seçenekleri",
    desc: "Dikenli (tırtıklı) pilates topunun düz toptan farkı, ölçü seçimi, masaj topuyla karıştırılmaması ve fiyat örnekleri.",
    cevap: "Dikenli pilates topu, yüzeyinde yumuşak çıkıntılar olan toptur. Çıkıntılar ciltte masaj hissi verir ve topun kaymasını azaltır. Ölçüsü düz top gibi boya göre seçilir.",
    ozet: [["Ölçüler", "55, 65, 75, 85 cm"], ["Farkı", "Masaj hissi, daha az kayma"], ["Karıştırma", "7-10 cm masaj topu ayrı üründür"]],
    secim: [
      ["Büyük top mu, masaj topu mu?", "Aramalarda ikisi aynı adla çıkar. Üzerine oturacaksan 55 cm ve üstünü, ayak tabanı veya sırt masajı istiyorsan 7-10 cm'lik küçük dikenli topu al."],
      ["Çıkıntı sertliği", "Çıplak ciltle kullanacaksan yumuşak çıkıntılı modeli seç. Sert olanlar uzun oturuşta rahatsız eder."],
      ["Temizlik", "Çıkıntı araları ter tutar. Her kullanımdan sonra nemli bezle sil ve kurumadan kaldırma."],
    ],
    fiyat: [
      { urun: "Clifton tırtıklı pilates topu", tl: 524.21, kaynak: "idefix" },
      { urun: "Leyaton dikenli 65 cm", tl: 524.21, kaynak: "akakce" },
    ],
    sss: [
      ["Dikenli pilates topu ne işe yarar?", "Normal topla yapılan hareketleri yaparsın; ek olarak yüzey masaj hissi verir ve kaymayı azaltır."],
      ["Dikenli top selülite iyi gelir mi?", "Bunu destekleyen güçlü bir kanıt yok. Ürünü masaj hissi ve tutunma için al."],
    ],
    ilgili: ["65-cm", "fistik", "foam-roller"],
    yazi: [["pilates-masaj-topu-lacrosse", "Masaj topu kullanımı"]],
  }),
  T({
    slug: "bosu", ad: "Bosu topu", art: "bosu",
    h1: "Bosu topu (yarım pilates topu)",
    title: "Bosu Topu (Yarım Pilates Topu): Fiyatları ve Seçim Rehberi",
    desc: "Bosu topu yani yarım denge topu ne işe yarar, 46 cm mi 60 cm mi almalı? 2026 fiyat örnekleri ve güvenli kullanım.",
    cevap: "Bosu topu, düz bir tabana bağlı yarım küre biçiminde denge aletidir; yarım pilates topu olarak da bilinir. Ayakta denge, squat ve karın çalışmalarında kullanılır. 2026'da gördüğümüz örnekler yaklaşık 1.500 TL'den başlıyordu.",
    ozet: [["Yaygın çap", "46-63 cm"], ["Kullanım", "Denge, squat, karın"], ["İki yönlü", "Kubbe yukarı veya aşağı"]],
    secim: [
      ["46 cm mi, 60 cm mi?", "Üzerinde iki ayakla duracaksan 58-63 cm'yi seç. 46 cm küçük evlerde işe yarar ama ayak aralığı daralır."],
      ["Direnç lastikleri", "Bazı modellerde yanlarda lastik bulunur ve kol çalışması eklenir. Lastik bağlantısının metal veya kalın plastik olmasına bak."],
      ["Orijinal BOSU ile benzerleri", "BOSU aslında bir markadır; orijinal ürünler benzerlerinden çok daha pahalıdır. Ev kullanımı için kaymaz tabanlı, kapasitesi yazan bir benzer model yeterli olabilir."],
    ],
    fiyat: [
      { urun: "Slipt yarım denge topu, lastikli", tl: 1529.1, kaynak: "idefix" },
      { urun: "Yarım denge topu 60 cm", tl: 1646.5, kaynak: "akakce" },
      { urun: "Gymo Pro Series 46 cm", tl: 2023.08, kaynak: "idefix" },
      { urun: "Avessa BOSU-300", tl: 2600, kaynak: "teknosa" },
      { urun: "Povit 62 cm", tl: 3233.02, kaynak: "idefix" },
      { urun: "BOSU Balance Trainer (orijinal) 50 cm", tl: 9900, kaynak: "akakce" },
    ],
    sss: [
      ["Bosu topu nedir?", "Bir tarafı düz, diğer tarafı şişme yarım küre olan denge aletidir."],
      ["Yarım pilates topu ile bosu aynı şey mi?", "Evet, Türkiye'de ikisi aynı ürün için kullanılır."],
      ["Yeni başlayan bosu kullanabilir mi?", "Evet, kubbe yukarı ve bir duvarın yanında başla. Platform yukarı kullanım çok daha zordur."],
    ],
    ilgili: ["fistik", "65-cm", "pilates-bandi"],
    yazi: [["bosu-ball-denge-pilates", "Bosu ile denge çalışması"]],
  }),
  T({
    slug: "hamile", ad: "Hamile pilates topu", art: "ball", cap: 65,
    h1: "Hamileler için pilates topu (doğum topu)",
    title: "Hamile Pilates Topu Kaç cm Olmalı? Doğum Topu Seçimi",
    desc: "Hamilelikte pilates topu boya göre seçilir: 165 cm ve altı 55 cm, 166-179 cm için 65 cm. Güvenli seçim ve dikkat edilecekler.",
    cevap: "Hamile pilates topu ayrı bir ürün değildir; boyuna uygun, patlamaya karşı dayanıklı (anti-burst) normal pilates topudur. 165 cm ve altı için 55 cm, 166-179 cm için 65 cm, 180-190 cm için 75 cm seç. Kullanmadan önce doktoruna veya ebene danış.",
    ozet: [["Diğer adı", "Doğum topu"], ["Ölçü", "Boya göre 55, 65, 75 cm"], ["Şart", "Anti-burst ve kaymaz yüzey"]],
    secim: [
      ["Kalça dizden biraz yüksekte", "Oturduğunda kalçan diz hizasında veya hafif üstünde olmalı. Karnın büyüdükçe bu konum daha rahattır; sınırda kalıyorsan bir üst ölçüyü seç."],
      ["Düşmeye karşı", "Topu kaymayan bir matın üzerine koy, ilk denemelerde yanında biri olsun ve çorapla değil çıplak ayakla kullan."],
      ["Ne zaman kullanma?", "Kanama, su gelmesi, baş dönmesi, kasılma veya doktorunun hareketi kısıtladığı durumlarda topu kullanma ve sağlık ekibine başvur."],
    ],
    fiyatNot: "Hamilelere özel diye daha pahalı satılan topların ölçüsü ve yapısı çoğu zaman normal topla aynıdır. Fiyatı kendi ölçünün sayfasındaki örneklerle karşılaştır.",
    sss: [
      ["Hamile pilates topu kaç cm olmalı?", "Boya göre: 165 cm ve altı 55 cm, 166-179 cm için 65 cm, 180-190 cm için 75 cm."],
      ["Pilates topu doğumu başlatır mı?", "Topta oturmanın doğumu başlattığını gösteren güçlü bir kanıt yok. Doğumda rahat bir pozisyon bulmaya yardım edebilir; kullanımını sağlık ekibinle konuş."],
      ["Doğum topu ile pilates topu aynı mı?", "Evet. Doğum topu, doğuma hazırlıkta ve doğumda kullanılan pilates topuna verilen addır."],
    ],
    ilgili: ["55-cm", "65-cm", "75-cm", "fistik"],
    yazi: [["hamile-pilates-topu-hareketleri", "Hamilelikte top hareketleri"], ["normal-dogum-icin-pilates-topu-hareketleri", "Doğuma hazırlıkta top"]],
  }),
  T({
    slug: "pompa-ve-tipa", ad: "Pompa ve tıpa", art: "pump",
    h1: "Pilates topu pompası ve tıpası",
    title: "Pilates Topu Tıpası ve Pompası: Nerede Satılır, Fiyatları",
    desc: "Pilates topu tıpası kayboldu mu? Yedek tıpa ve pompa fiyatları, doğru ölçüyü bulma ve topu doğru şişirme.",
    cevap: "Pilates topu tıpası ve pompası ayrı satılır; internetteki spor ürünü satıcılarından yedek alabilirsin. Almadan önce delik çapını ölç: tıpalar standart değildir. 2026'da bir el pompası yaklaşık 109 TL, tek tıpa 87 TL civarındaydı.",
    ozet: [["Tıpa", "Delik çapına göre alınır"], ["Pompa", "Çift yönlü el pompası pratik"], ["Tekrar şişirme", "İlk 24 saat sonra tamamla"]],
    secim: [
      ["Tıpa ölçüsü", "Delik çapını cetvelle ölç ve ürün açıklamasıyla karşılaştır. Emin değilsen farklı çapların olduğu çoklu paket al."],
      ["Tıpa yerine ne kullanılır?", "Bant ve mantar gibi çözümler basınç altında fırlayabilir. Topun üzerine oturacaksan yalnız uygun tıpa kullan."],
      ["Doğru şişirme", "Topu önce çapının yüzde 80'ine kadar şişir, bir gün beklet, sonra tam ölçüsüne getir. Malzeme esner ve gerçek ölçüsüne oturur."],
    ],
    fiyat: [
      { urun: "Leyaton pilates topu tıpası, 1 adet", tl: 87.22, kaynak: "akakce" },
      { urun: "Leyaton pilates topu tıpası, 5 adet", tl: 88.88, kaynak: "akakce" },
      { urun: "Delta PMP 897 büyük el pompası", tl: 109, kaynak: "cimri" },
      { urun: "Avessa MB34035 çift yönlü pompa", tl: 260, kaynak: "teknosa" },
    ],
    sss: [
      ["Pilates topu tıpası nerede satılır?", "Spor mağazalarında ve internetteki pazaryerlerinde \"pilates topu tıpası\" adıyla satılır."],
      ["Pilates topu evde neyle şişirilir?", "El veya ayak pompası en kolayıdır. Bisiklet pompası ancak uygun uçla çalışır."],
      ["Pilates topu ne kadar şişirilmeli?", "Kutudaki çapa kadar. Üzerine oturduğunda birkaç santim çökmesi normaldir."],
    ],
    ilgili: ["65-cm", "75-cm", "kucuk"],
    yazi: [["pilates-topu-nasil-sisirilir", "Pilates topu nasıl şişirilir"], ["pilates-topu-sisirme-bakimi", "Bakım ve saklama"]],
  }),

  // ───────────── PİLATES ÜRÜNLERİ ─────────────
  U({
    slug: "reformer-pilates-aleti", ad: "Reformer pilates aleti", art: "reformer",
    h1: "Reformer pilates aleti",
    title: "Reformer Pilates Aleti: Fiyatları, Ölçüleri ve Ev Tipi Seçimi",
    desc: "Reformer pilates aleti fiyatları, ev tipi ve stüdyo tipi farkı, ölçüler ve satın almadan önce sorulacak sorular.",
    cevap: "Reformer pilates aleti, yaylı direnç sistemiyle hareket eden bir taşıyıcı yataktan oluşur. 2026'da Türkiye'de gördüğümüz yeni ahşap ve alüminyum modeller 49.900 TL ile 74.900 TL arasındaydı. Kurulum için yaklaşık 2,5 metre uzunluğunda alan ve çevresinde hareket boşluğu gerekir.",
    ozet: [["Yeni fiyat örneği", "49.900-74.900 TL"], ["Uzunluk", "Yaklaşık 2,3-2,5 m"], ["Yay", "Genelde 4-5 yay"]],
    secim: [
      ["Ev tipi mi, stüdyo tipi mi?", "Haftada birkaç saat tek kişi kullanacaksan ev tipi yeterli olabilir. Günde birkaç ders varsa stüdyo tipi al; ray, tekerlek ve yaylar sürekli kullanıma göre yapılmış olmalı."],
      ["Yedek parça", "Yay, halat, makara ve tekerlek aşınır. Satıcıya yedek parçanın Türkiye'de bulunup bulunmadığını ve fiyatını yazılı sor."],
      ["Nakliye ve kurulum", "Alet ağır ve uzundur. Fiyata kapıya teslim, kata çıkarma ve kurulum dahil mi, almadan öğren. Asansör ve kapı ölçülerini kontrol et."],
      ["Katlanır modeller", "Yerden kazandırır ama menteşe ve kilit ek aşınma noktasıdır. Açıkken sallanmadığını görerek al."],
    ],
    fiyat: [
      { urun: "Voit ahşap reformer", tl: 49900, kaynak: "cimri" },
      { urun: "Reforcat Tower Reformer Plus", tl: 49900, kaynak: "idefix" },
      { urun: "Port Pilates reformer", tl: 71900, kaynak: "cimri" },
      { urun: "Voit alüminyum reformer", tl: 74900, kaynak: "teknosa" },
    ],
    sss: [
      ["Reformer pilates aleti ne kadar?", "2026'da baktığımız yeni modeller 49.900 TL ile 74.900 TL arasındaydı. Stüdyo sınıfı ithal modeller bunun çok üstüne çıkabilir."],
      ["Reformer aleti için kaç metrekare gerekir?", "Aletin kendisi yaklaşık 2,5 × 0,7 metredir. Rahat inip binmek için 3,5 × 2 metrelik alan ayırmanı öneririz."],
      ["Eve reformer alınır mı?", "Düzenli kullanacaksan evet. Önce bir stüdyoda eğitmenle birkaç ders al; yay ayarı ve güvenli iniş biniş öğrenilmeden tek başına kullanma."],
      ["Reformer mı, cadillac mı?", "Ev için reformer yeterlidir. Cadillac daha çok stüdyo ve klinik kullanımı içindir."],
    ],
    ilgili: ["ikinci-el-reformer", "cadillac-pilates-aleti", "pilates-sandalyesi", "pilates-corabi"],
    yazi: [["reformer-pilates-makinesi-rehberi", "Reformer makinesi rehberi"], ["evde-reformer-pilates-kullanimi", "Evde reformer kullanımı"], ["reformer-pilates-ekipman-anatomi", "Reformerin parçaları"]],
  }),
  U({
    slug: "ikinci-el-reformer", ad: "İkinci el reformer", art: "reformer",
    h1: "İkinci el reformer pilates aleti",
    title: "İkinci El Reformer Pilates Aleti: Alım Satım ve Kontrol Listesi",
    desc: "İkinci el reformer alırken bakılacak 8 nokta, nakliye ve kurulum. Aletini satmak veya uygun reformer bulmak için ücretsiz talep bırak.",
    cevap: "İkinci el reformer alırken önce yayları, rayı ve taşıyıcı tekerlekleri yerinde kontrol et; yay yaşı ve yedek parça bulunabilirliği fiyattan önemlidir. Aletini satıyorsan veya arıyorsan aşağıdaki formla ücretsiz bırakabilirsin.",
    ozet: [["İlk bakılacak", "Yay, ray, tekerlek"], ["Unutulan gider", "Söküm, nakliye, kurulum"], ["Talep bırakmak", "Ücretsiz"]],
    secim: [
      ["Yaylar", "Paslanma, açılmış halka ve eşit olmayan uzama arıyorsun. Yayların ne zaman değiştiğini sor; bilinmiyorsa yeni yay setinin fiyatını pazarlığa kat."],
      ["Ray ve taşıyıcı", "Taşıyıcıyı baştan sona yavaşça sür. Takılma, ses veya yana kayma varsa tekerlek ve ray değişimi gerekebilir."],
      ["Halat, makara, kancalar", "Halatta tüylenme, makarada çatlak, kancada gevşeklik varsa kullanmadan değiştir."],
      ["Belge ve marka", "Faturayı, modeli ve seri numarasını iste. Üretici hâlâ parça veriyorsa alet daha uzun ömürlü olur."],
      ["Nakliye", "Alet söküldükten sonra tekrar kurulup denenmeli. Söküm, taşıma ve kurulumu kimin ödeyeceğini baştan yaz."],
    ],
    fiyatNot: "İkinci el fiyatı yaşa, markaya ve yay durumuna göre çok değiştiği için ortalama vermiyoruz. Karşılaştırma için yeni alet örnekleri 49.900 TL'den başlıyor.",
    sss: [
      ["İkinci el reformer alınır mı?", "Evet, yay ve ray durumu iyiyse ve yedek parça bulunuyorsa mantıklıdır. Görmeden ve denemeden ödeme yapma."],
      ["Kapora göndermeli miyim?", "Aleti görmeden kapora gönderme. Uzaktaysa canlı görüntülü aramada taşıyıcıyı ve yayları çalışırken göster."],
      ["Reformerimi burada nasıl satarım?", "Formda \"Satmak istiyorum\"u seç, marka, model, yaş ve şehri yaz. Uygun alıcı olduğunda seninle iletişime geçeriz."],
    ],
    ilgili: ["reformer-pilates-aleti", "cadillac-pilates-aleti", "pilates-sandalyesi"],
    yazi: [["reformer-pilates-ekipman-anatomi", "Reformerin parçaları"]],
  }),
  U({
    slug: "cadillac-pilates-aleti", ad: "Cadillac ve tower", art: "cadillac",
    h1: "Cadillac pilates aleti ve combo reformer",
    title: "Cadillac Pilates Aleti: Ölçüleri, Tower ve Combo Reformer Farkı",
    desc: "Cadillac, tower ve combo cadillac reformer arasındaki fark, gerçek ürün ölçüleri ve stüdyo için seçim ölçütleri.",
    cevap: "Cadillac, üzerinde metal çerçeve, yaylar ve barlar bulunan pilates yatağıdır. Combo cadillac reformer ise aynı gövdede hem reformer hem cadillac kullanımı sunar; alanı kısıtlı stüdyolar için uygundur. Türkiye'de satılan bir combo modelin kasası 69 × 249 cm, kulesi 190 cm'dir.",
    ozet: [["Örnek combo ölçü", "69 × 249 cm, kule 190 cm"], ["Kullanım", "Stüdyo, klinik"], ["Ev için", "Çoğu zaman gereksiz"]],
    secim: [
      ["Cadillac, tower, combo", "Cadillac tam boy çerçevedir. Tower, reformerin bir ucuna eklenen kuledir. Combo, reformer ile cadillacı birleştirir."],
      ["Tavan yüksekliği", "Kule yüksekliğine kol açıklığı ekle. Asılma hareketleri için 2,5 metrenin altındaki tavan rahat değildir."],
      ["Sabitleme", "Yaylı barlar ciddi kuvvet uygular. Üreticiden zemin sabitleme şartını ve taşıma kapasitesini yazılı iste."],
    ],
    fiyatNot: "Bu grupta fiyat aksesuar ve yay sayısına göre çok değişiyor ve birçok üretici teklifle satıyor. Formla talep bırakırsan ölçüne uygun teklif toplamana yardımcı oluruz.",
    sss: [
      ["Cadillac pilates aleti ölçüleri nedir?", "Örnek bir combo modelde kasa 69 × 249 × 40 cm, kule 79 × 190 cm'dir. Markaya göre değişir."],
      ["Combo cadillac reformer mantıklı mı?", "Tek alanda iki aleti sırayla kullanacaksan evet. İki öğrenci aynı anda çalışacaksa ayrı aletler gerekir."],
    ],
    ilgili: ["reformer-pilates-aleti", "ikinci-el-reformer", "pilates-sandalyesi"],
    yazi: [["cadillac-trapeze-table-rehberi", "Cadillac rehberi"], ["tower-pilates-ekipman-rehberi", "Tower rehberi"]],
  }),
  U({
    slug: "pilates-sandalyesi", ad: "Pilates sandalyesi", art: "chair",
    h1: "Pilates sandalyesi (Wunda Chair)",
    title: "Pilates Sandalyesi (Wunda Chair): Nedir, Kimler Almalı?",
    desc: "Pilates sandalyesi yani Wunda Chair nedir, reformerden farkı ne, ev ve stüdyo için seçerken nelere bakılır?",
    cevap: "Pilates sandalyesi (Wunda Chair), yaylı pedalı olan kutu biçiminde kompakt bir pilates aletidir. Reformere göre çok daha az yer kaplar ama denge ve kuvvet istediği için yeni başlayana ilk alet olarak önermeyiz.",
    ozet: [["Kapladığı alan", "Reformerin yaklaşık üçte biri"], ["Zorluk", "Orta-ileri"], ["Direnç", "Yaylı pedal"]],
    secim: [
      ["Tek pedal, çift pedal", "Bölünmüş (çift) pedal, sağ ve sol tarafı ayrı çalıştırır ve daha çok hareket sunar."],
      ["Tutamaçlar", "Yanlarda çıkarılabilir tutamaç olan modeller denge için daha güvenlidir."],
      ["Pilates topu sandalyesi değil", "Ofiste oturmak için top yerleştirilen sandalye farklı bir üründür; onun için boyuna uygun topa bak."],
    ],
    fiyatNot: "Türkiye'de az sayıda satıcısı var ve fiyatlar çoğunlukla teklifle veriliyor.",
    sss: [
      ["Pilates sandalyesi ne işe yarar?", "Pedala uygulanan yay direnciyle bacak, karın ve omuz kaslarını, ayakta veya oturarak çalıştırır."],
      ["Reformer yerine alınır mı?", "Yerin çok darsa ve deneyimliysen olabilir. Yeni başlayan için reformer daha uygundur."],
    ],
    ilgili: ["reformer-pilates-aleti", "cadillac-pilates-aleti", "bosu"],
  }),
  U({
    slug: "pilates-mati", ad: "Pilates matı", art: "mat",
    h1: "Pilates matı",
    title: "Pilates Matı: 10 mm mi 15 mm mi? Fiyatları ve Seçimi",
    desc: "Pilates matı kaç mm olmalı? 10 mm ve 15 mm farkı, malzeme seçimi ve 2026 fiyat örnekleri.",
    cevap: "Pilates için çoğu kişiye 10 mm mat uygundur: omurgayı korur, ayakta dengeyi bozmaz. Sert zeminde bel ve diz hassasiyetin varsa 15 mm seç. 4-6 mm matlar daha çok yoga içindir.",
    ozet: [["Genel öneri", "10 mm"], ["Hassas bel ve diz", "15 mm"], ["Standart boy", "Yaklaşık 60 × 180 cm"]],
    secim: [
      ["10 mm mi, 15 mm mi?", "15 mm daha yumuşaktır ama ayakta denge hareketlerinde ayağın gömülür. Yerde yatarak çalışıyorsan 15, karışık çalışıyorsan 10 mm al."],
      ["Malzeme", "NBR (köpük) yumuşak ve uygun fiyatlıdır, TPE daha az kayar ve daha uzun dayanır. Terliyorsan yüzeyi pürüzlü olanı seç."],
      ["Uzunluk", "Boyun 180 cm'nin üzerindeyse 180 cm'lik matta başın dışarıda kalır; daha uzun model ara."],
    ],
    fiyat: [
      { urun: "Pilates matı 10 mm, 60 × 180 cm", tl: 445.6, kaynak: "koctas" },
      { urun: "Walke Premium 10 mm, askılı", tl: 519.2, kaynak: "n11" },
      { urun: "Delta 10 mm, askılı", tl: 616.76, kaynak: "n11" },
      { urun: "Delta 15 mm", tl: 747.56, kaynak: "n11" },
      { urun: "Dynamic 15 mm Deluxe", tl: 930.6, kaynak: "cimri" },
    ],
    sss: [
      ["Pilates matı kaç mm olmalı?", "Çoğu kişi için 10 mm. Bel ve diz hassasiyetinde 15 mm."],
      ["Yoga matı ile pilates olur mu?", "Olur ama 4-6 mm yoga matı omurga üstünde yuvarlanan hareketlerde sert gelir."],
      ["Pilates minderi ile pilates matı aynı mı?", "Evet, satıcılar ikisini aynı ürün için kullanır."],
    ],
    ilgili: ["pilates-seti", "pilates-bandi", "pilates-corabi", "65-cm"],
    yazi: [["pilates-mati-secimi-rehberi", "Pilates matı seçimi"], ["pilates-mat-cesitleri-secim", "Mat çeşitleri"]],
  }),
  U({
    slug: "pilates-bandi", ad: "Pilates bandı", art: "band",
    h1: "Pilates bandı (pilates lastiği)",
    title: "Pilates Bandı ve Pilates Lastiği: Direnç Seçimi ve Fiyatları",
    desc: "Pilates bandı, pilates lastiği ve direnç lastiği farkı, hafif-orta-sert seçimi ve 2026 fiyat örnekleri.",
    cevap: "Pilates bandı (pilates lastiği), 150 cm civarında düz ve uzun bir direnç lastiğidir. Yeni başlıyorsan hafif veya orta sertlik al; tek bant yerine üçlü set, kol ve bacak için farklı direnç kullanmanı sağlar.",
    ozet: [["Yaygın ölçü", "150 × 15 cm"], ["Başlangıç", "Hafif veya orta"], ["En mantıklısı", "Üçlü set"]],
    secim: [
      ["Renk standart değildir", "Her markanın renk-direnç eşleşmesi farklıdır. Renge değil, üzerinde yazan sertliğe bak."],
      ["Uzun bant, halka bant", "Pilateste uzun açık bant kullanılır. Kalça için satılan kapalı halka lastik ayrı bir üründür."],
      ["Lateks alerjisi", "Çoğu bant lateksten yapılır. Alerjin varsa \"latekssiz\" veya TPE yazan ürünü al."],
      ["Ne zaman değişir?", "Üzerinde küçük yırtık, beyazlaşma veya yapışma gördüğünde kullanmayı bırak; kopan bant göze gelebilir."],
    ],
    fiyat: [
      { urun: "Voit pilates bandı", tl: 150, kaynak: "n11" },
      { urun: "Proforce pilates lastiği, sert", tl: 229, kaynak: "koctas" },
      { urun: "Leyaton 150 × 15 cm, sert", tl: 249, kaynak: "koctas" },
      { urun: "USR PBS31 üçlü set", tl: 510.9, kaynak: "cimri" },
      { urun: "Avessa CE-500 üçlü set", tl: 520, kaynak: "teknosa" },
    ],
    sss: [
      ["Pilates bandı ile pilates lastiği aynı mı?", "Evet, ikisi aynı ürünün adıdır."],
      ["Hangi sertlikte pilates bandı almalıyım?", "Yeni başlayan için hafif veya orta. Bacak çalışması için orta-sert daha uygundur."],
      ["Pilates bandı kaç metre olmalı?", "En az 150 cm. Boyun uzunsa 180-200 cm bacak hareketlerinde daha rahattır."],
    ],
    ilgili: ["pilates-cemberi", "pilates-seti", "pilates-mati"],
    yazi: [["pilates-lastigi-hareketleri-evde-tum-vucut-antrenmani", "Pilates lastiği hareketleri"], ["pilates-direnc-lastigi-rehberi", "Direnç lastiği rehberi"]],
  }),
  U({
    slug: "pilates-cemberi", ad: "Pilates çemberi", art: "ring",
    h1: "Pilates çemberi (pilates halkası)",
    title: "Pilates Çemberi (Pilates Halkası): Fiyatları ve Seçimi",
    desc: "Pilates çemberi ne işe yarar, 35 cm mi 38 cm mi? Pilates halkası seçimi ve 2026 fiyat örnekleri.",
    cevap: "Pilates çemberi (pilates halkası, magic circle), iki yanında tutma pedi olan 35-38 cm çapında esnek bir halkadır. Bacak arasında veya ellerin arasında sıkılarak iç bacak, göğüs ve kol çalıştırır. 2026'da ev tipi modeller 200-300 TL'den başlıyordu.",
    ozet: [["Çap", "35-38 cm"], ["Bölge", "İç bacak, göğüs, kol"], ["Diğer adı", "Magic circle"]],
    secim: [
      ["35 mi, 38 cm mi?", "Çoğu kişi için 35 cm yeterlidir. Uzun boylu veya geniş omuzluysan 38 cm daha rahat tutulur."],
      ["Pedler", "İç ve dış tarafta ped varsa halkayı hem sıkarak hem açarak kullanabilirsin."],
      ["Gövde", "Çok yumuşak plastik zamanla şeklini kaybeder. Fiberglas veya çelik çekirdekli gövde daha uzun dayanır."],
    ],
    fiyat: [
      { urun: "Cosfer süngerli çember", tl: 202.73, kaynak: "idefix" },
      { urun: "Delta Dura-Strong 35 cm", tl: 278, kaynak: "cimri" },
      { urun: "Altis PR-10", tl: 502.07, kaynak: "koctas" },
      { urun: "Avessa BPC-200", tl: 600, kaynak: "teknosa" },
      { urun: "Merrithew 14 inç", tl: 6221.1, kaynak: "cimri" },
    ],
    sss: [
      ["Pilates çemberi ne işe yarar?", "Sıkma ve açma direnciyle iç bacak, kalça, göğüs ve kol kaslarını çalıştırır."],
      ["Pilates halkası ile pilates çemberi aynı mı?", "Evet, aynı ürünün iki adıdır."],
      ["Hangi marka alınmalı?", "Ev kullanımı için iki tarafı pedli, gövdesi sağlam bir yerli satış markası yeterlidir. Stüdyoda günde birkaç ders kullanılacaksa profesyonel marka düşün."],
    ],
    ilgili: ["pilates-bandi", "kucuk", "pilates-seti"],
    yazi: [["pilates-cemberi-magic-circle-rehberi", "Pilates çemberi rehberi"]],
  }),
  U({
    slug: "foam-roller", ad: "Foam roller", art: "roller",
    h1: "Foam roller (pilates masaj rulosu)",
    title: "Foam Roller: Fiyatları, 30 cm mi 90 cm mi, Sert mi Yumuşak mı?",
    desc: "Foam roller seçimi: 30, 45, 60 ve 90 cm farkı, sertlik ve yüzey. 2026 fiyat örnekleriyle pilates için doğru rulo.",
    cevap: "Pilates için 90 cm düz yüzeyli foam roller en kullanışlısıdır; omurgan boydan boya üzerine sığar. Yalnız kas gevşetme ve taşıma istiyorsan 30-45 cm yeterlidir. İlk kez alıyorsan orta sertlik seç.",
    ozet: [["Pilates için", "90 cm, düz"], ["Masaj için", "30-45 cm, tırtıklı"], ["Başlangıç", "Orta sert"]],
    secim: [
      ["Düz mü, tırtıklı mı?", "Düz yüzey denge ve omurga çalışması için, tırtıklı yüzey belirli kas bölgelerine baskı içindir."],
      ["Sertlik", "Çok sert rulo başlangıçta can yakar ve kasın gerilmesine yol açar. Orta sertlikle başla."],
      ["Bel bölgesi", "Ruloyu doğrudan bel omurlarının üzerinde yuvarlama. Bel fıtığın veya ağrın varsa önce fizyoterapiste danış."],
    ],
    fiyat: [
      { urun: "Actifoam 30 cm tırtıklı, orta sert", tl: 378, kaynak: "akakce" },
      { urun: "Actifoam 45 cm tırtıklı, orta sert", tl: 468, kaynak: "akakce" },
      { urun: "Avessa MB-31000 33 cm", tl: 700, kaynak: "teknosa" },
      { urun: "Avessa BFR uzun 90 × 15 cm", tl: 1350, kaynak: "teknosa" },
      { urun: "TriggerPoint The Grid 1.0 33 cm", tl: 3541.89, kaynak: "akakce" },
    ],
    sss: [
      ["Foam roller kaç cm olmalı?", "Pilates ve omurga çalışması için 90 cm, bacak masajı için 30-45 cm."],
      ["Foam roller her gün kullanılır mı?", "Kas başına bir iki dakikayla her gün kullanılabilir. Keskin ağrı olursa bırak."],
    ],
    ilgili: ["dikenli", "pilates-mati", "pilates-bandi"],
    yazi: [["pilates-foam-roller-rehberi", "Foam roller ile pilates"]],
  }),
  U({
    slug: "pilates-seti", ad: "Pilates seti", art: "set",
    h1: "Pilates seti ve malzemeleri",
    title: "Pilates Seti ve Pilates Malzemeleri: Evde Başlangıç Listesi",
    desc: "Evde pilates için hangi malzemeler gerekir, hazır set mi tek tek mi almalı? Fiyat örnekleriyle başlangıç listesi.",
    cevap: "Evde pilatese başlamak için bir mat yeterlidir; ikinci olarak pilates bandı, üçüncü olarak boyuna uygun top al. Hazır setlerde top ölçüsü sana uymuyorsa parçaları ayrı almak daha doğrudur.",
    ozet: [["Şart olan", "Mat"], ["Sonra", "Bant, büyük top"], ["İsteğe bağlı", "Mini top, çember, rulo"]],
    secim: [
      ["Hazır set ne zaman mantıklı?", "İçindeki topun çapı boyuna uyuyorsa ve set, parçaların toplamından ucuzsa. Önce top ölçüsüne bak, çünkü en sık yapılan hata orada."],
      ["Setin içini say", "Bazı ürünlerde parça sayısı tıpa ve pompa ile şişirilir. Gerçekte kaç egzersiz aleti olduğuna bak."],
      ["Market setleri", "Zincir marketlerde dönemsel pilates ürünleri çıkar. Taşıma kapasitesi ve anti-burst bilgisi yazmayan topu alma."],
    ],
    fiyat: [
      { urun: "Cosfer çember + 3 bant + dambıl", tl: 773.1, kaynak: "idefix" },
      { urun: "USR 20 + 55 cm top, pompa, 2 lastik", tl: 999.9, kaynak: "cimri" },
      { urun: "USR 25 + 65 cm top, pompa, 3 lastik", tl: 1204.9, kaynak: "cimri" },
      { urun: "Actifoam tam set, 75 cm toplu", tl: 1533.67, kaynak: "akakce" },
    ],
    sss: [
      ["Pilates malzemeleri nelerdir?", "Mat, büyük pilates topu, mini top, pilates bandı, pilates çemberi, foam roller ve bosu ev kullanımının temel malzemeleridir. Reformer, cadillac ve sandalye büyük aletlerdir."],
      ["Pilatese başlamak için ne lazım?", "Kaymayan bir mat ve rahat kıyafet yeterlidir. Bant ve topu sonra ekleyebilirsin."],
      ["Stüdyo için toptan malzeme nereden alınır?", "Adet ve şehir bilgisini formla bırak; toptan satış yapan tedarikçilerden teklif toplamana yardımcı olalım."],
    ],
    ilgili: ["pilates-mati", "pilates-bandi", "65-cm", "pilates-cemberi"],
    yazi: [["pilates-ekipmanlari-tam-liste", "Pilates ekipmanları listesi"]],
  }),
  U({
    slug: "pilates-corabi", ad: "Pilates çorabı", art: "sock",
    h1: "Pilates çorabı",
    title: "Pilates Çorabı: Kaydırmaz Çorap Seçimi ve Neye Bakmalı",
    desc: "Pilates çorabı neden gerekir, reformer için hangisi uygun, parmaklı mı kapalı mı? Kısa ve net seçim rehberi.",
    cevap: "Pilates çorabı, tabanında kaymayı önleyen silikon noktalar olan çoraptır. Reformer stüdyolarının çoğu hijyen ve güvenlik için zorunlu tutar. Tabanın tamamını kaplayan silikon, yalnız birkaç noktası olandan daha iyi tutunur.",
    ozet: [["Şart olduğu yer", "Reformer stüdyoları"], ["Bakılacak", "Taban silikonu"], ["Yıkama", "Ters çevir, 30 derece"]],
    secim: [
      ["Kapalı, açık parmak, parmaklı", "Kapalı model herkese uyar. Parmaklı ve açık burunlu modeller parmak hareketini daha iyi hissettirir."],
      ["Beden", "Bol çorap ayağın içinde döner ve silikon işe yaramaz. İki beden arasındaysan küçüğünü al."],
      ["Kurutma", "Kurutma makinesi ve yumuşatıcı silikonu sertleştirir. Ters yıka, asarak kurut."],
    ],
    fiyatNot: "Çorapta fiyat marka ve çoklu pakete göre çok değişiyor; tek çift yerine üçlü paketlerin birim fiyatına bak.",
    sss: [
      ["Pilates çorabı şart mı?", "Evde mat üzerinde şart değil, çıplak ayak da olur. Reformer stüdyolarında genellikle istenir."],
      ["Erkekler için pilates çorabı var mı?", "Evet, 40 numara üstü ve unisex modeller satılıyor."],
    ],
    ilgili: ["reformer-pilates-aleti", "pilates-mati"],
    yazi: [["pilates-kiyafet-secimi", "Pilates kıyafeti seçimi"]],
  }),
];

export const yol = (u: Urun) => (u.grup === "top" ? `/pilates-topu/${u.slug}` : `/urunler/${u.slug}`);
export const bul = (grup: Urun["grup"], slug: string) => URUNLER.find((u) => u.grup === grup && u.slug === slug);
export const bulSlug = (slug: string) => URUNLER.find((u) => u.slug === slug)!;
export const tl = (n: number) =>
  n.toLocaleString("tr-TR", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " TL";

/** Blog yazısından en ilgili ticari sayfaya köprü (iç bağlantı). */
export function yaziUrunu(slug: string): Urun | null {
  const k: [RegExp, string][] = [
    [/hamile.*top|dogum.*top/, "hamile"], [/kucuk.*top|mini-top/, "kucuk"], [/sisir/, "pompa-ve-tipa"],
    [/bosu/, "bosu"], [/swiss-ball|pilates-topu/, "65-cm"], [/cadillac|tower|trapeze/, "cadillac-pilates-aleti"],
    [/chair|sandalye/, "pilates-sandalyesi"], [/reformer/, "reformer-pilates-aleti"], [/cember|magic-circle/, "pilates-cemberi"],
    [/foam-roller/, "foam-roller"], [/lasti|theraband|direnc|pilates-ban[dt]/, "pilates-bandi"],
    [/mat[i]?-|minder|mat-pilates/, "pilates-mati"], [/kiyafet|corap/, "pilates-corabi"], [/ekipman|malzeme/, "pilates-seti"],
  ];
  const e = k.find(([r]) => r.test(slug));
  return e ? bulSlug(e[1]) : null;
}
