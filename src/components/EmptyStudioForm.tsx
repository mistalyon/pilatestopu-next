"use client";
import { sohbetAc } from "@/lib/sohbet-ac";
import { ILLER } from "@/lib/iller";

/** Kayıtlı stüdyosu olmayan şehir ve semtlerde: ders talebi sohbette alınır. */
export default function EmptyStudioForm({ locationName }: { locationName: string }) {
  const il: Record<string, string> = ILLER.includes(locationName) ? { sehir: locationName } : { "İlçe veya semt": locationName };
  return (
    <div className="kart grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">
      <div><h3 className="baslik text-2xl">{locationName} için sana ders bulalım</h3>
        <p className="mt-2 max-w-[60ch] text-gri">Burada henüz doğrulanmış stüdyo sayfası yok. Ders türünü ve uygun zamanını yaz, bölgendeki stüdyoları senin yerine arayalım.</p></div>
      <div className="flex flex-col gap-2"><button className="btn" onClick={() => sohbetAc("ders", il)}>Ders talebi bırak</button><a href="/studyonu-ekle" className="btn-acik">Stüdyon mu var? Ekle</a></div>
    </div>
  );
}
