"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";

/* ─── Sub-components ─────────────────────────────────────────── */

function StepCard({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <div style={{ maxWidth: "300px" }}>
      <div
        className="font-display font-black leading-none select-none"
        style={{ fontSize: "3.5rem", color: "rgba(201,162,39,0.22)", lineHeight: 1, marginBottom: "6px" }}
      >
        {num}
      </div>
      <h3
        className="font-display font-bold text-white"
        style={{ fontSize: "clamp(1.1rem, 1.4vw, 1.35rem)", letterSpacing: "-0.01em", marginBottom: "8px" }}
      >
        {title}
      </h3>
      <p
        className="font-body"
        style={{ fontSize: "clamp(0.85rem, 0.95vw, 0.95rem)", lineHeight: 1.65, color: "rgba(255,255,255,0.55)" }}
      >
        {body}
      </p>
    </div>
  );
}

function IngIcon({ type }: { type: string }) {
  const c = "#C9A227";
  if (type === "probiotic") return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <ellipse cx="15" cy="7" rx="5.5" ry="3.5" stroke={c} strokeWidth="1.5"/>
      <circle cx="15" cy="7" r="1.3" fill={c}/>
      <ellipse cx="8.5" cy="21" rx="5.5" ry="3.5" stroke={c} strokeWidth="1.5"/>
      <circle cx="8.5" cy="21" r="1.3" fill={c}/>
      <ellipse cx="21.5" cy="21" rx="5.5" ry="3.5" stroke={c} strokeWidth="1.5"/>
      <circle cx="21.5" cy="21" r="1.3" fill={c}/>
    </svg>
  );
  if (type === "thistle") return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <path d="M15 28 L15 15" stroke={c} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M15 21 C9 17 4 19 6 25 C8 29 13 27 15 24" stroke={c} strokeWidth="1.5" fill="rgba(201,162,39,0.1)" strokeLinecap="round"/>
      <path d="M15 16 C21 12 26 14 24 20 C22 24 17 22 15 19" stroke={c} strokeWidth="1.5" fill="rgba(201,162,39,0.1)" strokeLinecap="round"/>
      <circle cx="15" cy="7" r="4" stroke={c} strokeWidth="1.5"/>
      <path d="M12 7 L18 7 M15 4 L15 10" stroke={c} strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
  if (type === "molecule") return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <path d="M15 3 L24 8.5 L24 19.5 L15 25 L6 19.5 L6 8.5 Z" stroke={c} strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
      <circle cx="15" cy="14" r="4" stroke={c} strokeWidth="1" fill="none" opacity="0.6"/>
      <circle cx="15" cy="14" r="1.5" fill={c} opacity="0.9"/>
    </svg>
  );
  if (type === "lightning") return (
    <svg width="60" height="60" viewBox="0 0 30 30" fill="none">
      <path d="M18 3 L10 16 L15.5 16 L12 27 L22 13 L16.5 13 Z" stroke={c} strokeWidth="1.5" strokeLinejoin="round" fill="rgba(201,162,39,0.12)"/>
    </svg>
  );
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
      <path d="M15 4 C15 4 6 15 6 20 A9 9 0 0 0 24 20 C24 15 15 4 15 4 Z" stroke={c} strokeWidth="1.5" fill="rgba(201,162,39,0.1)"/>
      <path d="M11.5 20 L18.5 20 M15 17 L15 23" stroke={c} strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  );
}

type IngTooltip = { headline: string; body: string; stat: string };

function IngCallout({ name, sub, side, iconType, imageSrc, tooltip }: {
  name: string; sub: string; side: "L" | "R"; iconType?: string; imageSrc?: string; tooltip?: IngTooltip;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      {/* Hover tooltip — appears to the side (toward the bottle center) */}
      <AnimatePresence>
        {hovered && tooltip && (
          <motion.div
            initial={{ opacity: 0, x: side === "L" ? -10 : 10, y: "-50%" }}
            animate={{ opacity: 1, x: 0, y: "-50%" }}
            exit={{ opacity: 0, x: side === "L" ? -10 : 10, y: "-50%" }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: "50%",
              [side === "L" ? "left" : "right"]: "calc(100% + 16px)",
              width: "248px",
              background: "linear-gradient(160deg, rgba(22,10,46,0.97) 0%, rgba(12,7,25,0.97) 100%)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              border: "1px solid rgba(201,162,39,0.38)",
              borderRadius: "18px",
              padding: "18px 20px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04), 0 0 30px rgba(201,162,39,0.08)",
              zIndex: 100,
              pointerEvents: "none",
            }}
          >
            {/* Gold accent bar */}
            <div style={{
              height: "2px", marginBottom: "14px", borderRadius: "1px",
              background: "linear-gradient(90deg, #C9A227 0%, rgba(201,162,39,0.15) 100%)",
            }} />

            {/* Stat pill */}
            <span style={{
              display: "inline-block", marginBottom: "10px",
              fontSize: "0.62rem", fontFamily: "var(--font-inter)", fontWeight: 700,
              textTransform: "uppercase", letterSpacing: "0.15em", color: "#C9A227",
              background: "rgba(201,162,39,0.12)", border: "1px solid rgba(201,162,39,0.28)",
              borderRadius: "999px", padding: "3px 10px",
            }}>
              {tooltip.stat}
            </span>

            {/* Headline */}
            <p style={{
              fontFamily: "var(--font-urbanist)", fontWeight: 800, color: "#fff",
              fontSize: "1.02rem", letterSpacing: "-0.02em", lineHeight: 1.25, marginBottom: "10px",
            }}>
              {tooltip.headline}
            </p>

            {/* Body */}
            <p style={{
              fontFamily: "var(--font-inter)", color: "rgba(255,255,255,0.52)",
              fontSize: "0.76rem", lineHeight: 1.7,
            }}>
              {tooltip.body}
            </p>

            {/* Side arrow pointing back toward the card */}
            <div style={{
              position: "absolute",
              top: "50%",
              [side === "L" ? "left" : "right"]: "-7px",
              width: "13px", height: "13px",
              background: "rgba(22,10,46,0.97)",
              border: "1px solid rgba(201,162,39,0.38)",
              borderTop: side === "L" ? "none" : undefined,
              borderRight: side === "L" ? "none" : undefined,
              borderBottom: side === "R" ? "none" : undefined,
              borderLeft: side === "R" ? "none" : undefined,
              transform: "translateY(-50%) rotate(45deg)",
            }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Card */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
        display: "flex",
        flexDirection: side === "R" ? "row-reverse" : "row",
        alignItems: "center",
        gap: "16px",
        background: hovered ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.05)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: `1px solid ${hovered ? "rgba(201,162,39,0.50)" : "rgba(201,162,39,0.22)"}`,
        borderRadius: "22px",
        padding: "16px 20px",
        boxShadow: hovered
          ? "0 8px 40px rgba(0,0,0,0.45), 0 0 24px rgba(201,162,39,0.12), inset 0 1px 0 rgba(255,255,255,0.10)"
          : "0 8px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.07)",
        transition: "background 0.2s, border-color 0.2s, box-shadow 0.2s",
        cursor: "default",
        minWidth: "240px",
      }}>
        <div style={{
          width: "68px", height: "68px", borderRadius: "16px", flexShrink: 0,
          background: "linear-gradient(135deg, rgba(201,162,39,0.20) 0%, rgba(90,35,160,0.20) 100%)",
          border: "1px solid rgba(201,162,39,0.28)",
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden",
        }}>
          {imageSrc ? (
            <Image src={imageSrc} alt="" aria-hidden width={52} height={52} unoptimized style={{ width: "52px", height: "52px", objectFit: "contain" }} />
          ) : (
            <IngIcon type={iconType ?? "lightning"} />
          )}
        </div>
        <div style={{ textAlign: side === "R" ? "right" : "left" }}>
          <p className="font-display font-bold text-white" style={{ fontSize: "clamp(1.05rem, 1.3vw, 1.3rem)", letterSpacing: "-0.02em", marginBottom: "4px" }}>
            {name}
          </p>
          <p className="font-body" style={{ fontSize: "clamp(0.78rem, 0.88vw, 0.88rem)", color: "rgba(255,255,255,0.48)", lineHeight: 1.5 }}>
            {sub}
          </p>
        </div>
      </div>
    </div>
  );
}

