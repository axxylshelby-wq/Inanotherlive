import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { EFEK } from "./data.js";

// Latar: hitam pekat dengan dua lapis bintang yang bergeser berbeda saat di-scroll (efek kedalaman),
// ditambah bintang berkelip dan bintang jatuh di kanvas. Dibuat ringan: tanpa filter blur,
// kanvas berhenti bergerak saat di-scroll dan hanya ~30 fps, supaya scroll mulus.
const titik = (x, y, r, a) => `radial-gradient(${r}px ${r}px at ${x}px ${y}px, rgba(255,255,255,${a}), transparent)`;
const LAPIS_JAUH = [titik(30, 40, 1, 0.55), titik(150, 120, 1, 0.4), titik(260, 250, 1, 0.5), titik(90, 230, 1, 0.35)].join(",");
const LAPIS_DEKAT = [titik(70, 60, 1.6, 0.75), titik(230, 200, 1.6, 0.6)].join(",");

export default function Space() {
  const ref = useRef(null);
  const calm = useReducedMotion() || !EFEK.kedalaman;
  const { scrollY } = useScroll();
  const bintang1 = useTransform(scrollY, (v) => (calm ? 0 : -(v * 0.1) % 320));
  const bintang2 = useTransform(scrollY, (v) => (calm ? 0 : -(v * 0.22) % 400));
  useEffect(() => {
    const c = ref.current, x = c.getContext("2d");
    let W, H, raf, last = 0, scrolling = false, st, stars = [], shoot = [];
    const resize = () => {
      W = c.width = innerWidth; H = c.height = innerHeight;
      stars = Array.from({ length: Math.min(110, W / 7) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.2 + 0.2,
        s: Math.random() * 0.3 + 0.04, p: Math.random() * 6,
      }));
    };
    const onScroll = () => { scrolling = true; clearTimeout(st); st = setTimeout(() => { scrolling = false; }, 180); };
    resize(); addEventListener("resize", resize); addEventListener("scroll", onScroll, { passive: true });
    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (scrolling || document.hidden || t - last < 33) return;
      last = t;
      x.clearRect(0, 0, W, H);
      stars.forEach((s) => {
        s.y += s.s; if (s.y > H) { s.y = 0; s.x = Math.random() * W; }
        x.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t / 1100 + s.p));
        x.fillStyle = "#ffffff";
        x.beginPath(); x.arc(s.x, s.y, s.r, 0, 7); x.fill();
      });
      if (Math.random() < 0.006) shoot.push({ x: Math.random() * W * 0.7, y: Math.random() * H * 0.4, l: 0 });
      shoot = shoot.filter((s) => s.l < 35);
      shoot.forEach((s) => {
        s.l++; s.x += 16; s.y += 7;
        const g = x.createLinearGradient(s.x, s.y, s.x - 90, s.y - 40);
        g.addColorStop(0, "#fff"); g.addColorStop(1, "transparent");
        x.globalAlpha = (1 - s.l / 35) * 0.8; x.strokeStyle = g; x.lineWidth = 1.5;
        x.beginPath(); x.moveTo(s.x, s.y); x.lineTo(s.x - 90, s.y - 40); x.stroke();
      });
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); clearTimeout(st); removeEventListener("resize", resize); removeEventListener("scroll", onScroll); };
  }, []);


  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black" style={{ isolation: "isolate" }}>
      <motion.div className="absolute inset-x-0 top-0" style={{ y: bintang1, willChange: "transform", height: "calc(100% + 320px)", backgroundSize: "320px 320px", backgroundImage: LAPIS_JAUH }} />
      <motion.div className="absolute inset-x-0 top-0" style={{ y: bintang2, willChange: "transform", height: "calc(100% + 400px)", backgroundSize: "400px 400px", backgroundImage: LAPIS_DEKAT }} />
      <canvas ref={ref} className="absolute inset-0 opacity-35" />
    </div>
  );
}
