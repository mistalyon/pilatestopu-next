// Derlemeden önce: sitenin kendi metinlerinde marka adı kalmış mı? Kaldıysa derleme durur.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { MARKA } from "../src/lib/marka.mjs";
const gez = (d) => readdirSync(d).flatMap((f) => { const p = `${d}/${f}`; return statSync(p).isDirectory() ? gez(p) : [p]; });
const hata = gez("src").filter((p) => /\.(tsx?|mjs)$/.test(p) && !/lib\/(marka\.|yazi\.ts)/.test(p))
  .flatMap((p) => readFileSync(p, "utf8").split("\n").map((s, i) => [p, i + 1, s]).filter(([, , s]) => MARKA.test(s) && !/theraband.*\.test|\/\^?.*theraband/i.test(s) && !/slug|blog\//.test(s)));
if (hata.length) { console.error("Marka adı bulundu:\n" + hata.map(([p, n, s]) => `${p}:${n} ${s.trim().slice(0, 120)}`).join("\n")); process.exit(1); }
console.log("Marka denetimi temiz");
