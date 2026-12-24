"use client";
import { useEffect } from "react";

export default function Hata({ error }: { error: Error }) {
  useEffect(() => {
    // Yeni sürüm yayınlanınca açık kalan sekme eski dosyayı arar; bir kez yenilemek yeter.
    if (!/ChunkLoadError|Loading chunk/i.test(`${error.name} ${error.message}`)) return;
    try {
      const son = Number(sessionStorage.getItem("yenilendi") || 0);
      if (Date.now() - son > 30000) { sessionStorage.setItem("yenilendi", String(Date.now())); location.reload(); }
    } catch {}
  }, [error]);
  return (
    <div className="kap py-20">
      <h1 className="baslik text-4xl">Sayfa açılamadı</h1>
      <p className="mt-3 text-gri">Yenilersen büyük ihtimalle düzelir.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="btn" onClick={() => location.reload()}>Sayfayı yenile</button>
        <a className="btn-acik" href="/">Ana sayfa</a>
      </div>
    </div>
  );
}
