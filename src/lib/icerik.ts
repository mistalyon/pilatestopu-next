// Ürün sayfalarının uzun içeriği. Kural: marka, mağaza ve pazaryeri adı YAZILMAZ (scripts/marka-denetimi.mjs derlemede denetler).
export type Bolum = { b: string; m?: string[]; l?: string[]; adim?: string[]; t?: { k: string[]; s: string[][] } };

export const ICERIK: Record<string, Bolum[]> = {
  "55-cm": [
    { b: "55 cm top gerçekten sana uygun mu?", m: [
      "Boy tablosu iyi bir başlangıçtır ama tek ölçüt değildir. Aynı boydaki iki kişinin bacak uzunluğu 5-6 cm farklı olabilir. Bu yüzden topu aldıktan sonra mutlaka oturma testini yap: ayakların kalça genişliğinde, tabanların tamamı yerde, dizlerin yaklaşık 90 derece olmalı.",
      "Dizlerin kalçandan yüksekte kalıyorsa top küçük veya az şişmiş demektir. Topukların kalkıyorsa top büyük ya da fazla şişmiştir. İlk durumda hava ekle, ikinci durumda biraz indir ve testi tekrarla.",
    ] },
    { b: "55 cm topla neler yapılır?", m: ["Bu ölçü, kısa ve orta boylu kişilerin yerde yaptığı hareketlerde topu bacaklarla rahat kavramasını sağlar."], t: { k: ["Çalışma", "Nasıl kullanılır", "Neyi zorlar"], s: [
      ["Köprü", "Sırtüstü yat, topuklarını topun üstüne koy, kalçanı kaldır", "Kalça, arka bacak"],
      ["Top taşıma", "Sırtüstü, topu ellerinden ayaklarına aktar", "Karın"],
      ["Duvar çömelmesi", "Topu bel ile duvar arasına koy, çömel", "Ön bacak, kalça"],
      ["Yan esneme", "Topun yanına diz çök, gövdeni topun üzerine uzat", "Bel yanları"],
      ["Oturarak denge", "Topta otur, tek ayağını birkaç santim kaldır", "Karın, bel çevresi"],
    ] } },
    { b: "Sınır boylarda karar verme", m: ["Boyun 160 ile 170 cm arasındaysa iki ölçü de işe yarar. Kararı kullanım amacına göre ver."], l: [
      "Yerde bacak arasında tutulan hareketleri çok yapacaksan 55 cm daha rahat kavranır.",
      "Üzerinde uzun süre oturacaksan 65 cm'yi biraz az şişirerek kullan.",
      "Evde senden uzun biri de kullanacaksa 65 cm al.",
      "Hamileysen ve sınırdaysan büyük olanı seç; kalçanın dizden biraz yüksekte olması daha rahattır.",
    ] },
    { b: "Eve geldiğinde ilk gün", adim: [
      "Topu oda sıcaklığında bir iki saat beklet. Soğuk malzeme esnemez.",
      "Yaklaşık yüzde 80 oranında şişir ve tıpayı tak.",
      "24 saat sonra tıpayı çıkarıp 55 cm yüksekliğe kadar tamamla.",
      "Duvara 55 cm'ye bant yapıştır, topu yanına koyup ölçüyü kontrol et.",
      "İlk oturuşu duvarın yanında ve kaymayan bir zeminde yap.",
    ] },
    { b: "Sık yapılan hatalar", l: [
      "Topu gözle bakarak şişirmek. 5 cm fark, oturuş açısını tamamen değiştirir.",
      "Çorapla kullanmak. Ayak kaydığında topla birlikte öne düşersin.",
      "Sıcak radyatörün veya doğrudan güneşin yanında bırakmak. Isı malzemeyi zayıflatır.",
      "Yerdeki küçük taş ve toka gibi sivri şeyleri kontrol etmemek.",
    ] },
  ],
  "65-cm": [
    { b: "65 cm neden en çok sorulan ölçü?", m: [
      "Türkiye'de yetişkinlerin önemli bir kısmı 166-179 cm aralığına yakındır. Bu yüzden 65 cm, hem model hem renk seçeneğinin en bol olduğu ölçüdür. Aynı evde iki kişi kullanacaksa da en az hata payı bu ölçüdedir.",
      "Ancak \"herkese uyar\" doğru değildir. 160 cm'nin altındaysan ayakların havada kalır, 180 cm'nin üstündeysen dizlerin fazla bükülür. Kararsızsan önce yukarıdaki hesaplayıcıyı, sonra oturma testini kullan.",
    ] },
    { b: "Fiyatı ne belirliyor?", m: ["Aynı çaptaki toplar arasında iki katı aşan fiyat farkı görmek normaldir. Farkın kaynağı genelde şu dört kalemdir."], t: { k: ["Özellik", "Ucuz üründe", "Daha pahalı üründe"], s: [
      ["Malzeme kalınlığı", "İnce, elle bastırınca kolay çöker", "Daha kalın, şeklini korur"],
      ["Delinme davranışı", "Bilgi yok veya belirsiz", "Anti-burst ibaresi ve test bilgisi"],
      ["Taşıma kapasitesi", "Yazmıyor", "Durağan ve hareketli değer ayrı yazıyor"],
      ["Kutu içeriği", "Yalnız top", "Pompa, yedek tıpa, tıpa sökücü"],
    ] } },
    { b: "65 cm topla haftalık örnek kullanım", m: ["Yeni başlayanlar için kısa ve düzenli kullanım, uzun ve seyrek kullanımdan iyidir. Ağrın veya tanı konmuş bir rahatsızlığın varsa programı fizyoterapistine göster."], t: { k: ["Gün", "Süre", "İçerik"], s: [
      ["Pazartesi", "15 dk", "Oturma dengesi, duvar çömelmesi, yan esneme"],
      ["Çarşamba", "20 dk", "Köprü, top taşıma, sırt açma"],
      ["Cuma", "20 dk", "Topta plank hazırlığı, bacak çekme, esneme"],
      ["Pazar", "10 dk", "Yalnız esneme ve nefes"],
    ] } },
    { b: "Masa başında oturma topu olarak kullanmak", m: [
      "65 cm top, ortalama masa yüksekliğinde birçok kişiye uygun oturuş verir. Yine de bütün gün topta oturmayı önermiyoruz: sırt desteği yoktur ve yorulunca kambur durmaya başlarsın.",
      "20 dakikayla başla, sonra sandalyene dön. Topun altına kaymaz bir halka koymak masadan kalkarken yuvarlanmasını önler.",
    ] },
    { b: "Almadan önce son kontrol listesi", l: [
      "Kutuda çap, taşıma kapasitesi ve üretim bilgisi yazıyor mu?",
      "Hareketli kullanım için verilen kapasite kilondan yüksek mi?",
      "Pompa ve en az bir yedek tıpa var mı?",
      "Yüzey kaygan mı, hafif pürüzlü mü? Pürüzlü yüzey daha iyi tutunur.",
      "İade koşulu açılmış ürünü kapsıyor mu?",
    ] },
    { b: "Ne kadar dayanır, ne zaman değişir?", m: [
      "Doğru saklanan bir top ev kullanımında yıllarca iş görür. Yüzeyde çatlak, beyazlayan çizgi, şişkin bölge veya birkaç günde bir inen hava görürsen kullanmayı bırak. Delinmiş topu yamayıp üzerine oturma; yama basınç altında açılabilir.",
    ] },
  ],
  "75-cm": [
    { b: "Büyük top almanın doğru nedeni", m: [
      "75 cm topu yalnız boyun gerektiriyorsa al. \"Büyük olsun, daha rahat olur\" düşüncesi en sık görülen hatadır. Boyuna göre büyük topta kalça yukarıda kalır, ayaklar yere tam basmaz ve karın hareketlerinde bel fazla yük alır.",
      "Boyun 180 cm'nin üzerindeyse ise tam tersi geçerli: 65 cm top seni çömelmiş gibi oturtur, dizlerin kalçandan yüksekte kalır ve belin yuvarlanır.",
    ] },
    { b: "Uzun boylular için kullanım farkı", l: [
      "Köprü hareketinde topu dizlerine daha yakın başlat, sonra topuklarına doğru uzaklaştır.",
      "Sırt açmada topu bel boşluğuna değil kürek kemiklerinin altına yerleştir.",
      "Plank yaparken ayaklarını topa koyacaksan topun yüksekliği omuzlarına binen yükü artırır; önce dizlerinle dene.",
      "180 cm'nin üzerindeki boylarda standart mat kısa kalır, uzun mat kullan.",
    ] },
    { b: "Yer ve saklama planı", m: ["75 cm top şişikken küçük bir sehpa kadar yer kaplar. Almadan önce nerede duracağını düşün."], t: { k: ["Çözüm", "Avantajı", "Dikkat"], s: [
      ["Duvar askısı", "Yerden kazandırır", "Dübel ve taşıyıcı sağlam olmalı"],
      ["File ile asma", "Ucuz ve hafif", "Isı kaynağından uzak as"],
      ["Köşe halkası", "Yuvarlanmaz, koltuk gibi kullanılır", "Zeminde yer kaplar"],
      ["Havasını indirme", "Dolaba sığar", "Sık şişirme tıpayı yıpratır"],
    ] } },
    { b: "Taşıma kapasitesini doğru oku", m: [
      "Kutuda tek bir yüksek sayı görürsen bunun genellikle durağan yük olduğunu bil. Topun üzerinde hareket ettiğinde anlık yük vücut ağırlığının üzerine çıkar. Bu yüzden hareketli kullanım için ayrı bir değer yazan ürünü tercih et ve kilondan belirgin şekilde yüksek olmasına bak.",
    ] },
    { b: "Oturma, egzersiz ve doğum hazırlığı", m: [
      "180 cm üzeri hamileler için de 75 cm uygun ölçüdür. Egzersiz amaçlı kullanımda ise önce oturma dengesini kur, sonra yer hareketlerine geç. İlk hafta yanında tutunabileceğin sabit bir şey olsun.",
    ] },
  ],
  "85-cm": [
    { b: "Kimler 85 cm almalı?", m: [
      "191 cm ve üzerindeki kişiler, bacak boyu belirgin şekilde uzun olan 187-190 cm arasındaki kişiler ve yüksek masada oturma topu kullanmak isteyenler için düşünülür. Bu grubun dışındaysan 75 cm daha kontrollü olur.",
    ] },
    { b: "Neden bulmak daha zor?", m: [
      "Talep az olduğu için birçok satıcı bu ölçüyü sürekli bulundurmaz. Bu da iki riski getirir: ürün bilgisi eksik ilanlar ve gerçekte daha küçük çıkan toplar. Teslim aldığında önerilen ölçüye kadar şişirip duvara koyduğun işaretle çapı kontrol et.",
    ] },
    { b: "Satın almadan önce", adim: [
      "75 cm topta oturma testini bir mağazada veya stüdyoda dene.",
      "Dizlerin kalçandan yüksekte kalıyorsa 85 cm'yi seç.",
      "Taşıma kapasitesini ve hareketli kullanım değerini satıcıya yazılı sor.",
      "Pompanın bu hacme uygun olduğundan emin ol; küçük el pompasıyla şişirmek çok uzun sürer.",
      "Kapından ve odandan geçeceğini hesaba kat, evde şişirmeyi planla.",
    ] },
    { b: "85 cm ile güvenli kullanım", l: [
      "Yükseklik arttıkça düşme mesafesi de artar. İlk günler etrafına minder koy.",
      "Topun üzerinde ayakta durma. Bu hiçbir ölçüde güvenli değildir.",
      "Ayaklarını kalçadan geniş aç, denge tabanın büyüsün.",
      "Çocukların bu ölçüyle yalnız oynamasına izin verme.",
    ] },
  ],
  kucuk: [
    { b: "Küçük top ne işe yarar, ne işe yaramaz?", m: [
      "Mini top bir oturma aracı değildir. İki işi vardır: sıkıştırıldığında direnç vermek ve altına konduğunda destek ya da dengesizlik yaratmak. Bu yüzden boyuna göre değil, yapacağın harekete göre seçilir.",
      "Üzerine oturmak, ayakta durmak veya bütün ağırlığını vermek için kullanma. Büyük topun yerini tutmaz.",
    ] },
    { b: "20 cm ile 25 cm arasındaki fark", t: { k: ["Kullanım", "20 cm", "25 cm"], s: [
      ["Dizler arasında sıkma", "Çok uygun", "Uygun"],
      ["Bel boşluğunda destek", "Uygun", "Bazı kişilere yüksek gelir"],
      ["Sırt altında mekik", "Az destek", "Çok uygun"],
      ["Topuk altında köprü", "Zor, kayabilir", "Daha dengeli"],
      ["Çantada taşıma", "Kolay", "Kolay"],
    ] } },
    { b: "Evde denenecek 6 hareket", adim: [
      "Sırtüstü yat, topu dizlerinin arasına al, nefes verirken 5 saniye sık.",
      "Topu dizlerinin arasında tutarak kalçanı kaldır ve yavaş indir.",
      "Oturur halde topu bel boşluğuna koy, gövdeni hafifçe geriye al ve dön.",
      "Topu kürek kemiklerinin altına yerleştir, başını ellerinle destekleyip küçük mekikler yap.",
      "Yan yat, topu ayak bilekleri arasında tut, bacaklarını birkaç santim kaldır.",
      "Ayakta, topu bel ile duvar arasına koyup küçük çömelmeler yap.",
    ] },
    { b: "Doğru şişirme", m: [
      "Mini topun en sık yapılan hatası taş gibi şişirmektir. Yumuşak top vücuda oturur ve daha iyi çalıştırır. Bastırdığında üçte bir kadar çökmesi yeterlidir. Pipetle şişiriyorsan parmağınla deliği kapatıp tıpayı hızlıca tak.",
      "Hareketi zorlaştırmak için havasını artırmak yerine tekrar sayısını veya bekleme süresini artır.",
    ] },
    { b: "Kimler dikkat etmeli?", l: [
      "Bel fıtığı veya akut bel ağrısı olanlar, bel altına koymadan önce fizyoterapistine danışmalı.",
      "Hamileler sırtüstü uzun süre yatmamalı ve hareketleri doktoruyla konuşmalı.",
      "Boyun ağrısı olanlar mekikte başını mutlaka ellerle desteklemeli.",
      "Küçük çocukların tıpayla oynamasına izin verme, yutma tehlikesi vardır.",
    ] },
    { b: "Set içinde mi, tek mi almalı?", m: [
      "Mini top çoğu zaman bant ve büyük topla set halinde satılır. Setin fiyatı tek tek toplamdan düşükse ve büyük topun ölçüsü boyuna uyuyorsa set mantıklıdır. Yalnız iç bacak ve karın çalışacaksan mini top tek başına yeterlidir.",
    ] },
  ],
  fistik: [
    { b: "Yuvarlak toptan farkı", t: { k: ["Ölçüt", "Fıstık top", "Yuvarlak top"], s: [
      ["Yuvarlanma yönü", "Yalnız ileri-geri", "Her yöne"],
      ["Denge zorluğu", "Düşük-orta", "Orta-yüksek"],
      ["Karın kaslarına etkisi", "Daha az", "Daha fazla"],
      ["Üzerine yatma", "Uzun ve rahat", "Kısa, kontrol ister"],
      ["Saklama", "Uzun yer kaplar", "Köşeye sığar"],
    ] } },
    { b: "En iyi kullanıldığı yerler", l: [
      "Yuvarlak topta düşmekten çekinen yeni başlayanlar",
      "Üzerine boylu boyunca uzanılan sırt ve karın esnetmeleri",
      "Fizyoterapist eşliğinde çocuklarla yapılan denge çalışmaları",
      "İki kişinin karşılıklı oturduğu eşli hareketler",
      "Hamilelikte oturarak öne arkaya sallanma (doktor onayıyla)",
    ] },
    { b: "Ölçü seçimi", m: [
      "45 × 90 cm yetişkinler için en yaygın ölçüdür. İlk sayı topun yüksekliğidir ve oturuşu belirler. 45 cm yükseklik, yuvarlak 45 cm top gibi davranır; bu yüzden uzun boylular için oturma amaçlı alçak kalır.",
      "Uzanma ve esneme için alıyorsan uzunluk daha önemlidir: gövden boydan boya desteklenmelidir.",
    ] },
    { b: "İlk kullanım", adim: [
      "Topu mat üzerine, uzun kenarı gövdene paralel olacak şekilde koy.",
      "Ortadaki dar bölüme otur, iki ayağını yere bas.",
      "Elleri iki yandaki yuvarlak kısımlara koyup öne arkaya küçük salınımlar yap.",
      "Rahatladığında yüzüstü uzanıp ellerin ve ayaklarınla destek al.",
      "Yan yatış ve plank gibi hareketlere en son geç.",
    ] },
    { b: "Alırken dikkat", m: [
      "Fıstık topun dar orta kısmı en çok gerilen bölgedir. Dikiş izi, renk farkı veya incelme varsa kullanma. Pompa ile gelen ürünlerde pompanın hacmine de bak; bu topu şişirmek yuvarlak toptan uzun sürer.",
    ] },
  ],
  dikenli: [
    { b: "Çıkıntılar ne sağlar?", m: [
      "Yüzeydeki yumuşak çıkıntılar iki fark yaratır. Birincisi topun mat ve kıyafet üzerinde kaymasını azaltır. İkincisi ciltte masaj hissi verir; çocuklarla ve duyu çalışmasında bu his özellikle tercih edilir.",
      "Kas yapısını değiştirdiği veya yağ yaktığı yönündeki iddialara dayanarak alma. Egzersizi yapan yine sensin.",
    ] },
    { b: "Büyük dikenli top ve masaj topu", t: { k: ["", "Büyük dikenli top", "Dikenli masaj topu"], s: [
      ["Çap", "55-85 cm", "7-10 cm"],
      ["Kullanım", "Oturma, yer hareketleri", "Ayak tabanı, sırt, avuç"],
      ["Seçim", "Boya göre", "Sertliğe göre"],
      ["Şişirme", "Pompa gerekir", "Çoğu şişirilmez"],
    ] } },
    { b: "Kimler için uygun?", l: [
      "Düz topta kayan ve tutunma isteyenler",
      "Topla oturarak hafif masaj hissi arayanlar",
      "Fizyoterapistinin önerdiği duyu çalışmasını yapan çocuklar",
      "Topu çoğunlukla kıyafetle, kısa süreli kullananlar",
    ] },
    { b: "Kimler düz top almalı?", m: [
      "Hassas ciltliysen, topla uzun süre oturacaksan veya sırtüstü uzun esnemeler yapacaksan düz yüzey daha rahattır. Açık yara, varis veya dolaşım bozukluğunda dikenli yüzeyi kullanmadan önce doktoruna sor.",
    ] },
    { b: "Temizlik ve bakım", adim: [
      "Her kullanımdan sonra nemli bezle çıkıntı aralarını sil.",
      "Haftada bir ılık su ve az miktarda sıvı sabunla yıka.",
      "Alkol, çamaşır suyu ve tiner kullanma, malzemeyi kurutur.",
      "Tamamen kurumadan dolaba koyma.",
    ] },
  ],
  bosu: [
    { b: "Kubbe yukarı, platform yukarı", m: [
      "Bosu topu iki farklı alet gibidir. Kubbe yukarı bakarken taban sabittir ve ayağının altı yumuşar; yeni başlayanların yeri burasıdır. Ters çevirip düz platformu yukarı aldığında bütün alet sallanır; şınav ve plank gibi hareketler ciddi şekilde zorlaşır.",
      "Bazı üreticiler ters konumda ayakta durulmasını istemez. Kullanım kılavuzunda bunu kontrol et.",
    ] },
    { b: "Çapa göre seçim", t: { k: ["Çap", "Kime uygun", "Sınırı"], s: [
      ["45-48 cm", "Küçük ev, tek ayak çalışması", "İki ayakla dar kalır"],
      ["58-60 cm", "Çoğu yetişkin", "Orta boy yer ister"],
      ["62-65 cm", "Uzun boylular, stüdyolar", "Daha ağır, taşıması zor"],
    ] } },
    { b: "Başlangıç programı", adim: [
      "Kubbenin ortasına otur, ayakların yerde dengeni bul.",
      "Bir elinle duvara dokunarak kubbeye iki ayakla çık.",
      "10 saniye sabit dur, sonra küçük çömelmeler ekle.",
      "Yerden kubbeye tek ayak basarak hamle yap.",
      "Ellerini kubbeye koyup dizlerin yerde plank dene.",
      "Son aşamada tek ayak duruşa geç.",
    ] },
    { b: "Kalite işaretleri", l: [
      "Taban kaymaz ayaklı ve bükülmüyor.",
      "Kubbe ile tabanın birleştiği kenarda açıklık yok.",
      "Taşıma kapasitesi yazıyor.",
      "Lastik varsa bağlantı noktası metal ya da kalın plastik.",
      "Pompa ve yedek tıpa kutudan çıkıyor.",
    ] },
    { b: "Pilates topu mu, bosu mu?", m: [
      "Yer hareketleri, esneme ve oturma için yuvarlak top; ayakta denge, bacak ve bilek güçlendirme için bosu seçilir. İkisinden birini alacaksan ve ağırlıklı mat üzerinde çalışıyorsan yuvarlak top daha çok hareketi karşılar.",
      "Ayak bileği burkulmasından yeni çıktıysan denge çalışmasına ne zaman başlayacağını fizyoterapistin belirlesin.",
    ] },
    { b: "Bakım", m: ["Kubbeyi önerilen yükseklikten fazla şişirme; sertleşen kubbe kaydırır. Ayakkabıyla kullanacaksan tabanını temizle, taş kubbeyi çizer. Uzun süre kullanmayacaksan havasının bir kısmını indir."] },
  ],
  hamile: [
    { b: "Topun hamilelikteki yeri", m: [
      "Büyüyen karınla birlikte sert sandalyede oturmak zorlaşabilir. Uygun ölçüde topta oturmak kalçayı dizin biraz üstünde tutar ve küçük hareketlere izin verir. Birçok kişi bunu bel ve kasık çevresinde rahatlatıcı bulur.",
      "Top bir tedavi aracı değildir. Bebeği döndürdüğü veya doğumu başlattığı yönündeki kesin iddialara güvenme. Kullanıp kullanamayacağını gebeliğini takip eden doktor veya ebe bilir.",
    ] },
    { b: "Boya göre ölçü", t: { k: ["Boyun", "Top", "Not"], s: [
      ["165 cm ve altı", "55 cm", "Sınırdaysan 65 cm'yi az şişir"],
      ["166-179 cm", "65 cm", "En çok kullanılan ölçü"],
      ["180-190 cm", "75 cm", "Uzun bacakta önerilir"],
    ] } },
    { b: "Güvenli oturuş, adım adım", adim: [
      "Topu kaymayan matın üzerine ve sabit bir koltuğun ya da duvarın yanına koy.",
      "Yanında biri varken bir elinle topu sabitle, yavaşça otur.",
      "Ayaklarını kalçadan geniş aç, tabanlarının tamamı yerde olsun.",
      "Önce yalnız otur ve nefes al. Rahatsan küçük kalça daireleri ekle.",
      "Kalkarken acele etme, ellerinle destek al.",
    ] },
    { b: "Ne zaman kullanma, ne zaman ara?", m: ["Aşağıdakilerden biri olursa topu bırak ve sağlık ekibine ulaş."], l: [
      "Kanama veya sıvı gelmesi",
      "Düzenli ve sıklaşan kasılmalar",
      "Baş dönmesi, göğüs ağrısı, nefes darlığı",
      "Bebek hareketlerinde belirgin azalma",
      "Baldırda ağrı veya şişlik",
      "Doktorunun sana hareketi kısıtladığı her durum",
    ] },
    { b: "Doğumda ve doğumdan sonra", m: [
      "Bazı hastaneler doğumhanede top bulundurur, bazıları izin vermez. Doğum planını konuşurken bunu da sor. Kendi topunu götüreceksen temiz ve şişirilmiş olmalı.",
      "Doğumdan sonra topa dönme zamanı doğum şekline göre değişir. Özellikle sezaryen sonrası karın ve oturma hareketlerine kontrol muayenesinden önce başlama.",
    ] },
    { b: "Alırken neye bakmalı?", l: [
      "Anti-burst ibaresi ve yazılı taşıma kapasitesi",
      "Kilo artışını da karşılayan bir kapasite payı",
      "Kaymayı azaltan mat yüzey",
      "Keskin kokusu olmayan malzeme; kokuyorsa kullanmadan önce havalandır",
      "Yedek tıpa ve rahat kullanılan bir pompa",
    ] },
  ],
  "pompa-ve-tipa": [
    { b: "Hangi pompa ne işe yarar?", t: { k: ["Pompa", "Artısı", "Eksisi"], s: [
      ["Çift yönlü el pompası", "İterken de çekerken de hava basar, hızlı", "Yer kaplar"],
      ["Küçük el pompası", "Ucuz, kutudan çıkar", "75 cm topta yorar"],
      ["Ayak pompası", "Kolu yormaz", "Bağlantı ucu uymayabilir"],
      ["Elektrikli pompa", "En hızlısı", "Fazla şişirme riski, uç gerekir"],
      ["Bisiklet pompası", "Evde olabilir", "Adaptör olmadan çalışmaz"],
    ] } },
    { b: "Tıpanın ölçüsünü bulmak", adim: [
      "Topun havasını tamamen indir.",
      "Deliğin iç çapını cetvel veya kumpasla ölç.",
      "Eski tıpa duruyorsa en geniş ve en dar yerini ölç.",
      "Ürün açıklamasında bu iki değeri ara.",
      "Bulamıyorsan farklı çaplarda çoklu paket al.",
    ] },
    { b: "Tıpa nasıl çıkarılır?", m: [
      "Tıpa kenarını tırnakla zorlamak yerine kutudan çıkan plastik çatalı kullan. Yoksa kaşık sapı gibi kör uçlu bir şeyle kenarından yavaşça kaldır. Bıçak ve tornavida deliğin kenarını keser; o noktadan sonra hiçbir tıpa hava tutmaz.",
    ] },
    { b: "Top sürekli iniyorsa", l: [
      "Yeni topta ilk günlerde bir miktar inme normaldir, malzeme esner. Tamamla.",
      "Tıpanın çevresine sabunlu su sür. Kabarcık varsa kaçak oradadır.",
      "Tıpa temiz ve kuru mu? Araya giren saç bile hava kaçırır.",
      "Yüzeyi suya tutarak küçük delik ara.",
      "Delik varsa topu oturma ve yatma için bir daha kullanma.",
    ] },
    { b: "Doğru şişirme ölçüsü", m: [
      "Hedef sertlik değil çaptır. Duvara topun çapı kadar yükseklikte bir bant yapıştır, topu yanına koy ve üst noktası banda gelene kadar şişir. Üzerine oturduğunda birkaç santim çökmesi normaldir.",
      "Fazla şişmiş top hem kaydırır hem de malzemeyi zorlar. Az şişmiş top dengeyi kolaylaştırır; yeni başlayanlar için bu bir avantajdır.",
    ] },
  ],
  "reformer-pilates-aleti": [
    { b: "Reformer nasıl çalışır?", m: [
      "Reformer; raylar üzerinde kayan bir yatak, bu yatağa direnç veren yaylar, ayakla itilen bir bar ve elle ya da ayakla tutulan halatlardan oluşur. Yayları değiştirerek aynı hareketi kolaylaştırır veya zorlaştırırsın.",
      "Şaşırtıcı bir nokta: bazı hareketlerde az yay daha zordur. Yay azaldıkça yatak daha serbest kalır ve kontrol tamamen sana geçer. Bu yüzden ilk derslerin eğitmenle olması önemlidir.",
    ] },
    { b: "Parçaları ve kontrol noktaları", t: { k: ["Parça", "Görevi", "Alırken bak"], s: [
      ["Yaylar", "Direnç verir", "Sayısı, değişim fiyatı, bağlantı kancası"],
      ["Taşıyıcı yatak", "Üzerinde yatılır, kayar", "Sessiz ve düz kayması"],
      ["Ayak barı", "İtiş noktası", "Kaç kademeli, kilidi sağlam mı"],
      ["Omuz destekleri", "Kaymayı önler", "Ayarlanabilir ve çıkarılabilir olması"],
      ["Halat ve makara", "Kol ve bacak çalışması", "Boy ayarı, yedek bulunması"],
      ["Raylar", "Yatağı taşır", "Ezik ve boşluk olmaması"],
      ["Kutu ve atlama tahtası", "Hareket çeşidini artırır", "Fiyata dahil mi"],
    ] } },
    { b: "Ev tipi ve stüdyo tipi", t: { k: ["Ölçüt", "Ev tipi", "Stüdyo tipi"], s: [
      ["Kullanım", "Haftada birkaç saat", "Günde birkaç ders"],
      ["Gövde", "Hafif, bazıları katlanır", "Ağır, sabit"],
      ["Ayar", "Temel kademeler", "Çok kademeli bar ve yay"],
      ["Yedek parça", "Sınırlı olabilir", "Sürekli bulunmalı"],
      ["Garanti", "Çoğu zaman ev kullanımıyla sınırlı", "Ticari kullanımı kapsamalı"],
    ] } },
    { b: "Ahşap mı, alüminyum mu?", m: [
      "Ahşap gövde sıcak görünür ve titreşimi iyi sönümler; nemli ortamda bakım ister. Alüminyum gövde hafiftir ve nemden etkilenmez; ucuz modellerde ses yapabilir. Belirleyici olan malzemenin adı değil, birleşim yerlerinin sağlamlığı ve rayın düzlüğüdür.",
      "Bodrum kat veya deniz kenarındaki stüdyolarda metal parçaların paslanmaya karşı korumasını özellikle sor.",
    ] },
    { b: "Eve sığar mı? Ölç", adim: [
      "Aletin tam açık uzunluğunu öğren ve zemine bantla işaretle.",
      "Her iki yanda en az 50 cm iniş biniş boşluğu bırak.",
      "Ayak ucunda ve baş tarafında kol açıklığı için yer ayır.",
      "Kapı, merdiven ve asansör ölçülerini satıcıya gönder.",
      "Alt kat için titreşimi azaltan kalın kauçuk zemin düşün.",
    ] },
    { b: "Gerçek maliyet yalnız etiket fiyatı değil", l: [
      "Nakliye ve kata çıkarma",
      "Kurulum ve ilk ayar",
      "Zemin kaplaması",
      "Yay, halat ve tekerlek değişimi",
      "Kutu, atlama tahtası, yedek kayış gibi aksesuarlar",
      "Birkaç özel ders; aleti doğru kullanmayı öğrenmenin bedeli",
    ] },
    { b: "Satıcıya sorulacak 10 soru", adim: [
      "Garanti süresi ne kadar ve ticari kullanımı kapsıyor mu?",
      "Yaylar kaç ayda bir değişmeli, seti ne kadar?",
      "Yedek parça Türkiye'de stokta mı?",
      "En fazla kullanıcı ağırlığı ve boyu nedir?",
      "Teslim süresi ve kurulum kime ait?",
      "Kapalı ve açık ölçüleri nedir?",
      "Aleti görebileceğim bir yer var mı?",
      "İade ve hasarlı teslim durumunda süreç nasıl?",
      "Hangi aksesuarlar fiyata dahil?",
      "Servis için kimi arayacağım?",
    ] },
    { b: "Bakım takvimi", t: { k: ["Sıklık", "Yapılacak"], s: [
      ["Her kullanım", "Yüzeyi sil, yayların takılı olduğunu kontrol et"],
      ["Haftalık", "Rayları kuru bezle temizle, tekerleklere bak"],
      ["Aylık", "Vidaları sık, halat ve kancaları incele"],
      ["Yıllık", "Yayları üreticinin önerdiği süreye göre değiştir"],
    ] } },
    { b: "Kimler önce doktora danışmalı?", m: [
      "Hamileler, yakın zamanda ameliyat geçirenler, bel fıtığı, osteoporoz, kontrolsüz tansiyon veya eklem protezi olanlar reformere başlamadan önce doktoruna, sonra fizyoterapistine danışmalı. Evde tek başına çalışırken ağrı hissedersen hareketi bırak.",
    ] },
  ],
  "ikinci-el-reformer": [
    { b: "İkinci el ne zaman mantıklı?", m: [
      "Reformerin gövdesi uzun ömürlüdür, yıpranan kısımlar yay, halat, tekerlek ve döşemedir. Bu parçalar bulunabiliyorsa birkaç yaşındaki sağlam bir alet iyi bir alım olabilir. Üreticisi belli olmayan, parçası bulunmayan ucuz alet ise kısa sürede hurdaya döner.",
      "Kapanan veya aletlerini yenileyen stüdyolar iyi bir kaynaktır. Bu aletler çok kullanılmıştır ama genellikle bakım geçmişi bilinir.",
    ] },
    { b: "Yerinde kontrol, 12 adım", adim: [
      "Aleti kurulu ve çalışır halde görmeyi iste.",
      "Taşıyıcıyı yaysız olarak baştan sona sür; takılma ve ses dinle.",
      "Yayları tek tek tak, halkalar arası boşluk ve pas ara.",
      "Aynı renkteki iki yayın uzamasını karşılaştır.",
      "Ayak barının her kademesinde kilidi dene.",
      "Omuz desteklerini söküp tak.",
      "Halatlarda tüylenme, makaralarda çatlak ara.",
      "Tekerleklerde düzleşen yer olup olmadığına bak.",
      "Rayın içine elinle dokun, çentik hisset.",
      "Döşemede yırtık ve sünger çökmesini kontrol et.",
      "Ahşapta kabarma, metalde pas ve kaynak çatlağı ara.",
      "Üzerine yatıp hafif bir itiş hareketi yap.",
    ] },
    { b: "Masrafı baştan hesapla", t: { k: ["Kalem", "Ne zaman gerekir", "Pazarlıkta"], s: [
      ["Yay seti", "Yaşı bilinmiyorsa", "Fiyatını düş"],
      ["Halat ve kayış", "Tüylenme varsa", "Küçük gider"],
      ["Tekerlek", "Ses veya titreme varsa", "Parça bulunuyor mu sor"],
      ["Döşeme", "Yırtık varsa", "Ustadan fiyat al"],
      ["Söküm ve nakliye", "Her zaman", "Kimin ödeyeceğini yaz"],
    ] } },
    { b: "Satıcıysan: daha çabuk satmak için", l: [
      "Gün ışığında en az 8 fotoğraf çek: genel görünüm, yaylar, ray, tekerlek, döşeme, etiket.",
      "Taşıyıcının hareketini gösteren 20 saniyelik video ekle.",
      "Alım tarihi, günlük kullanım ve son yay değişimini yaz.",
      "Kusuru gizleme; görünce vazgeçen alıcı zaman kaybettirir.",
      "Kat, asansör ve söküm bilgisini belirt.",
      "Fiyatı ve pazarlık payını net yaz.",
    ] },
    { b: "Güvenli alışveriş", m: [
      "Aleti görmeden kapora gönderme. \"Başka alıcı var, hemen gönder\" baskısı bir uyarı işaretidir. Uzaktaysan canlı görüntülü görüşmede yayları ve taşıyıcıyı çalıştırt, satıcının kimlik ve fatura bilgisini iste.",
      "Teslimde kısa bir satış sözleşmesi yapın: tarafların bilgisi, aletin modeli ve seri numarası, durumu, bedeli ve teslim tarihi yazsın.",
    ] },
    { b: "PilatesTopu'nda nasıl işliyor?", adim: [
      "Formda veya sohbette almak mı satmak mı istediğini seç.",
      "Model, yaş, şehir ve beklediğin fiyatı yaz.",
      "Talebini inceleyip seni arıyoruz.",
      "Uygun bir karşı taraf olduğunda iki tarafın onayıyla iletişim kuruluyor.",
    ] },
    { b: "Taşıma ve yeniden kurulum", m: [
      "Yayları mutlaka sökerek taşı; gergin yay yolda fırlayabilir. Taşıyıcıyı raya bantla sabitle, vidaları poşetleyip numaralandır. Yeni yerde aleti terazisinde kur, bütün vidaları iki kez kontrol et ve ilk denemeyi en hafif yayla yap.",
    ] },
  ],
  "cadillac-pilates-aleti": [
    { b: "Cadillac, tower ve combo farkı", t: { k: ["Alet", "Yapısı", "Kime uygun"], s: [
      ["Cadillac", "Yüksek yatak ve tam boy metal çerçeve", "Birebir ders, klinik"],
      ["Tower", "Duvara veya reformere bağlı tek kule", "Grup dersi, dar alan"],
      ["Combo", "Reformer ile cadillac aynı gövdede", "Tek alanda iki alet isteyen"],
    ] } },
    { b: "Ne çalıştırılır?", m: [
      "Yukarıdan ve yandan gelen yaylar, yatan kişiye hem destek hem direnç verir. Bu sayede hareket açıklığı kısıtlı kişilerle çok hafif çalışılabildiği gibi, asılma gibi ileri düzey hareketler de yapılabilir.",
      "Bu yüzden cadillac daha çok birebir derslerde, eğitmen veya fizyoterapist gözetiminde kullanılır. Evde tek başına kullanım için ilk seçenek değildir.",
    ] },
    { b: "Alan ve tavan hesabı", adim: [
      "Aletin uzunluğuna baş ve ayak tarafında 60'ar cm ekle.",
      "Yanlarda eğitmenin dolaşabilmesi için en az 80 cm bırak.",
      "Kule yüksekliğine asılma ve kol açıklığı için pay ekle.",
      "Lamba, klima ve kirişlerin yerini kontrol et.",
      "Duvara bağlanan tower için duvarın taşıyıcı olup olmadığını öğren.",
    ] },
    { b: "Güvenlik kontrolleri", l: [
      "Açılır bar (push through) emniyet kayışı olmadan kullanılmamalı.",
      "Yay kancalarının ağzı tam kapanmalı.",
      "Çerçeve bağlantılarında oynama olmamalı.",
      "Asılma kayışları üreticinin verdiği ağırlık sınırını taşımalı.",
      "Yaylar düzenli aralıkla değişmeli, kayıt tutulmalı.",
    ] },
    { b: "Combo almadan önce düşün", m: [
      "Combo yer kazandırır ama aynı anda iki öğrenciye hizmet vermez. Ayrıca reformerden cadillaca geçiş birkaç dakika sürer; arka arkaya derslerde bu süre programa eklenir. Günlük ders sayın yüksekse iki ayrı alet daha verimli olabilir.",
      "Yalnız kule eklemeye uygun bir reformerin varsa, yeni combo yerine kule fiyatı da sor.",
    ] },
    { b: "Teklif isterken yaz", l: ["Oda ölçüsü ve tavan yüksekliği", "Birebir mi, grup mu çalışacağın", "Günlük ders sayısı", "Şehir ve kat bilgisi", "Kurulum ve eğitim ihtiyacı", "Ödeme şekli ve teslim tarihi"] },
  ],
  "pilates-sandalyesi": [
    { b: "Küçük ama zor bir alet", m: [
      "Pilates sandalyesi; oturma yüzeyi, yaylı pedal ve bazı modellerde tutamaçlardan oluşur. Küçük olması kolay olduğu anlamına gelmez. Destek yüzeyi dar olduğundan denge ve gövde kontrolü ister.",
      "Reformerde yatarak yapılan birçok itiş, sandalyede oturarak veya ayakta yapılır. Bu, günlük hayattaki merdiven çıkma ve kalkma hareketlerine daha yakındır.",
    ] },
    { b: "Reformerle karşılaştırma", t: { k: ["Ölçüt", "Sandalye", "Reformer"], s: [
      ["Yer", "Yaklaşık 70 × 80 cm", "Yaklaşık 250 × 70 cm"],
      ["Yeni başlayana uygunluk", "Düşük", "Yüksek (eğitmenle)"],
      ["Hareket çeşidi", "Orta", "Çok"],
      ["Taşıma", "Tek kişi kaydırabilir", "En az iki kişi"],
      ["Güç ve denge", "Yüksek", "Orta"],
    ] } },
    { b: "Seçerken bak", l: [
      "Pedalın tek mi bölünmüş mü olduğu",
      "Yay kademesi sayısı",
      "Tabanın kaymaz ve geniş olması",
      "Tutamaçların sağlam kilitlenmesi",
      "Kullanıcı ağırlık sınırı",
      "Yedek yayın bulunabilmesi",
    ] },
    { b: "İlk hareketler", adim: [
      "Otur, iki ayağını pedala koy ve yavaşça bastırıp kontrollü bırak.",
      "Tek ayakla dene, kalçanın kaymasına izin verme.",
      "Ayakta, ellerin tutamaçta, tek ayakla pedala bas.",
      "Yüzüstü, ellerin pedalda, sırtını uzat.",
      "Yukarı çıkma hareketine en son, eğitmenle geç.",
    ] },
    { b: "Kimler için uygun değil?", m: [
      "Diz kapağı ağrısı, ileri denge sorunu veya yeni geçirilmiş ameliyatı olanlar uzman onayı olmadan başlamamalı. Hiç pilates yapmamış biri için de ilk alet olarak önermiyoruz.",
    ] },
  ],
  "pilates-mati": [
    { b: "Kalınlığı amacına göre seç", t: { k: ["Kalınlık", "En uygun kullanım", "Zayıf yanı"], s: [
      ["4-6 mm", "Yoga, ayakta denge", "Omurga yere değer"],
      ["8 mm", "Karma çalışma", "Sert zeminde ince kalabilir"],
      ["10 mm", "Pilates, genel ev kullanımı", "Yoga dengesinde hafif yumuşak"],
      ["15 mm", "Hassas bel, diz ve kalça", "Ayakta dengeyi bozar"],
      ["20 mm ve üzeri", "Rehabilitasyon, yerde uzun yatış", "Ağır, taşıması zor"],
    ] } },
    { b: "Malzemeleri tanı", t: { k: ["Malzeme", "Hissi", "Bilmen gereken"], s: [
      ["NBR köpük", "Yumuşak, hafif", "Zamanla iz yapar, ayakta kaydırabilir"],
      ["TPE", "Orta, tutunan", "Güneşte bırakma"],
      ["PVC", "Yoğun, dayanıklı", "Ağır, ilk günler kokabilir"],
      ["Doğal kauçuk", "Çok tutunan", "Lateks alerjisinde uygun değil"],
      ["Mantar yüzey", "Terledikçe tutunur", "Kırılmaması için sıkı sarma"],
    ] } },
    { b: "Boy ve en", m: [
      "Standart mat yaklaşık 180 × 60 cm'dir. Uzandığında başın ve topukların matın içinde kalmalı. 180 cm'nin üzerindeysen 185-200 cm'lik modellere bak. Geniş omuzluysan veya yan yatış hareketleri yapıyorsan 80 cm en rahat ettirir.",
    ] },
    { b: "Mağazada veya evde 1 dakikalık test", adim: [
      "Matı düz zemine ser, kenarları kıvrılıyor mu bak.",
      "Dizlerinin üstüne çök, sertliği hisset.",
      "Ellerini koyup plank dur, kayıyor mu dene.",
      "Sırtüstü yuvarlan, omurların yere değiyor mu kontrol et.",
      "Parmağınla bastır, birkaç saniyede eski haline dönmeli.",
    ] },
    { b: "Temizlik ve ömür", l: [
      "Her kullanımdan sonra nemli bezle sil, asarak kurut.",
      "Çamaşır makinesine atma, köpük ayrılır.",
      "Yağlı losyondan sonra kullanma, yüzey kayganlaşır.",
      "Rulo halinde ve gölgede sakla, üzerine ağır eşya koyma.",
      "Kalıcı çukur, kopma veya kayma başladığında değiştir.",
    ] },
    { b: "Stüdyo için mat alıyorsan", m: [
      "Ev matı günde birkaç derse dayanmaz. Yoğun kullanımda kapalı hücreli, silinebilir ve askı delikli modeller işini kolaylaştırır. Askı sistemiyle birlikte teklif istemek tek tek almaktan uygun olabilir. Adet ve şehir bilgisini talep formuna yazarsan teklif toplamana yardımcı oluruz.",
    ] },
  ],
  "pilates-bandi": [
    { b: "Üç farklı lastik, üç farklı iş", t: { k: ["Tür", "Şekli", "Ne için"], s: [
      ["Uzun düz bant", "150-200 cm, açık uçlu", "Pilates, esneme, kol ve sırt"],
      ["Halka bant", "Kısa ve kapalı", "Kalça ve dış bacak"],
      ["Tutamaçlı tüp", "Boru şeklinde, saplı", "Kuvvet çalışması"],
      ["Güç bandı", "Uzun kapalı halka", "Barfiks desteği"],
    ] }, m: ["Pilates derslerinde kastedilen, neredeyse her zaman uzun düz banttır."] },
    { b: "Direnç nasıl seçilir?", m: [
      "Renk yanıltır, çünkü ortak bir renk standardı yoktur. Bantı iki elinle omuz genişliğinde tut ve kollarını yana aç. 12 tekrarı düzgün formda bitirebiliyor ama son ikisinde zorlanıyorsan doğru dirençtesin.",
      "Kol ve omuz için hafif, sırt için orta, bacak ve kalça için orta-sert bant genelde uygundur. Bu yüzden üçlü set tek banda göre daha uzun süre işine yarar.",
    ] },
    { b: "Tüm vücut için 8 hareket", adim: [
      "Otur, bandı ayak tabanına geçir, dirseklerini geriye çek.",
      "Sırtüstü yat, bandı ayağına tak, bacağını tavana uzat.",
      "Ayakta banda bas, kollarını yana kaldır.",
      "Bandı sırtından geçir, öne doğru it.",
      "Bandı başının üstünde açıp gövdeni yana eğ.",
      "Yan yat, bandı dizlerinin üstüne bağla, üst dizini aç.",
      "Oturarak bandı ayağına geçir, ayak bileğini it ve çek.",
      "Bandı iki elinle tut, göğüs hizasında yana aç.",
    ] },
    { b: "Kopmayı önle", l: [
      "Her kullanımdan önce bandı ışığa tut, delik ve incelme ara.",
      "Uzunluğunun iki katından fazla germe.",
      "Yüzüne doğru gerilen hareketlerde dikkatli ol, gerekirse gözlük tak.",
      "Sivri tırnak, yüzük ve ayakkabı tabanından koru.",
      "Kapıya bağlayacaksan kapının sana doğru açılmadığından emin ol.",
    ] },
    { b: "Bakım", m: [
      "Lateks bantlar kurudukça yapışır. Temiz ve kuru sakla, arada az miktarda pudra sür. Güneşte bırakma. Yüzey yapışkanlaştıysa veya beyazladıysa değiştirme zamanı gelmiştir.",
    ] },
    { b: "Stüdyo ve klinikler için", m: ["Tek tek paket yerine rulo bant alıp istediğin uzunlukta kesmek kişi başı maliyeti düşürür ve hijyen sağlar. Direnç etiketini her parçaya yazmayı unutma."] },
  ],
  "pilates-cemberi": [
    { b: "Çember neyi değiştirir?", m: [
      "Çember, normalde ağırlıksız yapılan hareketlere küçük ama sürekli bir direnç ekler. Sıktığında yalnız elinin veya bacağının değil, gövdenin de sabit kalması gerekir. Etkisi buradan gelir.",
      "Çok sert çember daha iyi değildir. Sıkarken omzun kulağına çıkıyorsa veya nefesini tutuyorsan direnç fazladır.",
    ] },
    { b: "Gövde malzemesi", t: { k: ["Gövde", "Hissi", "Kime"], s: [
      ["Plastik", "Yumuşak, hafif", "Ara sıra kullanan"],
      ["Fiberglas", "Dengeli geri tepme", "Düzenli ev kullanımı"],
      ["Çelik bant", "Sert, uzun ömürlü", "Stüdyo"],
    ] } },
    { b: "7 temel hareket", adim: [
      "Ayakta, çemberi göğüs hizasında iki avucunla sık.",
      "Kollar yukarıda, aynı sıkmayı baş üstünde yap.",
      "Sırtüstü, çemberi dizlerinin arasında tutup köprü kur.",
      "Sırtüstü, bacaklar tavanda, çemberi bileklerin arasında sık.",
      "Yan yat, alt bacağını çemberin içine al, üst bacağını indirip kaldır.",
      "Otur, çemberi tek elinle yanına koyup aşağı bastır.",
      "Çemberi dizlerin dışından tut, dizlerini açarak it.",
    ] },
    { b: "Doğru kullanım kuralları", l: [
      "Sıkarken nefes ver, bırakırken nefes al.",
      "Bırakışı yavaş yap; hızlı bırakılan çember fırlar.",
      "Dirsek ve dizleri kilitleme.",
      "Pedlerin tam ortasından tut.",
      "10-12 tekrar, 2 set başlangıç için yeterlidir.",
    ] },
    { b: "Ne zaman kullanma?", m: ["El bileği, omuz veya kasık bölgesinde ağrın varsa sıkma hareketleri şikâyeti artırabilir. Pubis bölgesinde ağrısı olan hamileler bacak arası sıkma yapmadan önce doktoruna danışmalı."] },
    { b: "Alırken kontrol et", l: ["Pedler yapıştırma mı, vidalı mı? Vidalı olan daha uzun dayanır.", "Bastırınca gövde iki yandan eşit esniyor mu?", "Kaplama soyulmuş mu?", "İç ve dış yüzde ped var mı?", "Çap eline ve omuz genişliğine uygun mu?"] },
  ],
  "foam-roller": [
    { b: "Boya göre kullanım", t: { k: ["Uzunluk", "En iyi olduğu iş", "Sınırı"], s: [
      ["30-33 cm", "Baldır, uyluk, seyahat", "Sırtüstü yatılmaz"],
      ["45 cm", "Bacak ve sırtın bir bölümü", "Omurga boydan sığmaz"],
      ["60 cm", "Sırt ve iki bacak birlikte", "Denge için kısa"],
      ["90 cm", "Pilates, omurga boyunca yatış", "Yer kaplar"],
    ] } },
    { b: "Sertlik nasıl anlaşılır?", m: [
      "Başparmağınla bastır. Kolayca gömülüyorsa yumuşak, zor iz bırakıyorsan serttir. İlk rulo için orta sertlik uygundur: kası gevşetir ama nefesini tutturmaz. Acı 10 üzerinden 5'i geçiyorsa baskıyı azalt.",
    ] },
    { b: "10 dakikalık rutin", adim: [
      "Baldır: ruloyu baldırının altına koy, 45 saniye yavaş ilerle.",
      "Uyluk arkası: ellerinle destek alıp kalçaya doğru sür.",
      "Uyluk önü: yüzüstü dön, dizin üstünden kasığa kadar git.",
      "Kalça: ruloya otur, bir bileğini diğer dizine koy.",
      "Üst sırt: ruloyu kürek kemiklerinin altına al, kollarını çaprazla.",
      "Omurga boyunca: 90 cm ruloya boydan yat, kollarını yana aç, nefes al.",
    ] },
    { b: "Uzak durulacak bölgeler", l: [
      "Bel omurlarının doğrudan üstü",
      "Boyun önü ve boyun omurları",
      "Diz ve dirsek gibi eklem noktaları",
      "Morluk, yara, varis ve yeni ameliyat bölgesi",
    ] },
    { b: "Egzersizden önce mi, sonra mı?", m: [
      "İkisi de olur. Öncesinde kısa ve hızlı geçişler kası hazırlar, sonrasında yavaş ve uzun geçişler gevşetir. Esnemenin veya uykunun yerini tutmaz, onlara eşlik eder.",
      "Pıhtı öyküsü, osteoporoz veya kan sulandırıcı kullanımı varsa başlamadan önce doktoruna sor.",
    ] },
    { b: "Düz mü, tırtıklı mı, titreşimli mi?", m: [
      "Pilates için düz yüzey en kullanışlısıdır. Tırtıklı yüzey belirli noktaya baskı verir ve başlangıçta sert gelebilir. Titreşimli modeller pahalıdır; hissi farklıdır ama temel iş için şart değildir.",
    ] },
  ],
  "pilates-seti": [
    { b: "Hangi seviyeye hangi malzeme?", t: { k: ["Aşama", "Al", "Neden"], s: [
      ["İlk ay", "Mat", "Temel mat hareketleri başka alet istemez"],
      ["2-3. ay", "Üçlü bant", "Direnç ekler, az yer kaplar"],
      ["3. aydan sonra", "Boyuna uygun top", "Denge ve gövde kontrolü"],
      ["İlerledikçe", "Mini top veya çember", "İç bacak ve karın detayı"],
      ["İsteğe bağlı", "Rulo, bosu", "Gevşeme ve ayakta denge"],
    ] } },
    { b: "Hazır set ne zaman kârlı?", l: [
      "Büyük topun çapı boyuna uyuyorsa",
      "Set fiyatı, parçaların tek tek toplamından düşükse",
      "Mat 8 mm'den ince değilse",
      "Bantların sertliği yazıyorsa",
      "Topun taşıma kapasitesi belirtilmişse",
    ] },
    { b: "Bütçeye göre üç liste", t: { k: ["Bütçe", "İçerik", "Kime"], s: [
      ["Düşük", "10 mm mat, orta bant", "Denemek isteyen"],
      ["Orta", "10 mm mat, üçlü bant, büyük top, pompa", "Haftada 2-3 gün çalışan"],
      ["Rahat", "Orta liste, mini top, çember, 90 cm rulo", "Evde düzenli programı olan"],
    ] } },
    { b: "Evde köşe hazırlamak", adim: [
      "2 × 2,5 metre boş alan ayır.",
      "Kaygan halıyı kaldır, matı düz zemine ser.",
      "Boydan ayna varsa yanına kur, duruşunu gör.",
      "Topu ve ruloyu sabit bir köşeye koy.",
      "Suyu ve telefonu alanın dışında tut.",
      "Haftalık günlerini takvime yaz.",
    ] },
    { b: "İlk alışverişte yapılan hatalar", l: [
      "Her şeyi aynı gün almak ve çoğunu kullanmamak",
      "Top ölçüsünü renge göre seçmek",
      "En sert bandı alıp formu bozmak",
      "İnce yoga matıyla omurga hareketleri yapmak",
      "Ders almadan ileri hareketleri videodan denemek",
    ] },
    { b: "Stüdyo, okul ve klinik için toptan liste", m: [
      "Grup dersi için kişi sayısı kadar mat, bant ve mini top; her iki kişiye bir büyük top iyi bir başlangıçtır. Topları tek ölçü alma: ağırlıklı 65 cm, yanında 55 ve 75 cm bulunsun. Yüzde 10 yedek planla.",
      "Adet, şehir ve teslim tarihini talep formuna veya sohbete yaz; toptan teklif toplamana yardımcı olalım.",
    ] },
  ],
  "pilates-corabi": [
    { b: "Neden özel çorap?", m: [
      "Normal çorap reformer platformunda ve matta kayar. Pilates çorabının tabanındaki silikon desen tutunma sağlar. Ortak kullanılan aletlerde hijyen de ikinci nedendir; bu yüzden birçok stüdyo çorapsız derse almaz.",
    ] },
    { b: "Modelleri karşılaştır", t: { k: ["Model", "Artısı", "Eksisi"], s: [
      ["Kapalı", "Sıcak tutar, kolay giyilir", "Parmak hissi az"],
      ["Parmaklı", "Parmaklar ayrı çalışır", "Giymesi uzun sürer"],
      ["Açık parmak", "Yere teması artar", "Soğuk zeminde üşütür"],
      ["Babet kesim", "Yazın rahat", "Topuktan çıkabilir"],
      ["Bilekli", "Yerinde durur", "Sıcak tutar"],
    ] } },
    { b: "Taban silikonu", l: [
      "Topuk, ayak topu ve parmak altında silikon olmalı.",
      "Noktalar kumaşa işlenmiş olmalı, tırnakla soyulmamalı.",
      "Çok kalın silikon ayağın altında batar.",
      "Ara boşluklar ter için hava alanı bırakmalı.",
    ] },
    { b: "Kumaş ve beden", m: [
      "Pamuk ağırlıklı ve az miktarda elastan içeren karışım hem nefes alır hem yerinde durur. Çok terliyorsan bambu karışımlarına bak. Beden aralığı genişse küçük numaraya yakın olan daha iyi oturur; topuk kısmı topuğuna denk gelmeli.",
    ] },
    { b: "Ömrünü uzat", adim: [
      "Ters çevirip 30 derecede yıka.",
      "Yumuşatıcı kullanma, silikon tutunmayı kaybeder.",
      "Asarak kurut, radyatöre koyma.",
      "Dışarıda ayakkabı içinde giyme, toz silikonu kapatır.",
      "Taban parladıysa veya kaymaya başladıysa değiştir.",
    ] },
    { b: "Stüdyon için satış ürünü olarak", m: ["Çorabını unutan üyeler için resepsiyonda birkaç beden bulundurmak hem dersi kurtarır hem küçük bir gelir sağlar. Toptan almak istiyorsan beden dağılımı ve adetle talep bırak."] },
  ],
};
