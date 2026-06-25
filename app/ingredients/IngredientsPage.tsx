"use client";

import { useState } from "react";
import Link from "next/link";

const ingredients = [
  {
    id: "probiotics",
    name: "60B Live CFU Probiotics",
    badge: "Gut Armor",
    color: "#8B3FD8",
    stat: "60B",
    statLabel: "CFU count",
    tagline: "Seals the gut wall before alcohol tears it down.",
    description:
      "A 10-strain consortium at 60 billion colony-forming units — the highest CFU count in the pre-drink category. Alcohol erodes intestinal permeability (\"leaky gut\"), allowing toxins to flood into the bloodstream and drive systemic inflammation. These strains colonise the gut lining proactively, reinforcing the barrier before the first sip lands.",
    detail: "10 studied strains including Lactobacillus rhamnosus and Bifidobacterium longum",
    scienceLine: "400+ studies on gut-liver axis and alcohol permeability",
    icon: (
      <svg width="36" height="36" viewBox="0 0 30 30" fill="none">
        <ellipse cx="15" cy="7" rx="5.5" ry="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="15" cy="7" r="1.3" fill="currentColor"/>
        <ellipse cx="8.5" cy="21" rx="5.5" ry="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="8.5" cy="21" r="1.3" fill="currentColor"/>
        <ellipse cx="21.5" cy="21" rx="5.5" ry="3.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="21.5" cy="21" r="1.3" fill="currentColor"/>
      </svg>
    ),
    bullets: [
      "10 clinically-studied Lactobacillus & Bifidobacterium strains",
      "Colonises gut lining before alcohol causes permeability damage",
      "Highest CFU dose in the pre-drink supplement category",
      "Refrigeration-free shelf stability via microencapsulation",
    ],
  },
  {
    id: "milk-thistle",
    name: "Milk Thistle (Silymarin)",
    badge: "Liver Shield",
    color: "#C9A227",
    stat: "400+",
    statLabel: "peer-reviewed studies",
    tagline: "The most-studied liver protectant in clinical medicine.",
    description:
      "Silymarin — the active flavonoid complex in Milk Thistle — is one of the most extensively researched hepatoprotective compounds in clinical science. It works through three mechanisms: neutralising reactive oxygen species, blocking toxin uptake at hepatocyte receptor sites, and stimulating liver cell regeneration. Standardised to 80% silymarin, the clinically active fraction used in published trials.",
    detail: "Standardized to 80% silymarin extract — the clinically active fraction",
    scienceLine: "Shown to reduce ALT/AST liver enzyme elevations in human trials",
    icon: (
      <svg width="36" height="36" viewBox="0 0 30 30" fill="none">
        <path d="M15 28 L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M15 21 C9 17 4 19 6 25 C8 29 13 27 15 24" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M15 16 C21 12 26 14 24 20 C22 24 17 22 15 19" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <circle cx="15" cy="7" r="4" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
    bullets: [
      "Standardised to 80% silymarin — not a raw herbal extract",
      "Blocks toxin uptake directly at hepatocyte receptor sites",
      "Reduces liver enzyme (ALT/AST) elevations in clinical trials",
      "Stimulates hepatocyte regeneration via protein synthesis pathways",
    ],
  },
  {
    id: "dhm",
    name: "DHM (Dihydromyricetin)",
    badge: "Enzyme Booster",
    color: "#E07820",
    stat: "2×",
    statLabel: "faster acetaldehyde clearance",
    tagline: "The only compound that accelerates alcohol's toxic breakdown.",
    description:
      "Dihydromyricetin — extracted from the Japanese Raisin Tree (Hovenia dulcis) — is the only compound shown in controlled human trials to upregulate alcohol dehydrogenase (ADH) and aldehyde dehydrogenase (ALDH2) activity simultaneously. These are the two enzymes responsible for breaking down alcohol and its primary toxic metabolite, acetaldehyde. Less acetaldehyde means less inflammation, less nausea, and a sharper morning.",
    detail: "Extracted from Hovenia dulcis at 98% purity",
    scienceLine: "UCLA and USC clinical research confirmed ADH/ALDH2 upregulation",
    icon: (
      <svg width="36" height="36" viewBox="0 0 30 30" fill="none">
        <path d="M15 4 C15 4 6 15 6 20 A9 9 0 0 0 24 20 C24 15 15 4 15 4 Z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M11.5 20 L18.5 20 M15 17 L15 23" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    bullets: [
      "Upregulates both ADH and ALDH2 — the alcohol breakdown enzymes",
      "Reduces acetaldehyde (the true hangover compound) build-up",
      "Derived from Hovenia dulcis at 98% extract purity",
      "Confirmed in UCLA and USC controlled clinical trials",
    ],
  },
  {
    id: "vitamin-b3",
    name: "Niacin (Vitamin B3)",
    badge: "Energy Replenisher",
    color: "#5A23A0",
    stat: "NAD+",
    statLabel: "cellular energy restored",
    tagline: "Replenishes the fuel every cell needs to function.",
    description:
      "Alcohol metabolism aggressively depletes NAD+ — nicotinamide adenine dinucleotide — the coenzyme that powers energy production in every mitochondrion in your body. Without adequate NAD+, cells cannot efficiently run the citric acid cycle, disrupting energy output at the cellular level. Niacin (Vitamin B3), as nicotinamide riboside, is the most direct and bioavailable precursor for NAD+ replenishment.",
    detail: "As nicotinamide riboside — the bioavailable form",
    scienceLine: "NAD+ depletion from alcohol well-established in metabolic literature",
    icon: (
      <svg width="36" height="36" viewBox="0 0 30 30" fill="none">
        <path d="M18 3 L10 16 L15.5 16 L12 27 L22 13 L16.5 13 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
    bullets: [
      "Replenishes NAD+ — depleted by alcohol metabolism",
      "Delivered as nicotinamide riboside for direct cellular uptake",
      "Supports mitochondrial energy output through the Krebs cycle",
      "Works synergistically with DHM for overnight recovery",
    ],
  },
  {
    id: "electrolytes",
    name: "Electrolyte Complex",
    badge: "Hydration Matrix",
    color: "#2E8B8B",
    stat: "4",
    statLabel: "key electrolytes",
    tagline: "Cellular rehydration you actually feel.",
    description:
      "Alcohol suppresses antidiuretic hormone (ADH), causing the kidneys to flush out electrolytes at an accelerated rate. Drinking water alone doesn't fix this — true rehydration requires restoring osmotic balance at the cellular level with the correct electrolyte ratios. Our blend of Sodium, Potassium, Magnesium, and Phosphorus replaces exactly the minerals lost through alcohol-induced diuresis, before dehydration sets in.",
    detail: "Sodium · Potassium · Magnesium · Phosphorus",
    scienceLine: "Targets ADH-suppression diuresis mechanism specifically",
    icon: (
      <svg width="36" height="36" viewBox="0 0 30 30" fill="none">
        <path d="M8 4h14l2 8H6L8 4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
        <path d="M6 12l2 14h14l2-14" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
        <path d="M12 18h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
      </svg>
    ),
    bullets: [
      "Sodium — restores extracellular fluid osmolarity",
      "Potassium — corrects intracellular electrical gradients",
      "Magnesium — prevents muscle cramping and supports sleep",
      "Phosphorus — supports ATP energy regeneration overnight",
    ],
  },
];

export default function IngredientsPage() {
  const [active, setActive] = useState(0);
  const ing = ingredients[active];

  return (
    <div style={{ background: "#0C0719", minHeight: "100vh", color: "#fff" }}>

      {/* ── Page Hero ────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #1A0840 0%, #0C0719 100%)",
          paddingTop: "clamp(6rem, 14vw, 9rem)",
          paddingBottom: "clamp(3rem, 6vw, 5rem)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 70% at 50% 0%, rgba(138,63,216,0.18) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center gap-2 font-body text-xs text-white/30 mb-6">
            <Link href="/" className="hover:text-white/60 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white/55">Ingredients</span>
          </nav>

          <span
            className="inline-block text-xs font-body font-semibold uppercase tracking-[0.2em] mb-5 px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(138,63,216,0.15)",
              border: "1px solid rgba(138,63,216,0.3)",
              color: "#8B3FD8",
            }}
          >
            What&apos;s Inside
          </span>

          <h1
            className="font-display font-black text-white mb-5"
            style={{
              fontSize: "clamp(2.2rem, 6vw, 4rem)",
              letterSpacing: "-0.03em",
              lineHeight: 1.0,
            }}
          >
            The 5 Active Weapons
            <br />
            <span className="gold-text">in Every Shot</span>
          </h1>

          <p
            className="text-white/50 font-body max-w-xl mx-auto"
            style={{ fontSize: "clamp(0.9rem, 2vw, 1.05rem)", lineHeight: 1.75 }}
          >
            No fillers, no marketing ingredients. Every compound in Healthy Liver
            is dosed at clinically relevant levels and included for a specific,
            measurable reason.
          </p>
        </div>
      </section>

      {/* ── Interactive Ingredient Explorer ─────────── */}
      <section
        className="py-16"
        style={{ background: "linear-gradient(180deg, #0C0719 0%, #130A22 50%, #0C0719 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6">

          {/* Mobile: stacked tab pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-6 lg:hidden scrollbar-hide"
            style={{ scrollbarWidth: "none" }}>
            {ingredients.map((item, i) => (
              <button
                key={item.id}
                onClick={() => setActive(i)}
                className="shrink-0 px-4 py-2 rounded-full text-xs font-body font-semibold transition-all duration-200 whitespace-nowrap"
                style={{
                  background: active === i ? item.color : "rgba(255,255,255,0.06)",
                  color: active === i ? "#fff" : "rgba(255,255,255,0.5)",
                  border: active === i ? "1px solid transparent" : "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {item.badge}
              </button>
            ))}
          </div>

          {/* Desktop: sidebar + detail */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

            {/* Sidebar tabs — desktop only */}
            <div className="hidden lg:flex lg:col-span-2 flex-col gap-2">
              {ingredients.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setActive(i)}
                  className="text-left p-5 rounded-xl transition-all duration-200 group"
                  style={{
                    background: active === i
                      ? `linear-gradient(135deg, ${item.color}22, ${item.color}10)`
                      : "rgba(255,255,255,0.03)",
                    border: active === i
                      ? `1px solid ${item.color}50`
                      : "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className="text-xs font-body font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                      style={{
                        background: active === i ? `${item.color}30` : "rgba(255,255,255,0.06)",
                        color: active === i ? item.color : "rgba(255,255,255,0.4)",
                      }}
                    >
                      {item.badge}
                    </span>
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`w-4 h-4 transition-transform duration-200 ${active === i ? "rotate-90" : ""}`}
                      style={{ color: active === i ? item.color : "rgba(255,255,255,0.2)" }}
                    >
                      <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <p className="font-display font-semibold text-sm" style={{ color: active === i ? "#fff" : "rgba(255,255,255,0.5)" }}>
                    {item.name}
                  </p>
                </button>
              ))}
            </div>

            {/* Detail panel */}
            <div
              key={ing.id}
              className="lg:col-span-3 rounded-2xl p-6 sm:p-8 flex flex-col"
              style={{
                background: `linear-gradient(135deg, ${ing.color}18, ${ing.color}08, rgba(255,255,255,0.02))`,
                border: `1px solid ${ing.color}30`,
                minHeight: "clamp(320px, 40vw, 480px)",
              }}
            >
              {/* Icon + badge */}
              <div className="flex items-start gap-4 mb-5">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: `${ing.color}25`, color: ing.color, border: `1px solid ${ing.color}30` }}
                >
                  {ing.icon}
                </div>
                <div>
                  <span
                    className="inline-block text-xs font-body font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-2"
                    style={{ background: `${ing.color}25`, border: `1px solid ${ing.color}40`, color: ing.color }}
                  >
                    {ing.badge}
                  </span>
                  <h2
                    className="font-display font-bold text-white leading-tight"
                    style={{ fontSize: "clamp(1.15rem, 2.5vw, 1.5rem)", letterSpacing: "-0.02em" }}
                  >
                    {ing.name}
                  </h2>
                  <p className="text-white/45 font-body text-sm mt-0.5 italic">{ing.tagline}</p>
                </div>
              </div>

              <p
                className="text-white/60 font-body mb-5"
                style={{ lineHeight: 1.75, fontSize: "clamp(0.85rem, 1.5vw, 0.96rem)" }}
              >
                {ing.description}
              </p>

              {/* Bullet points */}
              <ul className="flex flex-col gap-2 mb-5">
                {ing.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <div
                      className="mt-1 w-4 h-4 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: `${ing.color}20`, border: `1px solid ${ing.color}35` }}
                    >
                      <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2 2L8 2" stroke={ing.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <span className="text-white/55 font-body text-sm" style={{ lineHeight: 1.6 }}>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Science footnote */}
              <p className="text-white/25 font-body text-xs italic mb-auto">{ing.detail}</p>

              {/* Stat */}
              <div className="mt-6 pt-5 flex items-end gap-3" style={{ borderTop: `1px solid ${ing.color}20` }}>
                <span
                  className="font-display font-extrabold leading-none"
                  style={{ fontSize: "clamp(2.8rem, 6vw, 3.5rem)", color: ing.color, textShadow: `0 0 40px ${ing.color}60` }}
                >
                  {ing.stat}
                </span>
                <span className="text-white/40 font-body text-sm pb-1">{ing.statLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── All 5 Ingredient Cards ───────────────────── */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)", letterSpacing: "-0.03em" }}
          >
            The Full Formula at a Glance
          </h2>
          <p className="text-white/40 font-body text-sm mt-2">
            Every ingredient, every mechanism — one shot.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ingredients.map((item, i) => (
            <button
              key={item.id}
              onClick={() => {
                setActive(i);
                document.querySelector(".ingredient-explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="text-left rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5 group"
              style={{
                background: `linear-gradient(135deg, ${item.color}12, ${item.color}06)`,
                border: `1px solid ${item.color}28`,
              }}
            >
              <div className="flex items-start gap-4 mb-3">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${item.color}22`, color: item.color }}
                >
                  {item.icon}
                </div>
                <div>
                  <span
                    className="inline-block text-xs font-body font-bold px-2 py-0.5 rounded-full mb-1"
                    style={{ background: `${item.color}20`, color: item.color }}
                  >
                    {item.badge}
                  </span>
                  <p className="font-display font-semibold text-white text-sm leading-tight">{item.name}</p>
                </div>
              </div>

              <p className="text-white/50 font-body text-xs mb-4" style={{ lineHeight: 1.7 }}>
                {item.tagline}
              </p>

              <div className="flex items-baseline gap-2">
                <span className="font-display font-extrabold" style={{ fontSize: "1.8rem", color: item.color }}>
                  {item.stat}
                </span>
                <span className="text-white/30 font-body text-xs">{item.statLabel}</span>
              </div>

              <div className="flex items-center gap-1 mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <span className="text-xs font-body" style={{ color: item.color }}>Read more</span>
                <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke={item.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── Science credibility strip ────────────────── */}
      <section
        className="py-12"
        style={{ background: "linear-gradient(180deg, #0C0719 0%, #130A22 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { stat: "60B", label: "Live CFU", sub: "Highest dose in category" },
              { stat: "80%", label: "Silymarin", sub: "Standardised extract" },
              { stat: "400+", label: "Studies", sub: "On our core ingredients" },
              { stat: "GMP", label: "Certified", sub: "USA manufacturing" },
            ].map((item) => (
              <div
                key={item.label}
                className="text-center rounded-2xl p-5"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <p
                  className="font-display font-extrabold mb-1"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", color: "#C9A227", letterSpacing: "-0.03em" }}
                >
                  {item.stat}
                </p>
                <p className="font-display font-semibold text-white text-sm">{item.label}</p>
                <p className="text-white/35 font-body text-xs mt-1">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section className="py-16 text-center px-6">
        <p className="text-white/35 font-body text-sm uppercase tracking-[0.2em] mb-3">Ready to try it</p>
        <h2
          className="font-display font-bold text-white mb-6"
          style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", letterSpacing: "-0.03em" }}
        >
          5 Ingredients.
          <br />
          <span className="gold-text">One 2oz Shot.</span>
        </h2>
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          <Link
            href="/#packs"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-body font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
            style={{ background: "#E07820", color: "#fff", fontSize: "1rem" }}
          >
            Pick Your Pack
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <Link
            href="/products/12-pack"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-body font-semibold transition-all duration-200 hover:bg-white/10"
            style={{ border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.65)", fontSize: "0.95rem" }}
          >
            Shop The Champion (12-Pack)
          </Link>
        </div>
      </section>

    </div>
  );
}
