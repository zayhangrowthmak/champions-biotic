"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Highlight = { stat: string; label: string; sub: string };
type ProductData = {
  slug: string;
  name: string;
  tag: string;
  tagColor: string;
  subtitle: string;
  description: string;
  price: string;
  priceNote: string;
  originalPrice: string;
  savingLabel: string;
  shots: number;
  image: string;
  images: string[];
  benefits: string[];
  highlights: Highlight[];
  relatedSlugs: string[];
  isBundle?: boolean;
};

const ingredients = [
  {
    name: "60B Live CFU Probiotics",
    stat: "60B CFU",
    body: "10 clinically-studied strains colonise the gut wall before alcohol erodes it — maintaining the barrier that keeps toxins from crossing into your bloodstream.",
    color: "#8B3FD8",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 30" fill="none">
        <ellipse cx="15" cy="7" rx="5.5" ry="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="15" cy="7" r="1.3" fill="currentColor"/>
        <ellipse cx="8.5" cy="21" rx="5.5" ry="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="8.5" cy="21" r="1.3" fill="currentColor"/>
        <ellipse cx="21.5" cy="21" rx="5.5" ry="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="21.5" cy="21" r="1.3" fill="currentColor"/>
      </svg>
    ),
  },
  {
    name: "Milk Thistle (80% Silymarin)",
    stat: "400+ studies",
    body: "Silymarin neutralises free radicals and blocks toxin uptake in hepatocytes — standardised to 80%, the clinically active fraction used in research.",
    color: "#C9A227",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 30" fill="none">
        <path d="M15 28 L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M15 21 C9 17 4 19 6 25 C8 29 13 27 15 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M15 16 C21 12 26 14 24 20 C22 24 17 22 15 19" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <circle cx="15" cy="7" r="4" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    name: "DHM (Dihydromyricetin)",
    stat: "2× faster",
    body: "The only compound shown in human trials to accelerate alcohol dehydrogenase activity — breaking down acetaldehyde, the toxic metabolite behind morning-after effects.",
    color: "#E07820",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 30" fill="none">
        <path d="M15 4 C15 4 6 15 6 20 A9 9 0 0 0 24 20 C24 15 15 4 15 4 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M11.5 20 L18.5 20 M15 17 L15 23" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    name: "Vitamin B3 (Niacin)",
    stat: "NAD+ restored",
    body: "Alcohol depletes NAD+ — the cellular energy currency. B3 replenishes it overnight so your mitochondria fire at full capacity by morning.",
    color: "#5A23A0",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 30" fill="none">
        <path d="M18 3 L10 16 L15.5 16 L12 27 L22 13 L16.5 13 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
  },
  {
    name: "Electrolyte Complex",
    stat: "4 minerals",
    body: "Sodium, Potassium, Magnesium, Phosphorus — the four minerals alcohol depletes fastest. Osmotic balance restored at the cellular level before dehydration sets in.",
    color: "#2E8B8B",
    icon: (
      <svg width="22" height="22" viewBox="0 0 30 30" fill="none">
        <path d="M8 4h14l2 8H6L8 4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
        <path d="M6 12l2 14h14l2-14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
        <path d="M12 18h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const reviews = [
  { name: "Jake M.", stars: 5, text: "Used this before a bachelor party. Woke up 6am ready to golf. The guys who didn't take it were still in bed at noon.", verified: true },
  { name: "Sara T.", stars: 5, text: "I'm a lightweight and always felt terrible the next day. This genuinely changed my social life. I buy the 12-pack now.", verified: true },
  { name: "Chris R.", stars: 5, text: "The science checks out. DHM has solid research behind it. Glad someone finally made a product that doesn't taste like cough syrup.", verified: true },
];

export default function ProductPage({
  product,
  related,
}: {
  product: ProductData;
  related: ProductData[];
}) {
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [subscribe, setSubscribe] = useState(false);

  const displayPrice = subscribe
    ? `$${(parseFloat(product.price.replace("$", "")) * 0.83).toFixed(2)}`
    : product.price;

  return (
    <div style={{ background: "#0C0719", minHeight: "100vh", color: "#fff" }}>

      {/* ── Breadcrumb ─────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-4">
        <nav className="flex items-center gap-2 font-body text-sm text-white/35">
          <Link href="/" className="hover:text-white/70 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/#packs" className="hover:text-white/70 transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-white/60">{product.name}</span>
        </nav>
      </div>

      {/* ══ HERO SECTION ═══════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* Left — Product image */}
          <div className="lg:sticky lg:top-24">
            {/* Main image */}
            <div
              className="relative rounded-3xl overflow-hidden flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(90,35,160,0.2) 0%, rgba(12,7,25,0.6) 100%)",
                border: "1px solid rgba(138,63,216,0.2)",
                minHeight: "clamp(280px, 50vw, 460px)",
              }}
            >
              {/* Glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(circle at 50% 60%, rgba(138,63,216,0.28) 0%, transparent 65%)",
                }}
              />

              {product.isBundle ? (
                /* Bundle: two images side by side */
                <div className="relative z-10 flex items-end justify-center gap-4 px-8 py-12">
                  <div style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.7))" }}>
                    <Image
                      src="/images/pack-6.png"
                      alt="6-pack"
                      width={280}
                      height={320}
                      unoptimized
                      style={{ maxHeight: "280px", width: "auto" }}
                    />
                  </div>
                  <div style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.7))" }}>
                    <Image
                      src="/images/pack-12.png"
                      alt="12-pack"
                      width={280}
                      height={320}
                      unoptimized
                      style={{ maxHeight: "320px", width: "auto" }}
                    />
                  </div>
                </div>
              ) : (
                <div
                  className="relative z-10 py-12"
                  style={{ filter: "drop-shadow(0 24px 48px rgba(0,0,0,0.75))" }}
                >
                  <Image
                    src={product.images[activeImg]}
                    alt={product.name}
                    width={320}
                    height={400}
                    unoptimized
                    style={{ maxHeight: "380px", width: "auto" }}
                  />
                </div>
              )}
            </div>

            {/* Thumbnail strip */}
            {!product.isBundle && (
              <div className="flex gap-3 mt-4">
                {product.images.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className="rounded-xl overflow-hidden transition-all duration-200"
                    style={{
                      width: "72px",
                      height: "72px",
                      border: activeImg === i
                        ? "2px solid #C9A227"
                        : "2px solid rgba(255,255,255,0.08)",
                      background: "rgba(255,255,255,0.03)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "6px",
                    }}
                  >
                    <Image src={src} alt="" width={60} height={60} unoptimized style={{ objectFit: "contain", maxHeight: "56px", width: "auto" }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right — Product details */}
          <div className="flex flex-col gap-6">

            {/* Tag + name */}
            <div>
              <span
                className="inline-block text-xs font-body font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full mb-3"
                style={{ background: `${product.tagColor}22`, border: `1px solid ${product.tagColor}50`, color: product.tagColor }}
              >
                {product.tag}
              </span>
              <h1
                className="font-display font-black text-white leading-tight mb-1"
                style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em" }}
              >
                {product.name}
              </h1>
              <p className="text-white/40 font-body text-sm uppercase tracking-widest">
                {product.subtitle} · Healthy Liver Shot
              </p>
            </div>

            {/* Stars */}
            <div className="flex items-center gap-2">
              {[1,2,3,4,5].map(i => (
                <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#C9A227">
                  <path d="M8 1l1.8 3.6 4 .6-2.9 2.8.7 4L8 10l-3.6 1.9.7-4L2.2 5.2l4-.6L8 1z"/>
                </svg>
              ))}
              <span className="text-white/50 font-body text-sm ml-1">4.8 · 2,400+ reviews</span>
            </div>

            {/* Price */}
            <div
              className="rounded-2xl p-5"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {/* One-time vs subscribe toggle */}
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => setSubscribe(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-body font-semibold transition-all duration-200"
                  style={{
                    background: !subscribe ? "rgba(138,63,216,0.25)" : "transparent",
                    border: !subscribe ? "1px solid rgba(138,63,216,0.5)" : "1px solid rgba(255,255,255,0.08)",
                    color: !subscribe ? "#fff" : "rgba(255,255,255,0.45)",
                  }}
                >
                  One-Time
                </button>
                <button
                  onClick={() => setSubscribe(true)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-body font-semibold transition-all duration-200 relative"
                  style={{
                    background: subscribe ? "rgba(201,162,39,0.2)" : "transparent",
                    border: subscribe ? "1px solid rgba(201,162,39,0.5)" : "1px solid rgba(255,255,255,0.08)",
                    color: subscribe ? "#C9A227" : "rgba(255,255,255,0.45)",
                  }}
                >
                  Subscribe &amp; Save 17%
                </button>
              </div>

              <div className="flex items-baseline gap-3 mb-1">
                <span
                  className="font-display font-extrabold text-white"
                  style={{ fontSize: "2.5rem" }}
                >
                  {displayPrice}
                </span>
                <span className="text-white/35 font-body text-sm line-through">{product.originalPrice}</span>
                <span
                  className="text-xs font-body font-bold px-2 py-0.5 rounded-full"
                  style={{ background: "rgba(201,162,39,0.15)", color: "#C9A227" }}
                >
                  {product.savingLabel}
                </span>
              </div>
              <p className="text-white/35 font-body text-xs">{product.priceNote} · {product.shots} shots total</p>
            </div>

            {/* Key benefits */}
            <ul className="flex flex-col gap-2.5">
              {product.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-white/70 font-body text-sm">
                  <div
                    className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "rgba(201,162,39,0.15)", border: "1px solid rgba(201,162,39,0.3)" }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2 2L8 2" stroke="#C9A227" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  {b}
                </li>
              ))}
            </ul>

            {/* Quantity + CTA */}
            <div className="flex items-center gap-3">
              <div
                className="flex items-center rounded-xl overflow-hidden"
                style={{ border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.03)" }}
              >
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-11 h-11 text-white/60 hover:text-white transition-colors text-lg font-bold"
                >
                  −
                </button>
                <span className="w-8 text-center font-display font-bold text-white text-sm">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="w-11 h-11 text-white/60 hover:text-white transition-colors text-lg font-bold"
                >
                  +
                </button>
              </div>
              <button
                className="flex-1 py-3.5 rounded-xl font-body font-bold text-sm transition-all duration-200 hover:scale-[1.02] hover:opacity-95"
                style={{ background: "#E07820", color: "#fff" }}
              >
                Add to Cart — {displayPrice}
              </button>
            </div>

            {/* Better Morning Guarantee badge */}
            <div
              className="flex items-center gap-4 rounded-2xl p-4"
              style={{
                background: "linear-gradient(135deg, rgba(201,162,39,0.10) 0%, rgba(201,162,39,0.04) 100%)",
                border: "1px solid rgba(201,162,39,0.35)",
                boxShadow: "0 0 24px rgba(201,162,39,0.08), inset 0 1px 0 rgba(201,162,39,0.15)",
              }}
            >
              {/* Green shield icon */}
              <div className="shrink-0">
                <svg width="48" height="52" viewBox="0 0 48 52" fill="none">
                  <path d="M24 2L4 10v16c0 13 8.5 21.5 20 25 11.5-3.5 20-12 20-25V10L24 2z"
                    fill="url(#shieldGrad)" stroke="rgba(201,162,39,0.6)" strokeWidth="1.5"/>
                  <defs>
                    <linearGradient id="shieldGrad" x1="24" y1="2" x2="24" y2="52" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3DB546"/>
                      <stop offset="100%" stopColor="#228B2C"/>
                    </linearGradient>
                  </defs>
                  <path d="M15 26l6 6 12-13" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="font-display font-bold text-white text-sm leading-tight">
                  Better Morning Guarantee™
                </p>
                <p className="text-white/55 font-body mt-0.5" style={{ fontSize: "0.78rem", lineHeight: 1.5 }}>
                  Try Healthy Liver risk-free. If you&apos;re not satisfied, we&apos;ll refund your order.
                </p>
              </div>
            </div>

            {/* Trust icon strip */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              {[
                {
                  label: "Same Day\nShipping",
                  icon: (
                    <svg width="26" height="22" viewBox="0 0 32 26" fill="none">
                      <rect x="1" y="6" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.6"/>
                      <path d="M21 10h5l4 5v5h-9V10z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
                      <circle cx="8" cy="22" r="3" stroke="currentColor" strokeWidth="1.6"/>
                      <circle cx="25" cy="22" r="3" stroke="currentColor" strokeWidth="1.6"/>
                      <path d="M3 10H1M3 13H0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: "Free\nShipping",
                  icon: (
                    <svg width="26" height="24" viewBox="0 0 28 26" fill="none">
                      <path d="M14 2L2 9v7l12 7 12-7V9L14 2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
                      <path d="M2 9l12 7 12-7" stroke="currentColor" strokeWidth="1.6"/>
                      <path d="M14 16v8" stroke="currentColor" strokeWidth="1.6"/>
                      <path d="M14 2v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                      <path d="M11 4l3-2 3 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
                {
                  label: "Easy\nReturns",
                  icon: (
                    <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                      <path d="M5 14A9 9 0 1 0 14 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                      <path d="M14 1v8l-5-4 5-4z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" fill="none"/>
                      <rect x="10" y="11" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
                    </svg>
                  ),
                },
                {
                  label: "Secure\nPayment",
                  icon: (
                    <svg width="22" height="26" viewBox="0 0 22 28" fill="none">
                      <rect x="1" y="12" width="20" height="15" rx="3" stroke="currentColor" strokeWidth="1.6"/>
                      <path d="M6 12V8a5 5 0 0 1 10 0v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                      <circle cx="11" cy="19.5" r="2.5" stroke="currentColor" strokeWidth="1.4"/>
                      <path d="M11 22v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                    </svg>
                  ),
                },
                {
                  label: "Made\nin USA",
                  icon: (
                    <svg width="32" height="22" viewBox="0 0 32 22" fill="none">
                      <rect x="0.5" y="0.5" width="31" height="21" rx="2.5" stroke="currentColor" strokeWidth="1"/>
                      {/* Red stripes */}
                      {[0,2,4,6,8,10,12].map(i => (
                        <rect key={i} x="0" y={i * 1.5} width="32" height="1.5" fill="#B22234" opacity={i % 2 === 0 ? 1 : 0}/>
                      ))}
                      {/* White stripes */}
                      {[1,3,5,7,9,11].map(i => (
                        <rect key={i} x="0" y={i * 1.5} width="32" height="1.5" fill="#fff" opacity={i % 2 !== 0 ? 1 : 0}/>
                      ))}
                      {/* Blue canton */}
                      <rect x="0" y="0" width="14" height="10.5" fill="#3C3B6E"/>
                      {/* Stars - simplified */}
                      {[2,6,10].map(cx => [2,5,8].map(cy => (
                        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.7" fill="#fff"/>
                      )))}
                      {[4,8].map(cx => [3.5,6.5,9.5].map(cy => (
                        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="0.7" fill="#fff"/>
                      )))}
                      <rect x="0.5" y="0.5" width="31" height="21" rx="2.5" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none"/>
                    </svg>
                  ),
                },
                {
                  label: "GMP\nCertified",
                  icon: (
                    <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
                      <path d="M12 2L2 6v9c0 7 4.5 11 10 13 5.5-2 10-6 10-13V6L12 2z"
                        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/>
                      <path d="M8 14l3 3 5-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-1.5 py-3 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <span style={{ color: "rgba(255,255,255,0.55)" }}>{item.icon}</span>
                  <span className="font-body font-semibold text-center text-white/45 whitespace-pre-line leading-tight"
                    style={{ fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Description */}
            <p
              className="text-white/50 font-body"
              style={{ lineHeight: 1.75, fontSize: "0.92rem", paddingTop: "4px" }}
            >
              {product.description}
            </p>
          </div>
        </div>
      </section>

      {/* ══ HIGHLIGHTS ═════════════════════════════════ */}
      <section
        className="py-16"
        style={{ background: "linear-gradient(180deg, #0C0719 0%, #130A22 50%, #0C0719 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {product.highlights.map((h) => (
              <div
                key={h.label}
                className="text-center rounded-2xl p-6"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <p
                  className="font-display font-extrabold mb-1"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)", color: "#C9A227", letterSpacing: "-0.03em" }}
                >
                  {h.stat}
                </p>
                <p className="font-display font-semibold text-white text-sm">{h.label}</p>
                <p className="text-white/35 font-body text-xs mt-1">{h.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHAT'S INSIDE ══════════════════════════════ */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span
            className="inline-block text-xs font-body font-semibold uppercase tracking-[0.2em] mb-4 px-3 py-1.5 rounded-full"
            style={{ background: "rgba(138,63,216,0.12)", border: "1px solid rgba(138,63,216,0.28)", color: "#8B3FD8" }}
          >
            The Formula
          </span>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", letterSpacing: "-0.03em" }}
          >
            What&apos;s Inside Every Shot
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ingredients.map((ing) => (
            <div
              key={ing.name}
              className="rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: `linear-gradient(135deg, ${ing.color}12, ${ing.color}06)`,
                border: `1px solid ${ing.color}28`,
              }}
            >
              <div className="flex items-start gap-4 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${ing.color}22`, color: ing.color }}
                >
                  {ing.icon}
                </div>
                <div>
                  <p className="font-display font-semibold text-white text-sm leading-tight">{ing.name}</p>
                  <span
                    className="inline-block text-xs font-body font-bold px-2 py-0.5 rounded-full mt-1"
                    style={{ background: `${ing.color}20`, color: ing.color }}
                  >
                    {ing.stat}
                  </span>
                </div>
              </div>
              <p className="text-white/50 font-body" style={{ fontSize: "0.82rem", lineHeight: 1.7 }}>
                {ing.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ HOW TO USE ══════════════════════════════════ */}
      <section
        className="py-16"
        style={{ background: "linear-gradient(180deg, #0C0719 0%, #130A22 100%)" }}
      >
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span
            className="inline-block text-xs font-body font-semibold uppercase tracking-[0.2em] mb-4 px-3 py-1.5 rounded-full"
            style={{ background: "rgba(201,162,39,0.1)", border: "1px solid rgba(201,162,39,0.25)", color: "#C9A227" }}
          >
            How to Use
          </span>
          <h2
            className="font-display font-bold text-white mb-12"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", letterSpacing: "-0.03em" }}
          >
            Three Steps. One Shot.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: "01", title: "Shake & Open", body: "Shake the 2oz bottle. Pull the cap. Take it straight — no mixing needed." },
              { step: "02", title: "30–60 Min Before", body: "Drink 30–60 minutes before your first alcoholic drink for best results." },
              { step: "03", title: "Wake Up Sharp", body: "Go to bed. Wake up. Notice the difference. Repeat as needed." },
            ].map((s) => (
              <div
                key={s.step}
                className="rounded-2xl p-7 text-left"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <div
                  className="font-display font-black mb-3"
                  style={{ fontSize: "2.8rem", color: "rgba(201,162,39,0.2)", lineHeight: 1 }}
                >
                  {s.step}
                </div>
                <h3 className="font-display font-bold text-white text-base mb-2">{s.title}</h3>
                <p className="text-white/50 font-body text-sm" style={{ lineHeight: 1.7 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ REVIEWS ════════════════════════════════════ */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", letterSpacing: "-0.03em" }}
          >
            What People Are Saying
          </h2>
          <p className="text-white/40 font-body text-sm mt-2">4.8/5 · 2,400+ verified reviews</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="rounded-2xl p-6"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div className="flex gap-0.5 mb-3">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} width="14" height="14" viewBox="0 0 16 16" fill="#C9A227">
                    <path d="M8 1l1.8 3.6 4 .6-2.9 2.8.7 4L8 10l-3.6 1.9.7-4L2.2 5.2l4-.6L8 1z"/>
                  </svg>
                ))}
              </div>
              <p className="text-white/65 font-body italic mb-4" style={{ fontSize: "0.88rem", lineHeight: 1.7 }}>
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <span className="font-display font-semibold text-white text-sm">{r.name}</span>
                {r.verified && (
                  <span className="text-xs font-body text-white/30 flex items-center gap-1">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M2 5l2 2L8 2" stroke="#C9A227" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Verified
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ RELATED PRODUCTS ════════════════════════════ */}
      <section
        className="py-16"
        style={{ background: "linear-gradient(180deg, #0C0719 0%, #130A22 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <h2
            className="font-display font-bold text-white mb-8 text-center"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)", letterSpacing: "-0.02em" }}
          >
            You Might Also Like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/products/${rel.slug}`}
                className="rounded-2xl p-6 flex items-center gap-5 group hover:-translate-y-1 transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", textDecoration: "none" }}
              >
                <div
                  className="rounded-xl overflow-hidden flex items-center justify-center shrink-0"
                  style={{ width: "72px", height: "72px", background: "rgba(138,63,216,0.12)" }}
                >
                  <Image
                    src={rel.image}
                    alt={rel.name}
                    width={60}
                    height={60}
                    unoptimized
                    style={{ maxHeight: "64px", width: "auto", objectFit: "contain" }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-white text-sm">{rel.name}</p>
                  <p className="text-white/40 font-body text-xs mt-0.5">{rel.subtitle}</p>
                  <p
                    className="font-display font-bold mt-1"
                    style={{ color: rel.tagColor, fontSize: "1rem" }}
                  >
                    {rel.price}
                  </p>
                </div>
                <svg className="w-4 h-4 text-white/25 group-hover:text-white/60 transition-colors shrink-0" fill="none" viewBox="0 0 16 16">
                  <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
