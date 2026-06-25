const testimonials = [
  {
    handle: "@maddierunsla",
    platform: "Instagram",
    text: "I genuinely thought I'd never be a 'health supplement' person. Then I had the best Saturday morning of my adult life after a wine dinner. Champion Biotics is now in my purse permanently.",
    tag: "Wine Lover",
  },
  {
    handle: "@thefoodieboston",
    platform: "TikTok",
    text: "Took the shot before a tequila-heavy bachelorette. Woke up at 7am, went to brunch. The bride was devastated, I was thriving.",
    tag: "Bachelorette Hero",
  },
  {
    handle: "@marcusathletics",
    platform: "Instagram",
    text: "As a fitness guy I hate the idea of wrecking my gym progress on weekends. This thing seriously blunts the recovery hit. Monday workout felt almost normal.",
    tag: "Fitness & Lifestyle",
  },
  {
    handle: "@hostesswiththemost",
    platform: "TikTok",
    text: "I serve these at my dinner parties now. Guests think it's the most thoughtful host move. My secret: I also just don't want anyone canceling brunch.",
    tag: "Dinner Party Host",
  },
  {
    handle: "@collegecooking",
    platform: "Twitter/X",
    text: "My liver is 23 and has been through things. Champion Biotics is my apology to it.",
    tag: "Unhinged & Accurate",
  },
  {
    handle: "@dr_nadia_wellness",
    platform: "Instagram",
    text: "I've seen a lot of gimmicky products in the wellness space. The formulation here is different — Milk Thistle + DHM + live probiotics at 60B CFU is a legitimate stack.",
    tag: "Healthcare Professional",
  },
];

const stars = (n: number) =>
  Array.from({ length: n }).map((_, i) => (
    <svg key={i} viewBox="0 0 16 16" fill="#C9A227" className="w-3.5 h-3.5">
      <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7L8 1z" />
    </svg>
  ));

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="section-pad relative"
      style={{ backgroundColor: "#0F0920" }}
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
            Social Proof
          </span>
          <h2
            className="font-display font-bold text-white mb-3"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.03em" }}
          >
            The People Have Spoken
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-0.5">{stars(5)}</div>
            <span className="text-white/50 font-body text-sm">4.8/5 · 2,400+ reviews</span>
          </div>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {testimonials.map((t) => (
            <div
              key={t.handle}
              className="break-inside-avoid rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Platform & stars */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-0.5">{stars(5)}</div>
                <span className="text-white/25 font-body text-xs uppercase tracking-wider">
                  {t.platform}
                </span>
              </div>

              {/* Quote */}
              <p
                className="text-white/75 font-body mb-5"
                style={{ lineHeight: 1.7, fontSize: "0.93rem" }}
              >
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <span className="text-white/50 font-body text-sm font-medium">
                  {t.handle}
                </span>
                <span
                  className="text-xs font-body px-2 py-0.5 rounded-full"
                  style={{
                    background: "rgba(201,162,39,0.1)",
                    border: "1px solid rgba(201,162,39,0.2)",
                    color: "rgba(201,162,39,0.8)",
                  }}
                >
                  {t.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Load more CTA */}
        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white font-body text-sm transition-colors duration-200 group"
          >
            <span>Read all 2,400+ reviews</span>
            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
