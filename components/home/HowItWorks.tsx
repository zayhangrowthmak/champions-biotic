export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Knock It Back",
      body: "Down your 2oz Healthy Liver shot 30–60 min before your first drink. It takes less time than ordering your first round.",
      icon: (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          <path d="M20 4v8M14 6l4 6M26 6l-4 6" stroke="#C9A227" strokeWidth="2" strokeLinecap="round"/>
          <path d="M10 14h20l-3 16H13L10 14z" stroke="#C9A227" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M10 14c0 0 2-4 10-4s10 4 10 4" stroke="#C9A227" strokeWidth="2"/>
        </svg>
      ),
    },
    {
      num: "02",
      title: "60B Probiotics Activate",
      body: "Live cultures colonize your gut wall, fortifying the barrier that alcohol erodes. Your microbiome gets armored before the battle begins.",
      icon: (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          <circle cx="20" cy="20" r="10" stroke="#C9A227" strokeWidth="2"/>
          <circle cx="12" cy="14" r="4" stroke="#C9A227" strokeWidth="2"/>
          <circle cx="28" cy="14" r="4" stroke="#C9A227" strokeWidth="2"/>
          <circle cx="20" cy="30" r="4" stroke="#C9A227" strokeWidth="2"/>
        </svg>
      ),
    },
    {
      num: "03",
      title: "Liver Gets Backup",
      body: "Milk Thistle + DHM + B3 prime your liver enzymes, speeding acetaldehyde breakdown — the toxic by-product that causes hangovers.",
      icon: (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          <path d="M20 8c-6 0-12 4-12 10 0 8 6 14 12 18 6-4 12-10 12-18 0-6-6-10-12-10z" stroke="#C9A227" strokeWidth="2" strokeLinejoin="round"/>
          <path d="M14 20l4 4 8-8" stroke="#C9A227" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
    },
    {
      num: "04",
      title: "Wake Up Sharp",
      body: "Electrolytes rehydrate at the cellular level overnight. You showed up for the night. Now you show up for the morning.",
      icon: (
        <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
          <circle cx="20" cy="20" r="10" stroke="#C9A227" strokeWidth="2"/>
          <path d="M20 12v8l5 5" stroke="#C9A227" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M8 20H4M36 20h-4M20 4V8M20 32v4" stroke="#C9A227" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      ),
    },
  ];

  return (
    <section
      id="how-it-works"
      className="section-pad relative overflow-hidden"
      style={{ backgroundColor: "#0F0920" }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(201,162,39,0.3), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <span
            className="inline-block text-xs font-body font-semibold uppercase tracking-[0.2em] mb-4 px-3 py-1.5 rounded-full"
            style={{
              background: "rgba(201,162,39,0.1)",
              border: "1px solid rgba(201,162,39,0.25)",
              color: "#C9A227",
            }}
          >
            The Mechanism
          </span>
          <h2
            className="font-display font-bold text-white mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em" }}
          >
            How a 2oz Shot{" "}
            <span className="gold-text">Changes Everything</span>
          </h2>
          <p className="text-white/50 font-body max-w-lg mx-auto" style={{ lineHeight: 1.7 }}>
            The Pre-Shot protocol works in four precise stages, from the moment you crack the cap to the moment you wake up.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="relative group p-7 rounded-2xl transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at top left, rgba(201,162,39,0.08) 0%, transparent 70%)",
                }}
              />

              {/* Number */}
              <div
                className="font-display font-extrabold mb-5 select-none"
                style={{
                  fontSize: "3rem",
                  lineHeight: 1,
                  background:
                    "linear-gradient(180deg, rgba(201,162,39,0.15) 0%, transparent 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {step.num}
              </div>

              {/* Icon */}
              <div className="mb-4">{step.icon}</div>

              <h3
                className="font-display font-bold text-white mb-3"
                style={{ fontSize: "1.1rem" }}
              >
                {step.title}
              </h3>
              <p
                className="text-white/50 font-body text-sm"
                style={{ lineHeight: 1.7 }}
              >
                {step.body}
              </p>

              {/* Connector arrow (not on last) */}
              {step.num !== "04" && (
                <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-6 h-6">
                  <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
                    <path d="M5 12h14M14 6l6 6-6 6" stroke="rgba(201,162,39,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
