import Link from "next/link";

const L: Record<string, [string, string][]> = {
  "Pilates topu": [["Tüm pilates topları", "/pilates-topu"], ["55 cm", "/pilates-topu/55-cm"], ["65 cm", "/pilates-topu/65-cm"], ["75 cm", "/pilates-topu/75-cm"], ["Küçük top", "/pilates-topu/kucuk"], ["Bosu topu", "/pilates-topu/bosu"]],
  "Pilates ürünleri": [["Reformer pilates aleti", "/urunler/reformer-pilates-aleti"], ["İkinci el reformer", "/urunler/ikinci-el-reformer"], ["Pilates matı", "/urunler/pilates-mati"], ["Pilates bandı", "/urunler/pilates-bandi"], ["Pilates çemberi", "/urunler/pilates-cemberi"], ["Tüm ürünler", "/urunler"]],
  "Stüdyolar": [["İstanbul", "/p-c/istanbul"], ["Ankara", "/p-c/ankara"], ["İzmir", "/p-c/izmir"], ["Antalya", "/p-c/antalya"], ["Bursa", "/p-c/bursa"], ["Tüm şehirler", "/p-c"]],
  "PilatesTopu": [["Rehber", "/blog"], ["Hakkımızda", "/hakkimizda"], ["Stüdyonu ekle", "/studyonu-ekle"], ["İletişim", "/iletisim"], ["Yardım", "/yardim"], ["Gizlilik politikası", "/gizlilik-politikasi"], ["Kullanım koşulları", "/kullanim-kosullari"]],
};

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-cizgi bg-white">
      <div className="kap grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
        {Object.entries(L).map(([b, ls]) => (
          <div key={b}><h2 className="font-semibold">{b}</h2>
            <ul className="mt-3 space-y-2">{ls.map(([a, h]) => <li key={h}><Link href={h} className="text-gri hover:text-vurgu">{a}</Link></li>)}</ul></div>
        ))}
      </div>
      <div className="kap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-cizgi pb-24 pt-6 text-sm text-gri">
        <p>© {new Date().getFullYear()} PilatesTopu</p>
        <p><a href="tel:+905446732202" className="hover:text-vurgu">+90 544 673 22 02</a> <a href="mailto:info@pilatestopu.com" className="ml-4 hover:text-vurgu">info@pilatestopu.com</a></p>
      </div>
    </footer>
  );
}
