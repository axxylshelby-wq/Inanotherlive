import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { FOOTER, KELAS } from "./data.js";

// Terminal elegan yang mengetik kode Python tentang sekolah dan pembuat website, lalu menampilkan hasilnya.
// Isinya diambil dari data.js (KELAS dan FOOTER.pembuat), jadi otomatis ikut berubah kalau datanya diubah.
// Catatan: browser tidak menjalankan Python. Hasilnya adalah output yang sama persis dengan yang akan dicetak Python.
const dev = FOOTER.pembuat?.[0] ?? { nama: "Developer", peran: "Web Developer" };
const KODE = [
  `sekolah = "${KELAS.sekolah}"`,
  `kelas = "${KELAS.nama}"`,
  ...(KELAS.berdiri ? [`berdiri = ${KELAS.berdiri}`] : []),
  `pembuat = "${dev.nama}"`,
  `peran = "${dev.peran}"`,
  "",
  `print("Selamat datang di", kelas)`,
  KELAS.berdiri ? `print(sekolah, "sejak", berdiri)` : `print(sekolah)`,
  `print("Dibuat oleh", pembuat, "-", peran)`,
];
const HASIL = [`Selamat datang di ${KELAS.nama}`, KELAS.berdiri ? `${KELAS.sekolah} sejak ${KELAS.berdiri}` : KELAS.sekolah, `Dibuat oleh ${dev.nama} - ${dev.peran}`];
const PERINTAH = "python kelas.py";

// garis waktu: tiap baris punya waktu mulai (s) dan kecepatan ketik (huruf per detik)
let tm = 0.5, no = 0; const BARIS = [];
KODE.forEach((t) => { if (t) no++; BARIS.push({ t, k: "c", s: tm, c: 30, no: t ? no : "" }); tm += t.length / 30 + 0.25; });
tm += 0.4; BARIS.push({ t: PERINTAH, k: "m", s: tm, c: 20 }); tm += PERINTAH.length / 20 + 0.6;
HASIL.forEach((t) => { BARIS.push({ t, k: "o", s: tm }); tm += 0.6; });
const SELESAI = tm, SIKLUS = SELESAI + 4;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// pewarnaan: teks dalam kutip, kata print, dan angka
function warna(teks, n) {
  let out = "";
  for (const p of teks.split(/("[^"]*"|\bprint\b|\b\d+\b)/)) {
    if (!p || n <= 0) continue;
    const c = p.slice(0, n); n -= c.length;
    const cl = p[0] === '"' ? "s" : p === "print" ? "f" : /^\d+$/.test(p) ? "n" : "";
    out += cl ? `<i class="${cl}">${esc(c)}</i>` : esc(c);
  }
  return out;
}
function html(lt) {
  let h = "";
  for (const b of BARIS) {
    if (lt < b.s) continue;
    const n = b.k === "o" ? b.t.length : Math.min(b.t.length, Math.floor((lt - b.s) * b.c));
    if (b.k === "o") h += `<span class="ln"></span><span class="o">${esc(b.t)}</span>\n`;
    else if (b.k === "m") h += `<span class="ln"></span><i class="p">$</i> <i class="f">${esc(b.t.slice(0, n))}</i>\n`;
    else h += `<span class="ln">${b.no}</span>${warna(b.t, n)}\n`;
  }
  return h + '<span class="k"></span>';
}

export default function Terminal() {
  const pre = useRef(null); const kotak = useRef(null); const calm = useReducedMotion();
  useEffect(() => {
    if (calm) { pre.current.innerHTML = html(SELESAI); return; }
    let raf = 0, tampil = true, last = -1; const t0 = performance.now();
    const o = new IntersectionObserver(([e]) => { tampil = e.isIntersecting; }); o.observe(kotak.current);
    const loop = (now) => {
      raf = requestAnimationFrame(loop); if (!tampil) return;
      const lt = ((now - t0) / 1000) % SIKLUS, k = Math.floor(lt * 60);
      if (k !== last) { last = k; pre.current.innerHTML = html(lt); }
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); o.disconnect(); };
  }, [calm]);
  return (
    <div ref={kotak} role="img" aria-label="Latar: terminal yang mengetik kode Python berisi nama kelas, sekolah, tahun berdiri, dan pembuat website"
      className="relative h-[25rem] w-full overflow-hidden rounded-[18px] border border-white/10 bg-gradient-to-b from-[#111] to-[#080808] text-left opacity-75 shadow-[0_30px_80px_rgba(0,0,0,.6)]">
      <div aria-hidden="true" className="flex h-[2.6rem] items-center gap-1.5 border-b border-white/10 px-3.5">
        {[0, 1, 2].map((i) => <i key={i} className="h-2 w-2 rounded-full border border-[#4a4a4a]" />)}
        <span className="mr-6 flex-1 text-center font-mono text-[11px] tracking-[.1em] text-[#6f6f6f]">kelas.py</span>
      </div>
      <pre ref={pre} aria-hidden="true" className="term-pre font-mono" />
    </div>
  );
}
