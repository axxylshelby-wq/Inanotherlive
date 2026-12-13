import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import * as D from "./data.js";
import { useTyping } from "./ui.jsx";
import { SchoolLogo } from "./icons.jsx";
import Terminal from "./Terminal.jsx";

const { KELAS, QUOTES } = D;

export default function Hero() {
  const t = useTyping(QUOTES);
  // Efek kedalaman saat scroll: terminal (latar) bergeser turun pelan, foto sedikit naik, teks naik dan mengecil
  const { scrollY } = useScroll(); const calm = useReducedMotion() || !D.EFEK.kedalaman;
  const yTerm = useTransform(scrollY, [0, 700], [0, calm ? 0 : 80]);
  const yFoto = useTransform(scrollY, [0, 700], [0, calm ? 0 : -30]);
  const yTeks = useTransform(scrollY, [0, 700], [0, calm ? 0 : -90]);
  const sTeks = useTransform(scrollY, [0, 700], [1, calm ? 1 : 0.92]);
  const gelap = KELAS.fotoGelap ?? 0.25; // 0-1: makin besar, foto makin gelap
  return (
    <section id="home" className="relative flex min-h-screen flex-col items-center px-5 pb-14 pt-28 text-center">
      <motion.div style={{ y: yTeks, scale: sTeks, willChange: "transform" }} className="flex flex-col items-center">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass mb-4 inline-block rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[.25em] text-slate-200">
          {KELAS.sekolah}{KELAS.berdiri && <>{" "}<SchoolLogo className="mx-1 inline h-5 w-5 align-[-5px] text-white" />{" "}Sejak {KELAS.berdiri}</>}
        </motion.p>
        <h1 className="font-head font-bold leading-[.95] tracking-tight">
          <motion.span initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.4 }} className="block text-4xl sm:text-6xl lg:text-7xl">Welcome to</motion.span>
          <motion.span initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.55 }} className="block text-5xl text-sky-400 sm:text-7xl lg:text-8xl">{KELAS.nama}</motion.span>
        </h1>
      </motion.div>

      {/* Terminal redup di belakang, foto kelas di depan dan sedikit menimpa tepi bawah terminal */}
      <div className="relative mt-9 w-full max-w-[34rem]">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[8%] -top-[12%] bottom-[8%] bg-[radial-gradient(60%_55%_at_30%_30%,rgba(255,255,255,.09),transparent_70%)]" />
        <motion.div style={{ y: yTerm, willChange: "transform" }}><Terminal /></motion.div>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }} className="relative -mt-9 ml-auto w-[86%]">
          <motion.div style={{ y: yFoto, willChange: "transform" }} className="glass rounded-3xl p-2 shadow-[0_30px_60px_rgba(0,0,0,.75)]">
            {KELAS.foto ? (
              <div className="relative overflow-hidden rounded-2xl">
                <img src={KELAS.foto} alt={`Foto kelas ${KELAS.nama}`} className="block h-auto w-full object-contain" />
                <div className="absolute inset-0" style={{ background: `rgba(0,0,0,${gelap})` }} />
              </div>
            ) : (
              <div className="grid aspect-[4/3] w-full place-items-center rounded-2xl bg-white/5">
                <svg viewBox="0 0 400 200" className="w-3/4 text-white/15" fill="currentColor">
                  <circle cx="110" cy="70" r="26" /><path d="M60 170c0-34 22-56 50-56s50 22 50 56z" />
                  <circle cx="200" cy="55" r="30" /><path d="M142 170c0-40 26-66 58-66s58 26 58 66z" />
                  <circle cx="290" cy="70" r="26" /><path d="M240 170c0-34 22-56 50-56s50 22 50 56z" />
                </svg>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      <p className="glass mx-auto mt-8 block w-fit min-w-[min(88vw,22rem)] rounded-xl px-6 py-3 font-mono text-sm not-italic text-white sm:text-lg">“{t}<span className="ml-0.5 inline-block h-[1em] w-0.5 animate-blink bg-sky-400 align-[-.12em]" />”</p>
      <a href="#tentang" className="kaca mt-6 inline-flex min-h-11 items-center rounded-full px-6 text-sm font-semibold text-white">Kenali kelas kami</a>
    </section>
  );
}
