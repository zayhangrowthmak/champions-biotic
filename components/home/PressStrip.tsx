export default function PressStrip() {
  const logos = [
    "Forbes",
    "Men's Health",
    "Shape",
    "TechCrunch",
    "Well+Good",
    "Bustle",
    "Forbes",
    "Men's Health",
    "Shape",
    "TechCrunch",
    "Well+Good",
    "Bustle",
  ];

  return (
    <div
      className="relative py-5 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0C0719 0%, #130A22 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Fade masks */}
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, #0C0719 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(270deg, #0C0719 0%, transparent 100%)",
        }}
      />

      {/* Scrolling track */}
      <div className="flex gap-12 items-center" style={{ animation: "marquee 30s linear infinite" }}>
        {logos.map((name, i) => (
          <span
            key={i}
            className="text-white/25 font-display font-bold uppercase whitespace-nowrap tracking-widest text-sm shrink-0 hover:text-white/50 transition-colors duration-300 cursor-default"
            style={{ letterSpacing: "0.2em" }}
          >
            {name}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
