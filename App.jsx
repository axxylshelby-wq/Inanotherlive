import { useEffect } from "react";
import Space from "./Space.jsx";
import Navbar from "./Navbar.jsx";
import Hero from "./Hero.jsx";
import Tentang from "./Tentang.jsx";
import Media from "./Media.jsx";
import Struktur from "./Struktur.jsx";
import Anggota from "./Anggota.jsx";
import Prestasi from "./Prestasi.jsx";
import Papan from "./Papan.jsx";
import Footer from "./Footer.jsx";
import { EFEK, KELAS } from "./data.js";

export default function App() {
  useEffect(() => { document.title = `XTKJ4 - Kelas ${KELAS.nama} ${KELAS.sekolah}`; }, []);
  useEffect(() => {
    // saklar blur kaca (EFEK.kaca di data.js) dan kilau kaca yang mengikuti sentuhan jari
    document.documentElement.classList.toggle("tanpa-kaca", !EFEK.kaca);
    const sorot = (e) => {
      const el = e.target.closest?.(".kaca, .rw"); if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", e.clientX - r.left + "px"); el.style.setProperty("--y", e.clientY - r.top + "px");
    };
    document.addEventListener("pointermove", sorot); document.addEventListener("pointerdown", sorot);
    return () => { document.removeEventListener("pointermove", sorot); document.removeEventListener("pointerdown", sorot); };
  }, []);
  return (
    <>
      <Space />
      <Navbar />
      <main className="relative z-10">
        <Hero /><Tentang /><Media /><Struktur /><Anggota /><Prestasi /><Papan />
      </main>
      <Footer />
    </>
  );
}
