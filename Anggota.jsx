import { useState } from "react";
import { PER_PAGE, SISWA } from "./data.js";
import { Heading, Pager, Section, clean, initials } from "./ui.jsx";
import { Instagram, Users } from "./icons.jsx";

// Daftar anggota: satu baris per siswa. Saat diketuk, baris berubah menjadi kaca (liquid glass) dan menampilkan Instagram.
export default function Anggota() {
  const pages = Math.max(1, Math.ceil(SISWA.length / PER_PAGE));
  const [pg, setPg] = useState(0); const [buka, setBuka] = useState(null);
  const awal = pg * PER_PAGE; const daftar = SISWA.slice(awal, awal + PER_PAGE);
  const ganti = (p) => { setBuka(null); setPg(p); };
  return (
    <Section id="anggota">
      <Heading icon={Users} sub="Temukan daftar anggota kelas kami. Ketuk nama untuk melihat Instagram.">Anggota</Heading>
      <ul key={pg} className="mx-auto max-w-2xl border-t border-white/15">
        {daftar.map((s, i) => {
          const on = buka === s.nama; const u = clean(s.ig || "");
          return (
            <li key={s.nama} style={{ "--i": i }} className={`rw ${on ? "open" : ""}`}>
              <button type="button" onClick={() => setBuka(on ? null : s.nama)} aria-expanded={on} className="rb flex min-h-[4.2rem] w-full items-center gap-3.5 py-3 text-left">
                <span className="w-[2ch] font-mono text-xs text-zinc-500">{String(awal + i + 1).padStart(2, "0")}</span>
                {s.foto
                  ? <img src={s.foto} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-white/30" style={{ objectPosition: s.fotoPosisi || "50% 18%" }} />
                  : <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-[#3b3b3b] to-[#111] text-sm font-semibold tracking-tight">{initials(s.nama)}</span>}
                <span className="flex-1 font-semibold leading-tight tracking-tight">{s.nama}</span>
                <svg viewBox="0 0 24 24" className="plus h-[18px] w-[18px] shrink-0 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              </button>
              <div className={`rw-more ${on ? "open" : ""}`}>
                <div>
                  <div className="pb-4 pl-[4.9rem] text-sm text-slate-400">
                    {u
                      ? <a href={`https://instagram.com/${u}`} target="_blank" rel="noopener noreferrer" className="kaca inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white"><Instagram className="h-4 w-4" />@{u}</a>
                      : "Username belum diisi"}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <Pager page={pg} pages={pages} set={ganti} />
    </Section>
  );
}