function PhaseDot({ active, idx }: { active: number; idx: number }) {
  return (
    <div
      className="transition-all duration-500 rounded-full"
      style={{
        width: active === idx ? "6px" : "4px",
        height: active === idx ? "20px" : "4px",
        background: active === idx ? "#C9A227" : "rgba(255,255,255,0.18)",
      }}
    />
  );
}

/* ─── Main component ─────────────────────────────────────────── */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imgSrc, setImgSrc] = useState("/images/bottle.png");
  const [phase, setPhase] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const sp = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  useMotionValueEvent(sp, "change", (v) => {
    if (v < 0.16)      setPhase(0);
    else if (v < 0.50) setPhase(1);
    else if (v < 0.72) setPhase(2);
    else if (v < 0.87) setPhase(3);
    else               setPhase(4);
  });

  /* Bottle */
  const bottleScale = useTransform(sp, [0, 0.82, 0.91, 1.0], [1.08, 1.08, 0.82, 0.30]);

  /* Phase 0 — Intro */
  const p0Op = useTransform(sp, [0, 0.04, 0.13, 0.18], [1, 1, 1, 0]);
  const p0Y  = useTransform(sp, [0.13, 0.18], [0, -18]);

  /* Phase 1 — How It Works */
  const p1LblOp = useTransform(sp, [0.17, 0.23, 0.45, 0.50], [0, 1, 1, 0]);
  const p1LblY  = useTransform(sp, [0.17, 0.23], [12, 0]);

  const s1Op = useTransform(sp, [0.18, 0.24, 0.45, 0.50], [0, 1, 1, 0]);
  const s1Y  = useTransform(sp, [0.18, 0.24], [18, 0]);
  const s2Op = useTransform(sp, [0.23, 0.29, 0.45, 0.50], [0, 1, 1, 0]);
  const s2Y  = useTransform(sp, [0.23, 0.29], [18, 0]);
  const s3Op = useTransform(sp, [0.28, 0.34, 0.45, 0.50], [0, 1, 1, 0]);
  const s3Y  = useTransform(sp, [0.28, 0.34], [18, 0]);
  const s4Op = useTransform(sp, [0.33, 0.39, 0.45, 0.50], [0, 1, 1, 0]);
  const s4Y  = useTransform(sp, [0.33, 0.39], [18, 0]);

  /* Phase 2 — Ingredients */
  const p2LblOp = useTransform(sp, [0.50, 0.56, 0.68, 0.73], [0, 1, 1, 0]);
  const p2LblY  = useTransform(sp, [0.50, 0.56], [12, 0]);

  const i1Op = useTransform(sp, [0.51, 0.57, 0.68, 0.73], [0, 1, 1, 0]);
  const i1Y  = useTransform(sp, [0.51, 0.57], [14, 0]);
  const i2Op = useTransform(sp, [0.54, 0.59, 0.68, 0.73], [0, 1, 1, 0]);
  const i2Y  = useTransform(sp, [0.54, 0.59], [14, 0]);
  const i3Op = useTransform(sp, [0.57, 0.62, 0.68, 0.73], [0, 1, 1, 0]);
  const i3Y  = useTransform(sp, [0.57, 0.62], [14, 0]);
  const i4Op = useTransform(sp, [0.52, 0.58, 0.68, 0.73], [0, 1, 1, 0]);
  const i4Y  = useTransform(sp, [0.52, 0.58], [14, 0]);
  const i5Op = useTransform(sp, [0.56, 0.61, 0.68, 0.73], [0, 1, 1, 0]);
  const i5Y  = useTransform(sp, [0.56, 0.61], [14, 0]);

  /* Phase 3 — Trust */
  const p3LblOp = useTransform(sp, [0.72, 0.77, 0.83, 0.88], [0, 1, 1, 0]);
  const p3LblY  = useTransform(sp, [0.72, 0.77], [12, 0]);
  const t1Op = useTransform(sp, [0.73, 0.78, 0.83, 0.88], [0, 1, 1, 0]);
  const t2Op = useTransform(sp, [0.75, 0.80, 0.83, 0.88], [0, 1, 1, 0]);
  const t3Op = useTransform(sp, [0.77, 0.82, 0.83, 0.88], [0, 1, 1, 0]);
  const t4Op = useTransform(sp, [0.79, 0.84, 0.83, 0.88], [0, 1, 1, 0]);

  /* Phase 4 — Landing */
  const p4Op = useTransform(sp, [0.88, 0.93], [0, 1]);
  const p4Y  = useTransform(sp, [0.88, 0.93], [18, 0]);

  /* ── Phase 2: bottle-opening animation ────────────────── */

  /* Closed bottle — slight scale-up as "pressure builds" before popping */
  const normalBottleOp  = useTransform(sp, [0.44, 0.52, 0.72, 0.76], [1, 0, 0, 1]);
  const normalBtlScale  = useTransform(sp, [0.44, 0.52], [1.0, 1.05]);

  /* Open bottle (splash, no cap) — erupts upward from bottle base */
  const splashBtlOp     = useTransform(sp, [0.44, 0.56, 0.70, 0.76], [0, 1, 1, 0]);
  const splashBtlScale  = useTransform(sp, [0.44, 0.56, 0.64], [0.75, 1.07, 1.0]);
  const splashBtlY      = useTransform(sp, [0.44, 0.58], [22, 0]);
  /* Motion-blur clears as splash comes into focus */
  const splashBlurNum   = useTransform(sp, [0.44, 0.57], [6, 0]);
  const splashFilter    = useTransform(splashBlurNum, (v: number) => `blur(${v.toFixed(2)}px)`);

  /* Cap fly-off — starts at bottle neck, spins to upper-right */
  const capOp           = useTransform(sp, [0.44, 0.50, 0.70, 0.76], [0, 1, 1, 0]);
  const capX            = useTransform(sp, [0.44, 0.60], [-90, 0]);
  const capY            = useTransform(sp, [0.44, 0.60], [153, 0]);
  /* Over-rotates then settles — feels physically real */
  const capRot          = useTransform(sp, [0.44, 0.57, 0.64], [-18, 8, 0]);
  /* Pops out small, overshoots, settles */
  const capSc           = useTransform(sp, [0.44, 0.54, 0.62], [0.70, 1.12, 1.0]);

  /* Background doodle parallax */
  const dY1  = useTransform(sp, [0, 1], [0,   -160]);
  const dY2  = useTransform(sp, [0, 1], [20,  -290]);
  const dY3  = useTransform(sp, [0, 1], [-10, -210]);
  const dY4  = useTransform(sp, [0, 1], [30,  -380]);
  const dY5  = useTransform(sp, [0, 1], [0,   -130]);
  const dY6  = useTransform(sp, [0, 1], [-20, -330]);
  const dY7  = useTransform(sp, [0, 1], [10,  -250]);
  const dY8  = useTransform(sp, [0, 1], [0,   -180]);
  const dY9  = useTransform(sp, [0, 1], [14,  -200]);
  const dY10 = useTransform(sp, [0, 1], [-8,  -270]);
  const dY11 = useTransform(sp, [0, 1], [24,  -145]);
  const dY12 = useTransform(sp, [0, 1], [-16, -310]);
  const dY13 = useTransform(sp, [0, 1], [8,   -185]);
  const dY14 = useTransform(sp, [0, 1], [-24, -260]);
  const dY15 = useTransform(sp, [0, 1], [6,   -225]);
  const dY16 = useTransform(sp, [0, 1], [18,  -170]);

  return (
    <>
      {/* ══ MOBILE HERO ═══════════════════════════════════ */}
      <section
        className="md:hidden relative overflow-hidden flex flex-col"
        style={{
          background: "radial-gradient(ellipse 120% 80% at 50% 30%, #3B1470 0%, #180838 50%, #0C0719 100%)",
          minHeight: "100dvh",
        }}
      >
        <div className="noise-overlay" />
        <div className="relative z-10 flex flex-col items-center text-center px-6 pt-28 pb-14 flex-1">

          {/* Badge */}
          <span
            style={{
              display: "inline-flex", alignItems: "center", marginBottom: "1.25rem",
              fontSize: "0.68rem", fontFamily: "var(--font-inter)", fontWeight: 600,
              textTransform: "uppercase", letterSpacing: "0.16em",
              padding: "5px 12px", borderRadius: "999px",
              background: "rgba(228,120,32,0.14)", border: "1px solid rgba(228,120,32,0.38)",
              color: "#E8A54A",
            }}
          >
            Before Your First Drink
          </span>

          {/* Headline */}
          <h1
            style={{
              fontFamily: "var(--font-urbanist)", fontWeight: 900, color: "white",
              fontSize: "clamp(3rem, 16vw, 4.8rem)", letterSpacing: "-0.03em",
              lineHeight: 0.92, margin: "0 0 1.25rem",
            }}
          >
            Armor Up.
            <br />
            <span style={{ background: "linear-gradient(135deg, #C9A227 0%, #E8C76A 50%, #C9A227 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Show Up.
            </span>
          </h1>

          {/* Stars */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1.5rem" }}>
            <div style={{ display: "flex", gap: "2px" }}>
              {[0,1,2,3,4].map(i => (
                <svg key={i} width="13" height="13" viewBox="0 0 14 14" fill="#C9A227">
                  <path d="M7 1.5l1.5 3 3.3.5-2.4 2.3.6 3.3L7 9l-3 1.6.6-3.3L2.2 5l3.3-.5z"/>
                </svg>
              ))}
            </div>
            <span style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter)", fontSize: "0.78rem" }}>
              4.8/5 · 2,400+ reviews
            </span>
          </div>

          {/* Bottle image */}
          <div style={{ position: "relative", marginBottom: "1.5rem" }}>
            <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
              width: "200px", height: "200px", borderRadius: "50%",
              background: "radial-gradient(circle, rgba(138,63,216,0.55) 0%, transparent 70%)",
              filter: "blur(32px)", pointerEvents: "none",
            }} />
            <Image
              src="/images/bottle.png"
              alt="Champion Biotics Healthy Liver Shot"
              width={200}
              height={300}
              unoptimized
              style={{ height: "clamp(200px, 42vw, 280px)", width: "auto", position: "relative", zIndex: 1, filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.7))" }}
            />
          </div>

          {/* Body copy */}
          <p style={{ color: "rgba(255,255,255,0.52)", fontFamily: "var(--font-inter)", fontSize: "0.93rem", lineHeight: 1.7, maxWidth: "320px", margin: "0 0 2rem" }}>
            The 2oz pre-drink shot that shields your liver before alcohol hits — so you wake up sharp.
          </p>

          {/* Primary CTA */}
          <a
            href="#packs"
            style={{
              display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
              width: "100%", maxWidth: "320px",
              padding: "15px 28px", borderRadius: "999px",
              background: "#E07820", color: "#fff",
              fontFamily: "var(--font-inter)", fontWeight: 700, fontSize: "1rem",
              textDecoration: "none", marginBottom: "0.75rem",
            }}
          >
            Pick Your Pack
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          {/* Secondary — subscribe link */}
          <a
            href="#packs"
            style={{
              display: "inline-flex", alignItems: "center", gap: "5px",
              color: "rgba(255,255,255,0.35)", fontFamily: "var(--font-inter)",
              fontSize: "0.8rem", textDecoration: "none", marginBottom: "2.5rem",
            }}
          >
            Subscribe &amp; save 17%
            <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          {/* Micro-trust strip */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            {["GMP Certified", "60B CFU", "30-Day Guarantee"].map(item => (
              <span key={item} style={{ display: "flex", alignItems: "center", gap: "4px", color: "rgba(255,255,255,0.28)", fontFamily: "var(--font-inter)", fontSize: "0.68rem" }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2 2L8 2" stroke="#C9A227" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {item}
              </span>
            ))}
          </div>

        </div>
        <div style={{ textAlign: "center", paddingBottom: "1.5rem", color: "rgba(255,255,255,0.15)", fontFamily: "var(--font-inter)", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.2em" }}>
          Scroll to explore
        </div>
      </section>

      {/* ══ DESKTOP HERO ══════════════════════════════════ */}
      <div ref={containerRef} className="relative hidden md:block" style={{ height: "520vh" }}>
      {/* ── Sticky viewport ───────────────────────────────── */}
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 100% 90% at 50% 50%, #3B1470 0%, #180838 40%, #0C0719 100%)",
        }}
      >
        <div className="noise-overlay" />

        {/* ── Parallax background doodles ─────────────── */}
        <div className="absolute inset-0 z-[2] pointer-events-none overflow-hidden select-none" aria-hidden>

          {/* 1. Liver silhouette — mid left */}
          <motion.div style={{ y: dY5, position: "absolute", top: "28%", left: "2%" }}>
            <svg width="110" height="96" viewBox="0 0 82 72" fill="none" style={{ opacity: 0.10 }}>
              <path d="M13 60 C3 48 3 23 15 13 C24 6 39 8 42 19 C45 7 61 4 70 14 C81 27 79 54 65 60 C52 66 29 64 13 60Z" stroke="#8B3FD8" strokeWidth="1.4" fill="rgba(138,63,216,0.10)" strokeLinejoin="round"/>
            </svg>
          </motion.div>

          {/* 2. Bacteria trio — top right */}
          <motion.div style={{ y: dY2, position: "absolute", top: "5%", right: "6%" }}>
            <svg width="80" height="88" viewBox="0 0 62 68" fill="none" style={{ opacity: 0.12 }}>
              <ellipse cx="14" cy="10" rx="9" ry="5.5" stroke="#C9A227" strokeWidth="1.5" transform="rotate(-20 14 10)"/>
              <circle cx="14" cy="10" r="2" fill="#C9A227"/>
              <ellipse cx="42" cy="32" rx="9" ry="5.5" stroke="#C9A227" strokeWidth="1.5" transform="rotate(15 42 32)"/>
              <circle cx="42" cy="32" r="2" fill="#C9A227"/>
              <ellipse cx="17" cy="53" rx="9" ry="5.5" stroke="#C9A227" strokeWidth="1.5" transform="rotate(-10 17 53)"/>
              <circle cx="17" cy="53" r="2" fill="#C9A227"/>
            </svg>
          </motion.div>

          {/* 3. Leaf cluster — lower left */}
          <motion.div style={{ y: dY3, position: "absolute", bottom: "14%", left: "3%" }}>
            <svg width="74" height="88" viewBox="0 0 58 68" fill="none" style={{ opacity: 0.10 }}>
              <path d="M28 64 L28 30" stroke="#8B3FD8" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M28 43 C18 37 11 41 13 49 C15 55 23 53 28 49" stroke="#8B3FD8" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              <path d="M28 32 C38 26 45 30 43 38 C41 44 33 42 28 38" stroke="#8B3FD8" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              <path d="M28 54 C21 50 17 54 19 60 C21 64 25 62 28 60" stroke="#8B3FD8" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            </svg>
          </motion.div>

          {/* 4. Molecule network — right center */}
          <motion.div style={{ y: dY7, position: "absolute", top: "38%", right: "4%" }}>
            <svg width="86" height="68" viewBox="0 0 68 52" fill="none" style={{ opacity: 0.12 }}>
              <path d="M22 4 L34 11 L34 25 L22 32 L10 25 L10 11 Z" stroke="#C9A227" strokeWidth="1.5" fill="none"/>
              <circle cx="22" cy="18" r="4.5" stroke="#C9A227" strokeWidth="1" fill="none" opacity="0.5"/>
              <line x1="34" y1="11" x2="52" y2="5" stroke="#C9A227" strokeWidth="1.2" strokeDasharray="2 3"/>
              <line x1="34" y1="25" x2="52" y2="40" stroke="#C9A227" strokeWidth="1.2" strokeDasharray="2 3"/>
              <circle cx="52" cy="5" r="2.5" stroke="#C9A227" strokeWidth="1.2" fill="none"/>
              <circle cx="52" cy="40" r="2.5" stroke="#C9A227" strokeWidth="1.2" fill="none"/>
            </svg>
          </motion.div>

          {/* 5. Water drops — bottom right */}
          <motion.div style={{ y: dY4, position: "absolute", bottom: "10%", right: "10%" }}>
            <svg width="68" height="78" viewBox="0 0 52 60" fill="none" style={{ opacity: 0.11 }}>
              <path d="M13 4 C13 4 5 15 5 20 A8 8 0 0 0 21 20 C21 15 13 4 13 4Z" stroke="#8B3FD8" strokeWidth="1.5" fill="rgba(138,63,216,0.08)"/>
              <path d="M35 18 C35 18 27 29 27 34 A8 8 0 0 0 43 34 C43 29 35 18 35 18Z" stroke="#8B3FD8" strokeWidth="1.5" fill="rgba(138,63,216,0.10)"/>
              <path d="M19 42 C19 42 14 49 14 53 A5 5 0 0 0 24 53 C24 49 19 42 19 42Z" stroke="#8B3FD8" strokeWidth="1.3" fill="none"/>
            </svg>
          </motion.div>

          {/* 6. DNA helix — upper center-left */}
          <motion.div style={{ y: dY1, position: "absolute", top: "10%", left: "24%" }}>
            <svg width="130" height="90" viewBox="0 0 104 72" fill="none" style={{ opacity: 0.09 }}>
              <path d="M8 9 C24 18 42 27 58 18 C74 9 90 18 100 9" stroke="#C9A227" strokeWidth="1.5" fill="none"/>
              <path d="M8 30 C24 21 42 30 58 39 C74 48 90 39 100 30" stroke="#C9A227" strokeWidth="1.5" fill="none"/>
              <line x1="28" y1="14" x2="31" y2="25" stroke="#C9A227" strokeWidth="1" opacity="0.5"/>
              <line x1="58" y1="18" x2="58" y2="39" stroke="#C9A227" strokeWidth="1" opacity="0.5"/>
              <line x1="82" y1="14" x2="79" y2="25" stroke="#C9A227" strokeWidth="1" opacity="0.5"/>
              <path d="M8 50 C24 41 42 50 58 59 C74 68 90 59 100 50" stroke="#C9A227" strokeWidth="1.2" fill="none" opacity="0.4"/>
            </svg>
          </motion.div>

          {/* 7. Shield — lower right */}
          <motion.div style={{ y: dY6, position: "absolute", bottom: "22%", right: "2%" }}>
            <svg width="76" height="88" viewBox="0 0 60 70" fill="none" style={{ opacity: 0.10 }}>
              <path d="M30 4 C30 4 8 12 8 32 C8 50 20 62 30 66 C40 62 52 50 52 32 C52 12 30 4 30 4Z" stroke="#8B3FD8" strokeWidth="1.5" fill="rgba(138,63,216,0.07)" strokeLinejoin="round"/>
              <path d="M19 34 L26 41 L42 25" stroke="#8B3FD8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>

          {/* 8. Berry cluster — bottom center */}
          <motion.div style={{ y: dY8, position: "absolute", bottom: "5%", left: "42%" }}>
            <svg width="76" height="74" viewBox="0 0 60 58" fill="none" style={{ opacity: 0.11 }}>
              <circle cx="20" cy="30" r="12" stroke="#C9A227" strokeWidth="1.5" fill="rgba(201,162,39,0.07)"/>
              <circle cx="42" cy="26" r="10" stroke="#C9A227" strokeWidth="1.5" fill="rgba(201,162,39,0.07)"/>
              <circle cx="32" cy="44" r="11" stroke="#C9A227" strokeWidth="1.5" fill="rgba(201,162,39,0.07)"/>
              <path d="M34 17 C34 15 37 9 44 8" stroke="#C9A227" strokeWidth="1.3" strokeLinecap="round"/>
            </svg>
          </motion.div>

          {/* 9. Atom orbital — top center-right */}
          <motion.div style={{ y: dY9, position: "absolute", top: "6%", left: "54%" }}>
            <svg width="84" height="84" viewBox="0 0 70 70" fill="none" style={{ opacity: 0.09 }}>
              <circle cx="35" cy="35" r="4" fill="#C9A227" opacity="0.8"/>
              <ellipse cx="35" cy="35" rx="30" ry="11" stroke="#C9A227" strokeWidth="1.3"/>
              <ellipse cx="35" cy="35" rx="30" ry="11" stroke="#8B3FD8" strokeWidth="1.2" transform="rotate(60 35 35)"/>
              <ellipse cx="35" cy="35" rx="30" ry="11" stroke="#8B3FD8" strokeWidth="1.2" transform="rotate(120 35 35)"/>
            </svg>
          </motion.div>

          {/* 10. Hexagon grid — top left */}
          <motion.div style={{ y: dY10, position: "absolute", top: "4%", left: "5%" }}>
            <svg width="96" height="86" viewBox="0 0 96 86" fill="none" style={{ opacity: 0.09 }}>
              <path d="M24 4 L40 4 L48 18 L40 32 L24 32 L16 18 Z" stroke="#C9A227" strokeWidth="1.3" fill="none"/>
              <path d="M56 4 L72 4 L80 18 L72 32 L56 32 L48 18 Z" stroke="#8B3FD8" strokeWidth="1.3" fill="none"/>
              <path d="M40 32 L56 32 L64 46 L56 60 L40 60 L32 46 Z" stroke="#C9A227" strokeWidth="1.3" fill="none"/>
              <path d="M8 32 L24 32 L32 46 L24 60 L8 60 L0 46 Z" stroke="#8B3FD8" strokeWidth="1.1" fill="none" opacity="0.6"/>
            </svg>
          </motion.div>

          {/* 11. Capsule / pill — left mid */}
          <motion.div style={{ y: dY11, position: "absolute", top: "48%", left: "1%" }}>
            <svg width="80" height="38" viewBox="0 0 80 38" fill="none" style={{ opacity: 0.10 }}>
              <rect x="2" y="2" width="76" height="34" rx="17" stroke="#8B3FD8" strokeWidth="1.5"/>
              <line x1="40" y1="2" x2="40" y2="36" stroke="#8B3FD8" strokeWidth="1" strokeDasharray="3 2.5" opacity="0.6"/>
              <circle cx="20" cy="19" r="4" stroke="#C9A227" strokeWidth="1.2" fill="none" opacity="0.5"/>
            </svg>
          </motion.div>

          {/* 12. Ripple circles — center left */}
          <motion.div style={{ y: dY12, position: "absolute", top: "36%", left: "8%" }}>
            <svg width="90" height="90" viewBox="0 0 90 90" fill="none" style={{ opacity: 0.08 }}>
              <circle cx="45" cy="45" r="8" stroke="#8B3FD8" strokeWidth="1.5"/>
              <circle cx="45" cy="45" r="22" stroke="#8B3FD8" strokeWidth="1.1" opacity="0.6"/>
              <circle cx="45" cy="45" r="38" stroke="#8B3FD8" strokeWidth="0.8" opacity="0.3"/>
            </svg>
          </motion.div>

          {/* 13. Crystal / diamond — center right */}
          <motion.div style={{ y: dY13, position: "absolute", top: "20%", right: "12%" }}>
            <svg width="64" height="72" viewBox="0 0 52 58" fill="none" style={{ opacity: 0.10 }}>
              <path d="M26 3 L49 19 L49 39 L26 55 L3 39 L3 19 Z" stroke="#C9A227" strokeWidth="1.5" fill="none"/>
              <path d="M26 3 L26 55" stroke="#C9A227" strokeWidth="0.8" opacity="0.35"/>
              <path d="M3 19 L49 39" stroke="#C9A227" strokeWidth="0.8" opacity="0.35"/>
              <path d="M49 19 L3 39" stroke="#C9A227" strokeWidth="0.8" opacity="0.35"/>
            </svg>
          </motion.div>

          {/* 14. Botanical bloom — lower right */}
          <motion.div style={{ y: dY14, position: "absolute", bottom: "18%", right: "16%" }}>
            <svg width="80" height="80" viewBox="0 0 70 70" fill="none" style={{ opacity: 0.09 }}>
              <circle cx="35" cy="35" r="7" stroke="#8B3FD8" strokeWidth="1.5"/>
              <ellipse cx="35" cy="14" rx="6" ry="11" stroke="#8B3FD8" strokeWidth="1.2"/>
              <ellipse cx="35" cy="56" rx="6" ry="11" stroke="#8B3FD8" strokeWidth="1.2"/>
              <ellipse cx="14" cy="35" rx="11" ry="6" stroke="#8B3FD8" strokeWidth="1.2"/>
              <ellipse cx="56" cy="35" rx="11" ry="6" stroke="#8B3FD8" strokeWidth="1.2"/>
              <ellipse cx="19" cy="19" rx="5" ry="9" stroke="#C9A227" strokeWidth="1" transform="rotate(45 19 19)" opacity="0.55"/>
              <ellipse cx="51" cy="51" rx="5" ry="9" stroke="#C9A227" strokeWidth="1" transform="rotate(45 51 51)" opacity="0.55"/>
              <ellipse cx="51" cy="19" rx="5" ry="9" stroke="#C9A227" strokeWidth="1" transform="rotate(-45 51 19)" opacity="0.55"/>
            </svg>
          </motion.div>

          {/* 15. Connected dot network — lower center */}
          <motion.div style={{ y: dY15, position: "absolute", bottom: "8%", left: "18%" }}>
            <svg width="90" height="70" viewBox="0 0 90 70" fill="none" style={{ opacity: 0.10 }}>
              <circle cx="15" cy="35" r="4" fill="#C9A227" opacity="0.7"/>
              <circle cx="45" cy="15" r="4" fill="#8B3FD8" opacity="0.7"/>
              <circle cx="75" cy="35" r="4" fill="#C9A227" opacity="0.7"/>
              <circle cx="45" cy="55" r="4" fill="#8B3FD8" opacity="0.7"/>
              <circle cx="45" cy="35" r="3" fill="#C9A227"/>
              <line x1="15" y1="35" x2="45" y2="15" stroke="#C9A227" strokeWidth="1.1" strokeDasharray="3 2"/>
              <line x1="45" y1="15" x2="75" y2="35" stroke="#C9A227" strokeWidth="1.1" strokeDasharray="3 2"/>
              <line x1="75" y1="35" x2="45" y2="55" stroke="#8B3FD8" strokeWidth="1.1" strokeDasharray="3 2"/>
              <line x1="45" y1="55" x2="15" y2="35" stroke="#8B3FD8" strokeWidth="1.1" strokeDasharray="3 2"/>
              <line x1="15" y1="35" x2="45" y2="35" stroke="#C9A227" strokeWidth="0.9" opacity="0.4"/>
              <line x1="45" y1="35" x2="75" y2="35" stroke="#C9A227" strokeWidth="0.9" opacity="0.4"/>
            </svg>
          </motion.div>

          {/* 16. Second bacteria pair — upper left */}
          <motion.div style={{ y: dY16, position: "absolute", top: "18%", left: "10%" }}>
            <svg width="72" height="56" viewBox="0 0 72 56" fill="none" style={{ opacity: 0.10 }}>
              <ellipse cx="18" cy="14" rx="10" ry="6" stroke="#C9A227" strokeWidth="1.4" transform="rotate(-15 18 14)"/>
              <circle cx="18" cy="14" r="2.5" fill="#C9A227" opacity="0.8"/>
              <ellipse cx="52" cy="38" rx="10" ry="6" stroke="#8B3FD8" strokeWidth="1.4" transform="rotate(20 52 38)"/>
              <circle cx="52" cy="38" r="2.5" fill="#8B3FD8" opacity="0.8"/>
              <line x1="28" y1="18" x2="42" y2="34" stroke="#C9A227" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.4"/>
            </svg>
          </motion.div>

        </div>

        {/* ── Bottle: always centered ──────────────────── */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <motion.div style={{ scale: bottleScale }}>
            <div className="relative flex items-center justify-center">
              {/* Glow halo */}
              <div
                className="absolute blur-3xl rounded-full"
                style={{
                  width: "240px",
                  height: "360px",
                  background: "radial-gradient(circle, rgba(138,63,216,0.7) 0%, transparent 70%)",
                }}
              />

              {/* ── Layer 1: Closed bottle — Phases 0, 1, 3, 4 ── */}
              <motion.div
                style={{ opacity: normalBottleOp, scale: normalBtlScale }}
                className="relative z-10"
              >
                <Image
                  src={imgSrc}
                  alt="Champion Biotics Healthy Liver Probiotic Shot — Mixed Berry"
                  width={220}
                  height={400}
                  priority
                  unoptimized
                  onError={() => setImgSrc("/images/bottle.svg")}
                  style={{
                    height: "clamp(260px, 50vh, 460px)",
                    width: "auto",
                    filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.8))",
                  }}
                />
              </motion.div>

              {/* ── Layer 2: Open bottle + erupting splash — Phase 2 ── */}
              {/* Scale origin at bottom so splash grows upward from bottle mouth */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center z-20"
                style={{
                  opacity: splashBtlOp,
                  scale: splashBtlScale,
                  y: splashBtlY,
                  filter: splashFilter,
                  transformOrigin: "center bottom",
                }}
              >
                <Image
                  src="/images/bottle-open.png"
                  alt="Champion Biotics bottle open — liquid erupting"
                  width={407}
                  height={612}
                  unoptimized
                  style={{
                    width: "clamp(240px, 46vh, 420px)",
                    height: "auto",
                    maxWidth: "none",
                    flexShrink: 0,
                    filter: "drop-shadow(0 20px 44px rgba(0,0,0,0.55))",
                  }}
                />
              </motion.div>

              {/* ── Layer 3: Cap flying off — composited at same frame size ── */}
              {/* Starts offset to bottle-neck position, spins to its natural flying position */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center z-30"
                style={{
                  opacity: capOp,
                  x: capX,
                  y: capY,
                  rotate: capRot,
                  scale: capSc,
                }}
              >
                <Image
                  src="/images/cap.png"
                  alt=""
                  aria-hidden
                  width={407}
                  height={612}
                  unoptimized
                  style={{
                    width: "clamp(240px, 46vh, 420px)",
                    height: "auto",
                    maxWidth: "none",
                    flexShrink: 0,
                  }}
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ══ LEFT PANEL ═══════════════════════════════════ */}
        <div
          className="absolute top-0 bottom-0 z-20 flex flex-col justify-center"
          style={{ left: 0, width: "38%", padding: "0 2.5% 0 4%" }}
        >
          {/* Phase 0 — Hero intro */}
          <motion.div
            style={{ opacity: p0Op, y: p0Y }}
            className="absolute inset-0 flex flex-col justify-center"
          >
            <div style={{ paddingLeft: "7%", paddingRight: "4%", display: "flex", flexDirection: "column", gap: "1rem" }}>

              {/* Badge */}
              <span
                style={{
                  display: "inline-flex", alignItems: "center", width: "fit-content",
                  fontSize: "0.7rem", fontFamily: "var(--font-inter)", fontWeight: 600,
                  textTransform: "uppercase", letterSpacing: "0.16em",
                  padding: "5px 12px", borderRadius: "999px",
                  background: "rgba(228,120,32,0.14)", border: "1px solid rgba(228,120,32,0.38)",
                  color: "#E8A54A",
                }}
              >
                Before Your First Drink
              </span>

              {/* Headline */}
              <h1
                style={{
                  fontFamily: "var(--font-urbanist)", fontWeight: 900, color: "white",
                  fontSize: "clamp(2.6rem, 4.8vw, 5.2rem)", letterSpacing: "-0.03em",
                  lineHeight: 0.92, margin: 0,
                }}
              >
                Armor Up.
                <br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #C9A227 0%, #E8C76A 50%, #C9A227 100%)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  }}
                >
                  Show Up.
                </span>
              </h1>

              {/* Stars + review count */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ display: "flex", gap: "2px" }}>
                  {[0,1,2,3,4].map((i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#C9A227">
                      <path d="M7 1.5l1.5 3 3.3.5-2.4 2.3.6 3.3L7 9l-3 1.6.6-3.3L2.2 5l3.3-.5z"/>
                    </svg>
                  ))}
                </div>
                <span style={{ color: "rgba(255,255,255,0.5)", fontFamily: "var(--font-inter)", fontSize: "0.8rem" }}>
                  4.8/5 · 2,400+ reviews
                </span>
              </div>

              {/* Body */}
              <p
                style={{
                  color: "rgba(255,255,255,0.52)", fontFamily: "var(--font-inter)",
                  fontSize: "clamp(0.88rem, 1.1vw, 1rem)", lineHeight: 1.7,
                  maxWidth: "320px", margin: 0,
                }}
              >
                The 2oz pre-drink shot that shields your liver before alcohol hits — so you wake up sharp.
              </p>

              {/* Primary CTA */}
              <a
                href="#packs"
                style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  padding: "14px 28px", borderRadius: "999px",
                  background: "#E07820", color: "#fff",
                  fontFamily: "var(--font-inter)", fontWeight: 700, fontSize: "0.95rem",
                  textDecoration: "none", width: "100%", maxWidth: "280px",
                  transition: "opacity 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.9"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; }}
              >
                Pick Your Pack
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>

              {/* Secondary — text link */}
              <a
                href="#packs"
                style={{
                  display: "inline-flex", alignItems: "center", gap: "5px",
                  color: "rgba(255,255,255,0.4)", fontFamily: "var(--font-inter)",
                  fontSize: "0.82rem", textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.75)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)"; }}
              >
                Subscribe &amp; save 17%
                <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>

              {/* Micro-trust strip */}
              <div style={{ display: "flex", alignItems: "center", gap: "14px", paddingTop: "2px", flexWrap: "wrap" }}>
                {["GMP Certified", "60B CFU", "30-Day Guarantee"].map((item) => (
                  <span
                    key={item}
                    style={{ display: "flex", alignItems: "center", gap: "4px", color: "rgba(255,255,255,0.32)", fontFamily: "var(--font-inter)", fontSize: "0.7rem" }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2 2L8 2" stroke="#C9A227" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {item}
                  </span>
                ))}
              </div>

            </div>
          </motion.div>

          {/* Phase 1 — Steps (left: 01, 03) */}
          <div className="absolute inset-0 flex flex-col justify-center gap-10" style={{ padding: "0 5%", pointerEvents: "none" }}>
            <div className="absolute" style={{ top: "28%", left: "5%" }}>
              <motion.div style={{ opacity: s1Op, y: s1Y }}>
                <StepCard num="01" title="Knock It Back" body="2oz shot 30–60 min before your first drink. Easier than ordering your first round." />
              </motion.div>
            </div>
            <div className="absolute" style={{ top: "56%", left: "5%" }}>
              <motion.div style={{ opacity: s3Op, y: s3Y }}>
                <StepCard num="03" title="Liver Gets Backup" body="Milk Thistle + DHM prime your liver enzymes to break down acetaldehyde faster." />
              </motion.div>
            </div>
          </div>

          {/* Phase 2 — Ingredients (left: 60B, Milk Thistle, DHM) */}
          <div className="absolute inset-0 flex flex-col justify-center gap-6" style={{ padding: "0 5%", pointerEvents: "none" }}>
            <div className="absolute" style={{ top: "25%", left: "18%" }}>
              <motion.div style={{ opacity: i1Op, y: i1Y, pointerEvents: phase === 2 ? "auto" : "none" }}>
                <IngCallout name="60B Live CFU" sub="10-strain probiotic blend" side="L" imageSrc="/images/ing-probiotic.png"
                  tooltip={{ stat: "60 Billion CFU", headline: "Rebuilds Your Gut Wall", body: "10 clinically-studied strains colonise the intestinal lining before alcohol erodes it — keeping toxins from crossing into your bloodstream." }} />
              </motion.div>
            </div>
            <div className="absolute" style={{ top: "48%", left: "18%" }}>
              <motion.div style={{ opacity: i2Op, y: i2Y, pointerEvents: phase === 2 ? "auto" : "none" }}>
                <IngCallout name="Milk Thistle" sub="Standardised 80% Silymarin" side="L" imageSrc="/images/ing-thistle.png"
                  tooltip={{ stat: "80% Silymarin", headline: "Shields Liver Cells", body: "Silymarin neutralises free radicals and blocks toxin uptake directly in hepatocytes — the most bioactive, standardised form of Milk Thistle available." }} />
              </motion.div>
            </div>
            <div className="absolute" style={{ top: "71%", left: "18%" }}>
              <motion.div style={{ opacity: i3Op, y: i3Y, pointerEvents: phase === 2 ? "auto" : "none" }}>
                <IngCallout name="DHM" sub="Dihydromyricetin extract" side="L" imageSrc="/images/ing-dhm.png"
                  tooltip={{ stat: "Clinically studied", headline: "Clears Acetaldehyde Faster", body: "Dihydromyricetin activates ALDH2 enzymes to break down alcohol's toxic byproduct faster, reducing the morning-after effect before it starts." }} />
              </motion.div>
            </div>
          </div>
        </div>

        {/* ══ RIGHT PANEL ══════════════════════════════════ */}
        <div
          className="absolute top-0 bottom-0 z-20 flex flex-col justify-center"
          style={{ right: 0, width: "38%", padding: "0 4% 0 2.5%" }}
        >
          {/* Phase 1 — Steps (right: 02, 04) */}
          <div className="absolute inset-0" style={{ padding: "0 5%", pointerEvents: "none" }}>
            <div className="absolute" style={{ top: "28%", right: "5%" }}>
              <motion.div style={{ opacity: s2Op, y: s2Y }} className="text-right">
                <StepCard num="02" title="60B Probiotics Activate" body="Live cultures colonize your gut wall — the barrier alcohol erodes first." />
              </motion.div>
            </div>
            <div className="absolute" style={{ top: "56%", right: "5%" }}>
              <motion.div style={{ opacity: s4Op, y: s4Y }} className="text-right">
                <StepCard num="04" title="Wake Up Sharp" body="Electrolytes rehydrate you at the cellular level overnight. Show up for the morning." />
              </motion.div>
            </div>
          </div>

          {/* Phase 2 — Ingredients (right: Vitamin B3, Electrolytes) */}
          <div className="absolute inset-0" style={{ padding: "0 5%", pointerEvents: "none" }}>
            <div className="absolute" style={{ top: "36%", right: "18%" }}>
              <motion.div style={{ opacity: i4Op, y: i4Y, pointerEvents: phase === 2 ? "auto" : "none" }} className="flex justify-end">
                <IngCallout name="Vitamin B3" sub="NAD+ cellular energy" side="R" iconType="lightning"
                  tooltip={{ stat: "NAD+ precursor", headline: "Restores Cellular Energy", body: "Alcohol depletes NAD+, the fuel every energy-producing cell runs on. B3 replenishes it overnight so your mitochondria fire at full capacity by morning." }} />
              </motion.div>
            </div>
            <div className="absolute" style={{ top: "59%", right: "18%" }}>
              <motion.div style={{ opacity: i5Op, y: i5Y, pointerEvents: phase === 2 ? "auto" : "none" }} className="flex justify-end">
                <IngCallout name="Electrolyte Complex" sub="Sodium · Potassium · Magnesium" side="R" imageSrc="/images/ing-electrolyte.png"
                  tooltip={{ stat: "3 key minerals", headline: "Rehydrates at Cell Level", body: "Alcohol suppresses ADH, flushing sodium, potassium and magnesium from your cells. This trio restores osmotic balance before dehydration sets in." }} />
              </motion.div>
            </div>
          </div>
        </div>

        {/* ══ TOP BAR — Phase labels ════════════════════════ */}
        <div className="absolute top-0 left-0 right-0 z-30 flex justify-center pt-28 pointer-events-none">
          <motion.div style={{ opacity: p1LblOp, y: p1LblY }} className="absolute">
            <span className="font-body font-semibold uppercase tracking-[0.22em]" style={{ color: "#C9A227", fontSize: "0.78rem" }}>
              How It Works
            </span>
          </motion.div>
          <motion.div style={{ opacity: p2LblOp, y: p2LblY }} className="absolute">
            <span className="font-body font-semibold uppercase tracking-[0.22em]" style={{ color: "#A855F7", fontSize: "0.78rem" }}>
              What&apos;s Inside
            </span>
          </motion.div>
          <motion.div style={{ opacity: p3LblOp, y: p3LblY }} className="absolute">
            <span className="font-body font-semibold uppercase tracking-[0.22em]" style={{ color: "#C9A227", fontSize: "0.78rem" }}>
              Clinically Formulated
            </span>
          </motion.div>
        </div>

        {/* ══ BOTTOM BAR ════════════════════════════════════ */}
        <div className="absolute bottom-0 left-0 right-0 z-30 pb-10 pointer-events-none">
          {/* Trust badges — Phase 3 */}
          <motion.div style={{ opacity: p3LblOp }} className="flex justify-center gap-5 md:gap-8 flex-wrap px-6 mb-4">
            {[
              { opacity: t1Op, stat: "60B CFU", sub: "Live probiotics" },
              { opacity: t2Op, stat: "GMP", sub: "USA-certified" },
              { opacity: t3Op, stat: "Yale", sub: "Doctor-advised" },
              { opacity: t4Op, stat: "3rd-Party", sub: "Every batch tested" },
            ].map((item) => (
              <motion.div key={item.stat} style={{ opacity: item.opacity }} className="text-center">
                <p className="font-display font-bold text-white" style={{ fontSize: "1.2rem" }}>{item.stat}</p>
                <p className="text-white/40 font-body uppercase tracking-wider" style={{ fontSize: "0.72rem" }}>{item.sub}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll hint line — Phase 0 */}
          <motion.div style={{ opacity: p0Op }} className="flex justify-center">
            <span className="text-white/20 font-body text-xs uppercase tracking-[0.2em]">Scroll to explore</span>
          </motion.div>

          {/* Scroll indicator — Phase 0 */}
          <motion.div
            style={{ opacity: p0Op }}
            className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2 pointer-events-none"
          >
            <span className="text-white/25 font-body text-xs uppercase tracking-widest" style={{ writingMode: "vertical-rl" }}>
              Scroll
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-white/25 to-transparent mt-1" />
          </motion.div>
        </div>

        {/* ══ PHASE 4: Landing CTA ═════════════════════════ */}
        <motion.div
          style={{ opacity: p4Op, y: p4Y, pointerEvents: "none" }}
          className="absolute z-30 left-0 top-0 bottom-0 flex flex-col justify-center"
        >
          <div style={{ padding: "0 4% 0 6%" }}>
            <span
              className="inline-block text-xs font-body font-semibold uppercase tracking-[0.18em] px-3 py-1.5 rounded-full mb-5 w-fit"
              style={{
                background: "rgba(201,162,39,0.12)",
                border: "1px solid rgba(201,162,39,0.3)",
                color: "#C9A227",
              }}
            >
              Ready to Ship
            </span>
            <h2
              className="font-display font-black text-white leading-[0.92] mb-5"
              style={{ fontSize: "clamp(2rem, 4vw, 4rem)", letterSpacing: "-0.03em" }}
            >
              Pick Your
              <br />
              <span className="gold-text">Pack.</span>
            </h2>
            <p className="text-white/50 font-body mb-7" style={{ lineHeight: 1.75, maxWidth: "340px", fontSize: "0.92rem" }}>
              Trial, Weekend, or Champion packs. Subscribe and save 17%.
              30-day money-back guarantee.
            </p>
            <a
              href="#packs"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-body font-bold text-midnight text-sm transition-all duration-200 hover:scale-[1.03]"
              style={{ backgroundColor: "#C9A227", color: "#0C0719", pointerEvents: "auto" }}
            >
              Shop Now
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 16 16">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>
        </motion.div>

        {/* ── Phase dots (right edge) ──────────────────── */}
        <div className="absolute right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <PhaseDot key={i} active={phase} idx={i} />
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
