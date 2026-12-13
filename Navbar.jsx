import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND, NAV } from "./data.js";
import { useActive } from "./ui.jsx";

const ids = NAV.map((n) => n[0]);

// Logo: bar status jaringan (4 batang menyala bergantian). Disentuh = animasi diputar ulang.
function Logo() {
  const [k, setK] = useState(0);
  return (
    <a href="#home" onClick={() => setK((v) => v + 1)} aria-label={`${BRAND[1]}, kembali ke atas`} className="flex items-center gap-2 font-head text-xl font-bold tracking-tight">
      <svg key={k} viewBox="0 0 28 28" className="sig h-7 w-7 fill-current" aria-hidden="true">
        <rect x="2" y="19" width="4" height="7" rx="1.4" /><rect x="9" y="14" width="4" height="12" rx="1.4" />
        <rect x="16" y="9" width="4" height="17" rx="1.4" /><rect x="23" y="4" width="4" height="22" rx="1.4" />
      </svg>
      <span>{BRAND[1]}</span>
    </a>
  );
}

const gelembung = "absolute inset-0 border border-white/30 bg-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,.5)]";

export default function Navbar() {
  const active = useActive(ids); const [open, setOpen] = useState(false);
  const bar = "absolute left-0 h-0.5 w-5 rounded bg-white";
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc); return () => removeEventListener("keydown", esc);
  }, []);
  return (
    <>
      <header className="kaca fixed inset-x-3 top-3 z-50 mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full pl-5 pr-2">
        <Logo />
        <nav aria-label="Menu utama" className="hidden items-center gap-1 lg:flex">
          {NAV.map(([id, l]) => (
            <a key={id} href={"#" + id} className={`relative rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${active === id ? "text-white" : "text-slate-300 hover:text-white"}`}>
              {active === id && <motion.span layoutId="nav-bub" className={gelembung + " rounded-full"} transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{l}</span>
            </a>
          ))}
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="menu-ponsel" className="kaca grid h-11 w-11 place-items-center rounded-full lg:hidden">
          <span className="relative block h-3.5 w-5">
            <motion.span className={bar + " top-0"} animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }} />
            <motion.span className={bar + " top-[6px]"} animate={{ opacity: open ? 0 : 1 }} />
            <motion.span className={bar + " top-[12px]"} animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }} />
          </span>
        </button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu-ponsel" aria-label="Menu" style={{ transformOrigin: "90% 0" }}
            initial={{ opacity: 0, scale: 0.9, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92, y: -8 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="kaca fixed inset-x-3 top-[4.5rem] z-40 mx-auto max-w-md rounded-[28px] p-2 lg:hidden">
            {NAV.map(([id, l]) => (
              <a key={id} href={"#" + id} onClick={() => setOpen(false)} className="relative flex h-12 items-center rounded-[20px] px-4 font-medium text-white">
                {active === id && <motion.span layoutId="menu-bub" className={gelembung + " rounded-[20px]"} transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{l}</span>
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
