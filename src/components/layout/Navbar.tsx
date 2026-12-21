"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

export default function Navbar() {
  const { t, toggleLocale } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("#home");

  const navLinks = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.whyUs, href: "#why-us" },
    { label: t.nav.contact, href: "#contact" },
  ];

  useEffect(() => {
    const ids = ["home", "services", "about", "why-us", "contact"];

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // The active link is the last section whose top has passed the header.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(`#${atBottom ? "contact" : current}`);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-dark-100/95 backdrop-blur-sm border-b border-dark-400"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo: always goes home */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-20 h-16 relative">
            <Image
              src="/favicon.jpg"
              alt="Ai Tech"
              fill
              className="object-contain"
            />
          </div>
          <span
            className="text-offwhite text-lg font-semibold tracking-wide group-hover:text-gold transition-colors"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "1.4rem",
              letterSpacing: "0.05em",
            }}
          >
            Ai Tech
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1 text-sm tracking-wider uppercase transition-colors rtl:tracking-normal ${
                  isActive ? "text-offwhite" : "text-offwhite/60 hover:text-gold"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 bg-gold transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleLocale}
            className="text-xs text-gold border border-gold/40 hover:border-gold px-3 py-1.5 tracking-widest uppercase transition-colors"
          >
            {t.nav.langToggle}
          </button>
          <a
            href="#contact"
            className="text-xs bg-gold text-dark px-4 py-2 uppercase tracking-widest hover:bg-gold-light transition-colors font-medium rtl:tracking-normal"
          >
            {t.hero.cta}
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden text-offwhite"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-dark-100 border-t border-dark-400 px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm uppercase tracking-widest transition-colors rtl:tracking-normal ${
                active === link.href
                  ? "text-gold"
                  : "text-offwhite/70 hover:text-gold"
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <button
              onClick={toggleLocale}
              className="text-xs text-gold border border-gold/40 px-3 py-1.5 tracking-widest uppercase"
            >
              {t.nav.langToggle}
            </button>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="text-xs bg-gold text-dark px-4 py-2 uppercase tracking-widest font-medium rtl:tracking-normal"
            >
              {t.hero.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
