// En çok aranan ürünlerin uygulama ve karar bölümleri. Marka adı yazılmaz.
import type { Bolum } from "./icerik";

export const EK: Record<string, Bolum[]> = {
  "55-cm": [
    { b: "55 cm topla 15 dakikalık başlangıç programı", m: ["Aşağıdaki sıra kısa boylular için hazırlandı. Her hareketi yavaş yap, nefesini tutma. Haftada üç gün yeterlidir."], adim: [
      "Oturarak sekme, 2 dakika: Topun ortasına otur, ayaklar kalça genişliğinde. Küçük küçük sekerek dik durmayı bul.",
      "Leğen kemiği çemberi, 10 tekrar: Omuzlar sabit kalsın, kalçanla küçük daireler çiz. Sonra yön değiştir.",
      "Topta köprü, 10 tekrar: Sırtüstü yat, topukları topa koy, kalçanı kaldır. Bel değil kalça çalışmalı.",
      "Topu bacak arasında sıkma, 15 tekrar: Dizler bükük yat, topu dizlerinin arasında 3 saniye sık.",
      "Duvar çömelmesi, 10 tekrar: Topu belinle duvar arasına al, dizler parmak ucunu geçmeden çömel.",
      "Sırt uzatma, 8 tekrar: Topa karnınla yaslan, göğsünü yavaşça kaldır. Başını geriye atma.",
      "Çocuk duruşu, 1 dakika: Diz üstü otur, topu öne iterek sırtını uzat.",
    ] },
    { b: "Çocuk ve gençler için 55 cm", m: ["Boyu 150 cm civarına gelen gençler 55 cm topu rahat kullanır. Daha kısa çocuklarda 45 cm daha güvenlidir, çünkü ayak tabanının tamamı yere basmalıdır.", "Çocuk topla yalnız kalmamalı ve topu merdiven, cam kapı veya sivri köşeli mobilyadan uzak bir yerde kullanmalıdır. Okul ve anaokulu için alıyorsan birkaç farklı ölçü bulundurmak tek ölçüden toplu almaktan daha kullanışlıdır."] },
  ],
  "65-cm": [
    { b: "65 cm topla tüm vücut programı", m: ["Üç turluk bu program yaklaşık 20 dakika sürer. Turlar arasında bir dakika dinlen."], t: { k: ["Hareket", "Tekrar", "Dikkat"], s: [
      ["Topta köprü", "12", "Kaburgalar açılmasın"], ["Topla mekik", "12", "Bel topta destekli, çene göğüsten uzak"], ["Plank, önkollar topta", "20-30 saniye", "Kalça düşmesin"], ["Duvarda çömelme", "15", "Diz ikinci parmak yönünde"], ["Topu ayakla çekme", "10", "Kalça havada kalsın"], ["Yan yaslanma", "Her yön 8", "Boyun uzun kalsın"], ["Sırt uzatma", "10", "Hareketi belden zorlamadan"], ["El ayak top aktarma", "8", "Bel yerden kalkıyorsa bacağı az indir"] ] } },
    { b: "Zorluğu artırmanın dört yolu", l: ["Topu vücudundan uzaklaştır. Aynı hareket kaldıraç uzadığı için ağırlaşır.", "Ayaklarını birbirine yaklaştır, denge alanı küçülsün.", "Hareketin en zor yerinde üç saniye bekle.", "Topu yarım pompa daha şişir. Sert top daha çabuk yuvarlanır."] },
    { b: "Dört haftalık ilerleme", t: { k: ["Hafta", "Gün", "Hedef"], s: [["1", "2", "Oturma dengesi ve köprü"], ["2", "3", "Program bir tur"], ["3", "3", "Program iki tur"], ["4", "3", "Üç tur, planka 30 saniye"]] } },
  ],
  "75-cm": [
    { b: "Uzun boylular için 75 cm programı", adim: ["Topta oturup sırayla ayak kaldır, her yön 10 tekrar. Gövden yana kaymasın.", "Topu bel boşluğuna alıp duvarda çömel, 15 tekrar.", "Sırtını topa yatır, kalçan hafif aşağıda göğsünü aç, 1 dakika.", "Topukların topta köprü kur, 12 tekrar.", "Ellerin yerde, kaval kemiğin topta plank, 20 saniye.", "Topu iki elinle başının üstüne al, yana uzan, her yön 8 tekrar."] },
    { b: "65 mi 75 mi? Evde ölçerek karar ver", m: ["Dizlerini 90 derece bükerek bir sandalyeye otur ve yerden diz arkasına kadar ölç. Sonuç 45-50 cm ise 65 cm, 50 cm üzerindeyse 75 cm top daha rahattır. Top üzerine oturunca bir miktar çöker, bu yüzden çapı diz arkası yüksekliğinden büyük olur.", "Topu yalnız sırt esnetmek ve yaslanmak için alacaksan bir büyük boy, daha çok plank ve köprü için alacaksan bir küçük boy tercih edilebilir."] },
  ],
  kucuk: [
    { b: "Mini topla 10 dakikalık karın ve kalça serisi", adim: ["Topu kürek kemiklerinin arasına koy, dizler bükük küçük mekik yap, 15 tekrar.", "Topu bel altına al, bacakları masa konumunda sırayla indir, 10 tekrar.", "Topu dizlerin arasında sıkarak köprü kur, 15 tekrar.", "Yan yat, topu ayak bileklerinin arasında tut, iki bacağı birlikte kaldır, 10 tekrar.", "Emekleme duruşunda topu diz arkasına sıkıştır, topuğunu tavana it, her yön 12 tekrar.", "Otururken topu avuçların arasında göğüs hizasında 5 saniye sık, 10 tekrar."] },
    { b: "Reformer ve fizyoterapide neden kullanılır?", m: ["Mini top küçük olduğu için ayak bileği, diz arası veya bel altına yerleşir ve doğru kasın devreye girdiğini hissettirir. Reformerde dizlerin içe düşmesini önlemek, matta ise leğen kemiğini desteklemek için sık kullanılır.", "Fizyoterapide boyun, omuz ve pelvik taban çalışmalarında yardımcıdır. Ağrı için kullanacaksan hareketleri fizyoterapistin seçmeli."] },
  ],
  bosu: [
    { b: "Evde 15 dakikalık bosu programı", m: ["Duvarın veya sağlam bir sandalyenin yanında başla. Çıplak ayak ya da kaymaz tabanlı ayakkabı kullan."], t: { k: ["Hareket", "Süre veya tekrar", "Kolaylaştırma"], s: [["Kubbede iki ayak denge", "3 x 30 saniye", "Parmak ucunla duvara dokun"], ["Kubbeye adım alma", "Her ayak 12", "Adımı yavaşlat"], ["Kubbede yarım çömelme", "10", "Daha az in"], ["Eller kubbede plank", "20 saniye", "Dizleri yere koy"], ["Kubbede oturup diz çekme", "12", "Tek bacakla yap"], ["Tek ayak denge", "Her ayak 20 saniye", "Önce yerde çalış"]] } },
    { b: "Kimler bosuya başlamadan önce sormalı?", l: ["Son altı ayda ayak bileği burkulması veya diz ameliyatı geçirenler", "Baş dönmesi, vertigo veya denge kaybı yaşayanlar", "Hamileliğin ilerleyen döneminde olanlar", "Kemik erimesi tanısı olanlar ve düşme öyküsü bulunanlar"] },
  ],
  hamile: [
    { b: "Doktorun izin verdiyse: günlük 10 dakika", m: ["Bu hareketler hafif tutulmuştur. Kanama, sıvı gelmesi, kasılma, baş dönmesi veya ağrı olursa bırak ve doktorunu ara."], adim: ["Dik otur, ellerini karnına koy, burnundan derin nefes al ve uzun ver, 10 nefes.", "Kalçanı sağa sola yavaşça salla, 1 dakika.", "Kalçanla küçük daireler çiz, her yön 10 tekrar.", "Leğen kemiğini öne ve arkaya yuvarla, 10 tekrar.", "Dizlerinin üzerinde topa sarıl, sırtını yuvarla ve gevşe, 1 dakika.", "Topu duvarla belinin arasına al, çok az çömel, 8 tekrar. Eşin yanında dursun."] },
    { b: "Eşin veya yakının nasıl yardım eder?", l: ["Oturup kalkarken arkanda durup topu iki eliyle sabitler.", "Sen topa yaslanırken bel bölgene hafif masaj yapar.", "Zeminin kuru ve kaymaz olduğunu kontrol eder.", "Doğum çantasını hazırlarken hastanede top bulunup bulunmadığını sorar."] },
  ],
  "reformer-pilates-aleti": [
    { b: "Reformerde ilk ders: temel sıra", m: ["Yay rengi ve sertliği modele göre değişir. Eğitmenin veya kullanım kılavuzun söylediği yay sayısını esas al."], adim: ["Sırtüstü ayak itişi: Topuk, taban ve parmak ucu konumlarında onar tekrar.", "Koşu: Bacaklar uzunken topukları sırayla indir, 20 tekrar.", "Köprü: Yatak yerinden oynamadan kalçanı kaldır, 8 tekrar.", "Kol çekişi: Halatları yanlara indir, kaburgaların sabit kalsın, 10 tekrar.", "Bacak çemberi: Ayaklar halatta, küçük daireler, her yön 8 tekrar.", "Diz üstü itiş: Eller barda, yatağı kalçadan it, 8 tekrar.", "Esneme: Bir ayak yerde, kalça önünü uzat, her yön 30 saniye."] },
    { b: "Haftada kaç gün, ne kadar?", t: { k: ["Seviye", "Gün", "Süre", "Odak"], s: [["Yeni başlayan", "2", "40-50 dakika", "Yay ayarı, nefes, duruş"], ["Düzenli", "3", "50 dakika", "Kuvvet ve denge"], ["Deneyimli", "3-4", "50-60 dakika", "Tek taraf ve geçişler"]] } },
    { b: "Evde güvenlik kuralları", l: ["Yayı takmadan yatağın üstüne çıkma.", "Ayakta hareketleri aynasız ve yalnızken deneme.", "Çocuk ve evcil hayvan varken aleti açık bırakma; parmak rayla tekerlek arasına sıkışabilir.", "Alette kaymaz çorap kullan, saçını ve bol kıyafetini topla.", "Alışılmadık ses, sürtünme veya gevşek vida varsa çalışmayı bırak."] },
    { b: "Satın almak mı, derse gitmek mi?", m: ["Karar vermek için basit bir hesap yap: aletin toplam bedelini, bir ayda derse verdiğin tutara böl. Çıkan sayı, aletin kaç ayda kendini ödediğini söyler. Nakliye, bakım ve başlangıçta alman gereken dersleri de ekle.", "Evde tek başına çalışmayı sürdürebildiğinden emin değilsen önce üç ay düzenli mat programı dene. Bunu aksatmadan yapabiliyorsan reformer da köşede kalmaz."] },
  ],
  "ikinci-el-reformer": [
    { b: "Fiyat pazarlığı için kontrol tablosu", m: ["Her kusuru satıcıyla birlikte not et ve onarım tutarını servisten öğren. Pazarlığı tahminle değil bu listeyle yap."], t: { k: ["Gördüğün", "Ne anlama gelebilir?", "Ne yap?"], s: [["Yatak bir noktada takılıyor", "Rayda ezik veya tekerlek aşınması", "Rayı sök, düzlüğünü kontrol et"], ["Yayda boşluk veya pas", "Kopma tehlikesi", "Yay takımını değiştirme bedelini düş"], ["Halat tüylenmiş", "Ömrü dolmuş", "Halat ve makara fiyatı sor"], ["Döşeme yırtık", "Hijyen ve görünüm sorunu", "Kaplama teklifi al"], ["Gövdede gıcırtı", "Gevşek bağlantı veya çatlak", "Bağlantıları sık, çatlak varsa alma"]] } },
    { b: "Satış ilanı örneği", m: ["Bu düzeni kullanırsan alıcı aynı soruları tekrar sormaz: “Ahşap gövde ev tipi reformer. 2023'te alındı, haftada iki gün tek kişi kullandı. Yaylar bu yıl değişti. Uzunluk 240 cm. Döşemede küçük bir çizik var, fotoğrafı ekte. İzmir Bornova, zemin kat. Yerinde denenebilir, nakliye alıcıya ait.”"] },
    { b: "Kısa teslim belgesine ne yazılır?", l: ["Alıcı ve satıcının adı, telefonu", "Aletin türü, varsa seri numarası, rengi ve ölçüsü", "Bilinen kusurlar ve verilen aksesuarlar", "Satış tutarı, ödeme şekli ve tarih", "İki tarafın imzası ve teslim anındaki fotoğraflar"] },
  ],
  "pilates-mati": [
    { b: "Matla evde 20 dakikalık temel program", adim: ["Nefes, 2 dakika: Dizler bükük yat, kaburgalarını yana aç.", "Leğen kemiği yuvarlama, 10 tekrar: Belini yavaşça mata yaklaştır ve bırak.", "Yüzlük hazırlığı, 5 nefes turu: Baş ve kollar havada, dizler masa konumunda.", "Tek bacak uzatma, her yön 10 tekrar.", "Köprü, 12 tekrar.", "Yan bacak kaldırma, her yön 12 tekrar.", "Yüzükoyun göğüs kaldırma, 8 tekrar.", "Çocuk duruşu ve omurga dönüşü, 2 dakika."] },
    { b: "Yoga matı ile pilates matı aynı mı?", m: ["Yoga matı genelde 3-6 mm kalınlıktadır ve ayakta dengeyi bozmamak için ince tutulur. Pilateste omurga yerde yuvarlandığı için 10 mm ve üzeri daha rahattır.", "İki sporu da yapıyorsan 6-8 mm orta bir seçimdir. Dizlerin hassassa ince matın altına katlanmış havlu koyabilirsin."] },
    { b: "Seslere ve komşuya karşı", m: ["Apartmanda zıplamalı hareket yapıyorsan mat tek başına sesi kesmez. Matın altına kauçuk zemin koymak hem sesi azaltır hem matın kaymasını önler. Yalnız pilates yapıyorsan ek zemine gerek yoktur."] },
  ],
  "pilates-bandi": [
    { b: "Haftalık bant programı", t: { k: ["Gün", "Bölge", "Örnek hareket"], s: [["Pazartesi", "Sırt ve kol", "Oturarak kürek çekme, 3 x 12"], ["Çarşamba", "Kalça ve bacak", "Yana adım, 3 x 15"], ["Cuma", "Karın ve omuz", "Diz çekerken bandı açma, 3 x 10"], ["Pazar", "Esneme", "Sırtüstü bacak arkası germe, 3 x 30 saniye"]] } },
    { b: "Masa başında üç dakikalık mola", adim: ["Bandı omuz hizasında tut, kollarını yana aç, 12 tekrar.", "Bandı ayağının altından geçir, dirseklerini geriye çek, 12 tekrar.", "Bandı başının üstünde gergin tut, yana uzan, her yön 6 tekrar."] },
    { b: "Uzunluk ve kesim", m: ["Tüm vücut için en az 150 cm, uzun boylular ve bacak germe için 200 cm bant daha rahattır. Rulodan kesilen bandın ucu düzgün ve yırtıksız olmalıdır; küçük bir çentik germe sırasında büyür.", "Bandı elinde kaydırmamak için bileğini kırmadan avucuna bir tur sar. Düğüm atmak bandı zayıflatır, halka gerekiyorsa ayrı bir halka bant al."] },
  ],
  "pilates-cemberi": [
    { b: "Çemberle 12 dakikalık program", t: { k: ["Hareket", "Tekrar", "Bölge"], s: [["Göğüs önünde sıkma", "15", "Göğüs ve kol"], ["Baş üstünde sıkma", "10", "Omuz ve sırt"], ["Diz arasında köprü", "12", "İç bacak ve kalça"], ["Ayak bileği arasında bacak uzatma", "10", "Karın ve iç bacak"], ["Yan yatarak alt bacak kaldırma", "Her yön 12", "İç bacak"], ["Ayakta bir bacakla dıştan itme", "Her yön 12", "Kalça yanı"]] } },
    { b: "İki aylık ilerleme", l: ["İlk iki hafta yalnız elle sık, omuzların kulaklarına yaklaşmasın.", "Üçüncü haftada diz arası hareketleri ekle.", "Beşinci haftadan sonra sıkıp üç saniye beklemeye geç.", "Yedinci haftada mat programının içine her bölge için bir çember hareketi koy."] },
  ],
  "foam-roller": [
    { b: "Masa başında çalışanlar için akşam rutini", adim: ["Ruloyu sırtına yatay koy, ellerin ensede, küçük aralıklarla yukarı aşağı yuvarlan, 1 dakika.", "Rulo sırt ortasındayken göğsünü aç, 5 nefes kal.", "Ruloyu boylamasına koyup üstüne yat, kollarını yana bırak, 1 dakika.", "Uyluk önünde yavaşça ilerle, her bacak 1 dakika.", "Baldırda ağrılı noktada 20 saniye bekle, her bacak iki tur."] },
    { b: "Ne kadar baskı doğru?", m: ["Ağrıyı 10 üzerinden puanla. 4-5 arası rahatsızlık normaldir; nefesini tutuyor veya kasılıyorsan baskı fazladır. Diğer ayağına veya ellerine yük vererek azalt.", "Morarma, uyuşma veya ertesi gün artan ağrı doğru kullanmadığını gösterir. Birkaç gün ara ver ve daha yumuşak bir rulo dene."] },
  ],
  "pilates-seti": [
    { b: "Setle bir aylık plan", t: { k: ["Hafta", "Kullan", "Gün"], s: [["1", "Yalnız mat", "3"], ["2", "Mat ve bant", "3"], ["3", "Mat, bant ve mini top", "3-4"], ["4", "Hepsi, her ders bir araç öne çıksın", "4"]] } },
    { b: "Hediye alıyorsan", l: ["Kişinin boyunu bilmiyorsan büyük top yerine mini top seç.", "Yeni başlayan için hafif dirençli bant al.", "Mat rengini sade tut, taşıma askısı olmasına dikkat et.", "Değişim süresini ve fişini saklamayı unutma."] },
  ],
};
