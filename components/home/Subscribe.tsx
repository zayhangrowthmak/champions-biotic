export default function Subscribe() {
  return (
    <section
      className="section-pad relative overflow-hidden"
      style={{ background: "#0C0719" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(90,35,160,0.15) 0%, transparent 100%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span
          className="inline-block text-xs font-body font-semibold uppercase tracking-[0.2em] mb-5 px-3 py-1.5 rounded-full"
          style={{
            background: "rgba(201,162,39,0.1)",
            border: "1px solid rgba(201,162,39,0.25)",
            color: "#C9A227",
          }}
        >
          Subscribe &amp; Save
        </span>

        <h2
          className="font-display font-bold text-white mb-4"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em" }}
        >
          Never Run Out on a{" "}
          <span className="gold-text">Friday Night</span>
        </h2>

        <p
          className="text-white/50 font-body mb-10 max-w-xl mx-auto"
          style={{ lineHeight: 1.75 }}
        >
          Subscribe to 12 shots/month and save 17%. Cancel anytime — no fees, no
          guilt. Plus early access to events, new flavors, and subscriber-only
          drops.
        </p>

        {/* Perks grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { perk: "17% off every order", sub: "vs one-time purchase" },
            { perk: "Cancel anytime", sub: "Zero fees, zero friction" },
            { perk: "Subscriber events", sub: "Exclusive city events" },
          ].map((item) => (
            <div
              key={item.perk}
              className="p-5 rounded-xl"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <p className="font-display font-semibold text-white text-sm mb-1">
                {item.perk}
              </p>
              <p className="text-white/35 font-body text-xs">{item.sub}</p>
            </div>
          ))}
        </div>

        <a
          href="#packs"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 sm:px-8 py-4 rounded-full font-body font-bold text-midnight transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
          style={{ backgroundColor: "#C9A227", color: "#0C0719", fontSize: "clamp(0.85rem, 2.5vw, 1rem)" }}
        >
          Subscribe — 12 Shots/Month for $39.99
          <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
            <path d="M4 10h12M12 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
        <p className="text-white/25 font-body text-xs mt-4">
          $3.33/shot · Free shipping · Skip or cancel anytime
        </p>
      </div>
    </section>
  );
}
