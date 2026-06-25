export default function EventTeaser() {
  return (
    <section
      id="events"
      className="section-pad relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #1A0840 0%, #2E1060 40%, #1A0840 100%)",
      }}
    >
      {/* Decorative circles */}
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(201,162,39,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(138,63,216,0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Copy */}
          <div>
            <span
              className="inline-block text-xs font-body font-semibold uppercase tracking-[0.2em] mb-6 px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(201,162,39,0.15)",
                border: "1px solid rgba(201,162,39,0.3)",
                color: "#C9A227",
              }}
            >
              Come to My Party
            </span>
            <h2
              className="font-display font-bold text-white mb-6"
              style={{
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
              }}
            >
              Where the Responsible{" "}
              <span className="gold-text">Rebels</span> Show Up
            </h2>
            <p
              className="text-white/60 font-body mb-8"
              style={{ lineHeight: 1.75, maxWidth: "480px" }}
            >
              Champion Biotics hosts exclusive tasting events, pop-up experiences,
              and brand parties in major cities. You drink well. You wake up better.
              And you meet the people who live the same way.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-body font-semibold text-midnight transition-all duration-200 hover:opacity-90 hover:scale-[1.02]"
                style={{ backgroundColor: "#C9A227", color: "#0C0719" }}
              >
                RSVP for Next Event
                <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                  <path d="M4 10h12M12 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-body font-semibold text-white/70 hover:text-white transition-all duration-200 hover:bg-white/10"
                style={{ border: "1px solid rgba(255,255,255,0.2)" }}
              >
                Host Your Own Event
              </a>
            </div>
          </div>

          {/* Event cards */}
          <div className="flex flex-col gap-4">
            {[
              {
                city: "New York",
                venue: "The Standard, Highline",
                date: "July 19, 2026",
                spotsLeft: "12 spots left",
                urgent: true,
              },
              {
                city: "Los Angeles",
                venue: "Soho House West Hollywood",
                date: "August 2, 2026",
                spotsLeft: "Open",
                urgent: false,
              },
              {
                city: "Miami",
                venue: "Wynwood Walls Experience",
                date: "August 23, 2026",
                spotsLeft: "Open",
                urgent: false,
              },
            ].map((event) => (
              <div
                key={event.city}
                className="flex items-center justify-between p-5 rounded-xl group hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-display font-bold text-white">{event.city}</p>
                    {event.urgent && (
                      <span
                        className="text-xs font-body px-2 py-0.5 rounded-full animate-pulse"
                        style={{ background: "rgba(224,120,32,0.3)", color: "#E07820", border: "1px solid rgba(224,120,32,0.4)" }}
                      >
                        {event.spotsLeft}
                      </span>
                    )}
                  </div>
                  <p className="text-white/40 font-body text-sm">{event.venue}</p>
                </div>
                <div className="text-right">
                  <p className="text-white/60 font-body text-sm">{event.date}</p>
                  <p
                    className="text-xs font-body mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ color: "#C9A227" }}
                  >
                    RSVP →
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
