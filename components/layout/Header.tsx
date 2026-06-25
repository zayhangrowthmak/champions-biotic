"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-midnight/95 backdrop-blur-md border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span
            className="font-display font-bold text-xl text-white tracking-tight"
            style={{ letterSpacing: "-0.02em" }}
          >
            CHAMPION
          </span>
          <span
            className="font-display font-bold text-xl tracking-tight"
            style={{
              background:
                "linear-gradient(135deg, #C9A227 0%, #E8C76A 50%, #C9A227 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "-0.02em",
            }}
          >
            BIOTICS
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "How It Works", href: "#how-it-works" },
            { label: "Ingredients", href: "#ingredients" },
            { label: "Reviews", href: "#reviews" },
            { label: "Events", href: "#events" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-white/70 hover:text-white text-sm font-body font-medium transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/#packs"
            className="text-sm font-body font-semibold text-white px-5 py-2.5 rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
            style={{ backgroundColor: "#E07820" }}
          >
            Pick Your Pack
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="bg-midnight/98 border-t border-white/5 px-6 py-6 flex flex-col gap-5">
          {[
            { label: "How It Works", href: "#how-it-works" },
            { label: "Ingredients", href: "#ingredients" },
            { label: "Reviews", href: "#reviews" },
            { label: "Events", href: "#events" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-white/80 font-body font-medium text-lg"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/#packs"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-block text-center font-body font-semibold text-white px-6 py-3 rounded-full"
            style={{ backgroundColor: "#E07820" }}
          >
            Pick Your Pack
          </Link>
        </div>
      </div>
    </header>
  );
}
