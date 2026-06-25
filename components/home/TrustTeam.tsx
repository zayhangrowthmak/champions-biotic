"use client";

import Image from "next/image";

const team = [
  {
    name: "Samir Tendulkar",
    role: "Founder & CEO",
    credentials: "Product Vision · Growth Strategy · Brand",
    quote:
      "We're not making a hangover cure. We're making liver health a mainstream ritual — the same way probiotics became daily. That shift starts with the science.",
    photo: "/images/team/samir.jpg",
    color: "#8B3FD8",
    initials: "ST",
  },
  {
    name: "Navya Sri",
    role: "COO",
    credentials: "Logistics · R&D Coordination · Retail Scale",
    quote:
      "Operational precision is what turns a great formula into a product people can actually rely on. Every batch on time, every claim validated.",
    photo: "/images/team/navya.png",
    color: "#C9A227",
    initials: "NS",
  },
  {
    name: "Rangarajan Govinda",
    role: "Chief Scientific Officer",
    credentials: "40+ yrs Analytical Chemistry · Product Formulation",
    quote:
      "We formulated around the liver-gut axis — the mechanism most supplement brands ignore. The probiotic-hepatoprotective combination is the science that makes this different.",
    photo: "/images/team/govinda.png",
    color: "#E07820",
    initials: "RG",
  },
  {
    name: "Dr. John George",
    role: "Medical Advisor · Gastroenterologist",
    credentials: "Yale New Haven Health · University of Florida",
    quote:
      "The data on gut permeability and alcohol is clear. This formulation addresses the problem at the source — gut-liver axis — rather than masking symptoms.",
    photo: "/images/team/john-george.png",
    color: "#8B3FD8",
    initials: "JG",
  },
  {
    name: "Radha Iyer",
    role: "Compliance & Regulatory Advisor",
    credentials: "Former Johnson & Johnson Director",
    quote:
      "Every label claim, every safety standard — we built this to the same rigour as pharmaceutical products. Clean label isn't a trend here, it's the baseline.",
    photo: "/images/team/radha.jpg",
    color: "#C9A227",
    initials: "RI",
  },
];

const certBadges = [
  {
    label: "GMP Certified",
    sub: "Manufacturing facility",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="10" width="22" height="15" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M8 10V7a6 6 0 1 1 12 0v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 17l2.5 2.5L18 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#C9A227",
  },
  {
    label: "Third-Party Tested",
    sub: "Every batch",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M10 4v8l-4 8a2 2 0 0 0 1.8 2.9h12.4A2 2 0 0 0 22 20l-4-8V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 4h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="18" r="1.5" fill="currentColor"/>
      </svg>
    ),
    color: "#8B3FD8",
  },
  {
    label: "No Artificial Colors",
    sub: "Clean label",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4C14 4 6 13 6 18a8 8 0 0 0 16 0C22 13 14 4 14 4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M10 18c0-2 1.5-4 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 5l18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: "#E07820",
  },
  {
    label: "NSF Certified",
    sub: "Sports & wellness",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L4 7v8c0 5.5 4.5 9.5 10 11 5.5-1.5 10-5.5 10-11V7L14 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M9.5 14l3 3L18.5 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#C9A227",
  },
];

export default function TrustTeam() {
  return (
    <section
      className="section-pad relative"
      style={{ background: "linear-gradient(180deg, #0C0719 0%, #130A22 100%)" }}
    >
      {/* Top border accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,162,39,0.3) 50%, transparent 100%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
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
            The Team
          </span>
          <h2
            className="font-display font-bold text-white mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em" }}
          >
            Built by Scientists,{" "}
            <span className="gold-text">Led by Founders</span>
          </h2>
          <p className="text-white/50 font-body max-w-lg mx-auto" style={{ lineHeight: 1.7 }}>
            A pharmaceutical-grade science team and an operator-led founding team — both obsessed with one thing: making liver health a daily ritual.
          </p>
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {team.map((person) => (
            <div
              key={person.name}
              className="relative rounded-2xl p-6 group hover:-translate-y-1 transition-all duration-300 flex flex-col"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-6 right-6 h-px rounded-full"
                style={{ background: `linear-gradient(90deg, transparent, ${person.color}60, transparent)` }}
              />

              {/* Photo */}
              <div className="mb-4 flex justify-center">
                <div
                  className="relative overflow-hidden rounded-full"
                  style={{
                    width: "80px",
                    height: "80px",
                    border: `2px solid ${person.color}40`,
                    boxShadow: `0 0 20px ${person.color}20`,
                  }}
                >
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    unoptimized
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </div>
              </div>

              {/* Name + role */}
              <div className="text-center mb-4">
                <p className="font-display font-semibold text-white text-sm leading-tight">
                  {person.name}
                </p>
                <p className="text-white/40 font-body text-xs mt-1 leading-snug">{person.role}</p>
                <p
                  className="font-body text-xs mt-1.5 leading-snug"
                  style={{ color: person.color, opacity: 0.75 }}
                >
                  {person.credentials}
                </p>
              </div>

              {/* Quote */}
              <div
                className="relative pl-3 mt-auto"
                style={{ borderLeft: `2px solid ${person.color}40` }}
              >
                <p
                  className="text-white/50 font-body italic"
                  style={{ lineHeight: 1.65, fontSize: "0.78rem" }}
                >
                  &ldquo;{person.quote}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certification badge strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {certBadges.map((badge) => (
            <div
              key={badge.label}
              className="flex flex-col items-center text-center p-5 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid rgba(255,255,255,0.06)`,
              }}
            >
              {/* Icon */}
              <div
                className="mb-3 rounded-xl flex items-center justify-center"
                style={{
                  width: "52px",
                  height: "52px",
                  background: `linear-gradient(135deg, ${badge.color}22, ${badge.color}0a)`,
                  border: `1px solid ${badge.color}30`,
                  color: badge.color,
                }}
              >
                {badge.icon}
              </div>
              <p className="font-display font-semibold text-white text-sm mb-1">
                {badge.label}
              </p>
              <p className="text-white/35 font-body text-xs">{badge.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
