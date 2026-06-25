export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative pt-16 pb-8"
      style={{
        background: "#08041A",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-display font-bold text-white text-lg tracking-tight">
                CHAMPION
              </span>
              <span
                className="font-display font-bold text-lg tracking-tight"
                style={{
                  background: "linear-gradient(135deg, #C9A227 0%, #E8C76A 50%, #C9A227 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                BIOTICS
              </span>
            </div>
            <p className="text-white/35 font-body text-sm mb-5" style={{ lineHeight: 1.7 }}>
              The pre-drink probiotic shot that armors your gut and liver before the night begins.
            </p>
            <div className="flex gap-3">
              {["Instagram", "TikTok", "Twitter"].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/30 hover:text-white/70 transition-colors duration-200"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                  aria-label={platform}
                >
                  <span className="text-xs font-body">{platform[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="font-display font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Shop
            </p>
            <ul className="space-y-2.5">
              {["Trial Pack (3 shots)", "Weekend Pack (6 shots)", "Champion Pack (12 shots)", "Subscribe & Save"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#packs"
                      className="text-white/40 hover:text-white/70 font-body text-sm transition-colors duration-200"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Learn */}
          <div>
            <p className="font-display font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Learn
            </p>
            <ul className="space-y-2.5">
              {[
                "How It Works",
                "Ingredients",
                "The Science",
                "FAQs",
                "Blog",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/40 hover:text-white/70 font-body text-sm transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-display font-semibold text-white text-sm uppercase tracking-widest mb-4">
              Company
            </p>
            <ul className="space-y-2.5">
              {[
                "Our Story",
                "Events",
                "Wholesale & B2B",
                "Press",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/40 hover:text-white/70 font-body text-sm transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p className="text-white/25 font-body text-xs">
            © {year} Champion Biotics LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-white/25 hover:text-white/50 font-body text-xs transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <p
          className="mt-6 text-white/15 font-body text-xs text-center"
          style={{ lineHeight: 1.6, maxWidth: "700px", margin: "1.5rem auto 0" }}
        >
          *These statements have not been evaluated by the Food and Drug Administration.
          This product is not intended to diagnose, treat, cure, or prevent any disease.
          Drink responsibly. Must be 21+ to purchase.
        </p>
      </div>
    </footer>
  );
}
