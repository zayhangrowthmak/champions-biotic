"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const packs = [
  {
    id: "trial",
    name: "The Trial",
    qty: "3 Shots",
    tag: null,
    price: "$14.99",
    priceNote: "$5.00/shot",
    bullets: ["Perfect for your next night out", "Free shipping over $30", "No commitment"],
    ctaText: "Try It Tonight",
    href: "/products/6-pack",
    image: "/images/bottle.png",
  },
  {
    id: "weekend",
    name: "The Weekend",
    qty: "6 Shots",
    tag: "Most Popular",
    price: "$26.99",
    priceNote: "$4.50/shot",
    bullets: ["Cover Fri + Sat nights", "Save 10% vs trial pack", "Free shipping"],
    ctaText: "Shop the Weekend",
    href: "/products/6-pack",
    image: "/images/pack-6.png",
  },
  {
    id: "champion",
    name: "The Champion",
    qty: "12 Shots",
    tag: "Best Value",
    price: "$47.99",
    priceNote: "$4.00/shot",
    bullets: ["Full month of social armor", "Save 20% vs trial pack", "Priority shipping"],
    ctaText: "Shop the Champion",
    href: "/products/12-pack",
    image: "/images/pack-12.png",
  },
  {
    id: "party-bundle",
    name: "Party Bundle",
    qty: "6 + 12 Shots",
    tag: "Bundle Deal",
    price: "$65.99",
    priceNote: "$3.67/shot · Save 12%",
    bullets: ["You + your crew covered", "One 6-pack + one 12-pack", "Best bundle price"],
    ctaText: "Shop the Bundle",
    href: "/products/party-bundle",
    isBundle: true,
    image: "/images/pack-12.png",
  },
  {
    id: "subscribe",
    name: "Subscribe & Save",
    qty: "12 Shots / Month",
    tag: "Best Price",
    price: "$39.99",
    priceNote: "$3.33/shot · 17% off",
    bullets: ["Never run out before a night out", "Cancel anytime, no fees", "Exclusive subscriber events"],
    ctaText: "Subscribe & Save 17%",
    href: "/products/12-pack",
    isSubscribe: true,
    image: "/images/pack-12.png",
  },
];

export default function PackLineup() {
  const [selected, setSelected] = useState("weekend");

  return (
    <section
      id="packs"
      className="section-pad relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0C0719 0%, #1A0C30 50%, #0C0719 100%)" }}
    >
      {/* Decorative glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(90,35,160,0.2) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <span
            className="inline-block text-xs font-body font-semibold uppercase tracking-[0.2em] mb-4 px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(201,162,39,0.1)",
              border: "1px solid rgba(201,162,39,0.25)",
              color: "#C9A227",
            }}
          >
            Choose Your Pack
          </span>
          <h2
            className="font-display font-bold text-white mb-3"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em" }}
          >
            Pick Your Pack
          </h2>
          <p className="text-white/45 font-body" style={{ fontSize: "1rem", maxWidth: "420px", margin: "0 auto" }}>
            Try it once or never run out — starting at $3.33/shot with free shipping.
          </p>
        </div>

        {/* Pack grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {packs.map((pack) => {
            const isActive = selected === pack.id;
            return (
              <div
                key={pack.id}
                onClick={() => setSelected(pack.id)}
                className="relative rounded-2xl p-6 cursor-pointer transition-all duration-200 hover:-translate-y-1 flex flex-col"
                style={{
                  background: isActive
                    ? pack.isSubscribe
                      ? "linear-gradient(135deg, rgba(201,162,39,0.2), rgba(201,162,39,0.08))"
                      : pack.isBundle
                      ? "linear-gradient(135deg, rgba(228,120,32,0.22), rgba(90,35,160,0.18))"
                      : "linear-gradient(135deg, rgba(90,35,160,0.35), rgba(46,16,96,0.35))"
                    : "rgba(255,255,255,0.03)",
                  border: isActive
                    ? pack.isSubscribe
                      ? "1px solid rgba(201,162,39,0.5)"
                      : pack.isBundle
                      ? "1px solid rgba(228,120,32,0.5)"
                      : "1px solid rgba(138,63,216,0.6)"
                    : "1px solid rgba(255,255,255,0.07)",
                }}
              >
                {/* Tag */}
                {pack.tag && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span
                      className="text-xs font-body font-bold uppercase tracking-wider px-3 py-1 rounded-full whitespace-nowrap"
                      style={
                        pack.isSubscribe
                          ? { background: "#C9A227", color: "#0C0719" }
                          : pack.isBundle
                          ? { background: "#E07820", color: "#fff" }
                          : { background: "#8B3FD8", color: "#fff" }
                      }
                    >
                      {pack.tag}
                    </span>
                  </div>
                )}

                {/* Product image */}
                <div style={{
                  display: "flex", alignItems: "flex-end", justifyContent: "center",
                  height: "200px", marginBottom: "16px", marginTop: "8px",
                  position: "relative", overflow: "visible",
                }}>
                  <div style={{
                    position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)",
                    width: "80%", height: "36px",
                    background: "radial-gradient(ellipse, rgba(138,63,216,0.40) 0%, transparent 70%)",
                    filter: "blur(10px)",
                  }} />
                  <Image
                    src={pack.image}
                    alt={pack.name}
                    width={400}
                    height={400}
                    unoptimized
                    style={{
                      maxHeight: "190px",
                      width: "auto",
                      maxWidth: "100%",
                      objectFit: "contain",
                      filter: "drop-shadow(0 12px 28px rgba(0,0,0,0.65))",
                      position: "relative", zIndex: 1,
                    }}
                  />
                </div>

                <div className="mt-2">
                  <p className="text-white/40 font-body text-xs uppercase tracking-widest mb-1">
                    {pack.qty}
                  </p>
                  <h3
                    className="font-display font-bold text-white mb-3"
                    style={{ fontSize: "1.1rem" }}
                  >
                    {pack.name}
                  </h3>

                  <div className="mb-4">
                    <span
                      className="font-display font-extrabold text-white"
                      style={{ fontSize: "1.75rem" }}
                    >
                      {pack.price}
                    </span>
                    <span className="text-white/40 font-body text-xs ml-2">
                      {pack.priceNote}
                    </span>
                  </div>

                  <ul className="space-y-1.5 mb-5">
                    {pack.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-white/55 font-body text-xs">
                        <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3 shrink-0">
                          <path d="M3 8l3.5 3.5L13 4" stroke="#C9A227" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={pack.href}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-auto block text-center font-body font-semibold text-sm py-3 rounded-xl transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                  style={
                    pack.isSubscribe
                      ? { background: "#C9A227", color: "#0C0719" }
                      : pack.isBundle
                      ? { background: "#E07820", color: "#fff" }
                      : isActive
                      ? { background: "#E07820", color: "#fff" }
                      : {
                          background: "rgba(255,255,255,0.07)",
                          color: "rgba(255,255,255,0.7)",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }
                  }
                >
                  {pack.ctaText}
                </Link>
              </div>
            );
          })}
        </div>

        {/* Guarantee strip */}
        <div className="mt-10 flex flex-wrap justify-center gap-6 md:gap-10">
          {[
            { icon: "🔒", text: "30-Day Money-Back Guarantee" },
            { icon: "🚚", text: "Free Shipping Over $30" },
            { icon: "🇺🇸", text: "GMP-Certified USA Facility" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-white/40 font-body text-sm">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
