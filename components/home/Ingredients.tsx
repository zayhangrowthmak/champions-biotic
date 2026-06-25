"use client";

import { useState } from "react";

const ingredients = [
  {
    name: "60B Live CFU Probiotics",
    badge: "Gut Armor",
    color: "#8B3FD8",
    description:
      "A 10-strain consortium at 60 billion colony-forming units — the highest CFU count in the pre-drink category. Repairs alcohol-induced gut permeability (\"leaky gut\") before it starts.",
    stat: "60B",
    statLabel: "CFU count",
    detail: "10 studied strains including Lactobacillus rhamnosus and Bifidobacterium longum",
  },
  {
    name: "Milk Thistle (Silymarin)",
    badge: "Liver Shield",
    color: "#C9A227",
    description:
      "Silymarin — the active compound in Milk Thistle — has over 400 peer-reviewed studies confirming its hepatoprotective effects. It neutralizes free radicals produced during alcohol metabolism.",
    stat: "400+",
    statLabel: "peer-reviewed studies",
    detail: "Standardized to 80% silymarin extract, the clinically active fraction",
  },
  {
    name: "DHM (Dihydromyricetin)",
    badge: "Enzyme Booster",
    color: "#E07820",
    description:
      "Derived from the Japanese Raisin Tree, DHM is the only compound shown in human trials to accelerate alcohol dehydrogenase activity — breaking down acetaldehyde, the toxic metabolite behind morning misery.",
    stat: "2×",
    statLabel: "faster acetaldehyde clearance",
    detail: "Extracted from Hovenia dulcis at 98% purity",
  },
  {
    name: "Niacin (Vitamin B3)",
    badge: "Energy Replenisher",
    color: "#5A23A0",
    description:
      "Alcohol depletes NAD+ — the cellular energy currency. Niacin directly replenishes NAD+ levels, keeping your cells firing on all cylinders through the night and into the next morning.",
    stat: "NAD+",
    statLabel: "cellular energy restored",
    detail: "As nicotinamide riboside — the bioavailable form",
  },
  {
    name: "Electrolyte Complex",
    badge: "Hydration Matrix",
    color: "#2E1060",
    description:
      "A clinical blend of Sodium, Potassium, Magnesium, and Phosphorus — the four minerals alcohol depletes fastest. Cellular rehydration you actually feel.",
    stat: "4",
    statLabel: "key electrolytes",
    detail: "Sodium · Potassium · Magnesium · Phosphorus",
  },
];

export default function Ingredients() {
  const [active, setActive] = useState(0);
  const ing = ingredients[active];

  return (
    <section
      id="ingredients"
      className="section-pad relative"
      style={{
        background:
          "linear-gradient(180deg, #0C0719 0%, #130A22 50%, #0C0719 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-body font-semibold uppercase tracking-[0.2em] mb-4 px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(138,63,216,0.15)",
              border: "1px solid rgba(138,63,216,0.3)",
              color: "#8B3FD8",
            }}
          >
            What&apos;s Inside
          </span>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em" }}
          >
            The 5 Active Weapons
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Ingredient tabs */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            {ingredients.map((item, i) => (
              <button
                key={item.name}
                onClick={() => setActive(i)}
                className="text-left p-5 rounded-xl transition-all duration-200 group"
                style={{
                  background:
                    active === i
                      ? `linear-gradient(135deg, ${item.color}22, ${item.color}10)`
                      : "rgba(255,255,255,0.03)",
                  border:
                    active === i
                      ? `1px solid ${item.color}50`
                      : "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className="text-xs font-body font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full"
                    style={{
                      background:
                        active === i
                          ? `${item.color}30`
                          : "rgba(255,255,255,0.06)",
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
                <p
                  className="font-display font-semibold text-sm"
                  style={{ color: active === i ? "#fff" : "rgba(255,255,255,0.5)" }}
                >
                  {item.name}
                </p>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          <div
            key={ing.name}
            className="lg:col-span-3 rounded-2xl p-8 flex flex-col justify-between"
            style={{
              background: `linear-gradient(135deg, ${ing.color}18, ${ing.color}08, rgba(255,255,255,0.02))`,
              border: `1px solid ${ing.color}30`,
              minHeight: "320px",
            }}
          >
            <div>
              <span
                className="inline-block text-xs font-body font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5"
                style={{
                  background: `${ing.color}25`,
                  border: `1px solid ${ing.color}40`,
                  color: ing.color,
                }}
              >
                {ing.badge}
              </span>
              <h3
                className="font-display font-bold text-white mb-4"
                style={{ fontSize: "clamp(1.3rem, 2.5vw, 1.75rem)", letterSpacing: "-0.02em" }}
              >
                {ing.name}
              </h3>
              <p
                className="text-white/60 font-body mb-6"
                style={{ lineHeight: 1.75, fontSize: "0.95rem" }}
              >
                {ing.description}
              </p>
              <p
                className="text-white/35 font-body text-xs italic"
                style={{ lineHeight: 1.6 }}
              >
                {ing.detail}
              </p>
            </div>

            {/* Stat */}
            <div
              className="mt-8 pt-6 flex items-end gap-3"
              style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
            >
              <span
                className="font-display font-extrabold leading-none"
                style={{
                  fontSize: "3.5rem",
                  color: ing.color,
                  textShadow: `0 0 40px ${ing.color}60`,
                }}
              >
                {ing.stat}
              </span>
              <span className="text-white/40 font-body text-sm pb-2">
                {ing.statLabel}
              </span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="#packs"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white font-body text-sm transition-colors duration-200"
          >
            <span>See full supplement facts</span>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
