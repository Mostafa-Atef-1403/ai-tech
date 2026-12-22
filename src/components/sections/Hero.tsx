"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";

// Slides live in /public. Every slide is cropped to the same frame
// (object-cover), so photos with different ratios all fit.
const HERO_IMAGES = ["/hero1.jpg", "/hero2.jpg", "/hero3.jpg"];

const rise = (delay: number) => ({ animationDelay: `${delay}s` });

// Line-art lattice tower, drawn from a few levels so the bracing stays consistent.
// Shown in place of any slide whose photo fails to load.
function TowerArt() {
  const levels = [24, 80, 136, 192, 248, 292];
  const half = (y: number) => (62 * (y - 24)) / 268;
  const lines: { x1: number; y1: number; x2: number; y2: number }[] = [
    { x1: 100, y1: 24, x2: 38, y2: 292 },
    { x1: 100, y1: 24, x2: 162, y2: 292 },
    { x1: 100, y1: 4, x2: 100, y2: 24 },
    { x1: 92, y1: 10, x2: 108, y2: 10 },
  ];
  levels.forEach((y, i) => {
    if (i > 0) {
      lines.push({ x1: 100 - half(y), y1: y, x2: 100 + half(y), y2: y });
    }
    const next = levels[i + 1];
    if (next !== undefined) {
      lines.push({ x1: 100 - half(y), y1: y, x2: 100 + half(next), y2: next });
      lines.push({ x1: 100 + half(y), y1: y, x2: 100 - half(next), y2: next });
    }
  });

  return (
    <div
      className="absolute inset-0 flex items-center justify-center p-10 text-gold/60"
      style={{
        backgroundImage: `
          linear-gradient(rgba(201,168,76,0.07) 1px, transparent 1px),
          linear-gradient(90deg, rgba(201,168,76,0.07) 1px, transparent 1px)
        `,
        backgroundSize: "32px 32px",
      }}
    >
      <svg
        viewBox="0 0 200 300"
        className="h-full w-full"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="square"
        aria-hidden="true"
      >
        {lines.map((l, i) => (
          <line key={i} {...l} />
        ))}
      </svg>
    </div>
  );
}

export default function Hero() {
  const { t, isRTL } = useI18n();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  const count = HERO_IMAGES.length;

  return (
    <section id="home" className="relative overflow-hidden noise-overlay">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(var(--gold) 1px, transparent 1px),
            linear-gradient(90deg, var(--gold) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-7xl items-center gap-16 px-6 pb-20 pt-32 lg:grid-cols-12 lg:gap-10">
        {/* Text column */}
        <div className="lg:col-span-7">
          <div
            className="hero-rise flex items-center gap-3"
            style={rise(0.05)}
          >
            <div className="h-px w-12 bg-gold" />
            <span className="text-xs uppercase tracking-[0.25em] text-gold rtl:tracking-normal">
              {t.hero.tagline}
            </span>
          </div>

          <h1
            className={`hero-rise mb-7 mt-7 ${isRTL ? "" : "uppercase"}`}
            style={{
              ...rise(0.15),
              fontFamily: isRTL ? "var(--font-arabic)" : "var(--font-heading)",
              fontSize: isRTL
                ? "clamp(1.95rem, 4.6vw, 4.25rem)"
                : "clamp(2.6rem, 4.9vw, 4.5rem)",
              lineHeight: isRTL ? 1.35 : 0.95,
              fontWeight: isRTL ? 700 : undefined,
            }}
          >
            <span className="block text-offwhite/55">{t.hero.headline1}</span>
            <span className="gold-shimmer block">{t.hero.headline2}</span>
            <span className="block text-offwhite">{t.hero.headline3}</span>
          </h1>

          <p
            className={`hero-rise mb-9 max-w-[34rem] text-base text-offwhite/65 md:text-lg ${
              isRTL ? "leading-9" : "leading-relaxed"
            }`}
            style={rise(0.3)}
          >
            {t.hero.subtext}
          </p>

          <div
            className="hero-rise flex flex-wrap gap-4"
            style={rise(0.4)}
          >
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 bg-gold px-6 py-3 text-sm font-medium uppercase tracking-widest text-dark transition-colors hover:bg-gold-light rtl:tracking-normal"
            >
              {t.hero.cta}
              <ArrowRight
                size={16}
                className={`transition-transform group-hover:translate-x-1 ${isRTL ? "rotate-180 group-hover:-translate-x-1" : ""}`}
              />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 border border-offwhite/25 px-6 py-3 text-sm uppercase tracking-widest text-offwhite/80 transition-colors hover:border-gold hover:text-gold rtl:tracking-normal"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>

          <div
            className="hero-rise mt-14 flex gap-12 border-t border-dark-400 pt-6"
            style={rise(0.5)}
          >
            {t.hero.stats.map((stat) => (
              <div key={stat.label}>
                <p
                  className="text-gold"
                  style={{
                    fontFamily: isRTL
                      ? "var(--font-arabic)"
                      : "var(--font-heading)",
                    fontSize: "2.5rem",
                    lineHeight: 1.1,
                  }}
                >
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-offwhite/55">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Visual column: three photos, one frame, 10 seconds each */}
        <div className="pb-8 lg:col-span-5">
          <div className="hero-rise relative" style={rise(0.25)}>
            <div
              className="relative aspect-[4/3] overflow-hidden border border-dark-400 bg-dark-200 lg:aspect-square"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
            >
              {HERO_IMAGES.map((src, i) => (
                <div
                  key={src}
                  aria-hidden={i !== current}
                  className={`absolute inset-0 ${
                    i === current
                      ? "z-10 opacity-100 transition-opacity duration-1000 motion-reduce:transition-none"
                      : "z-0 opacity-0 transition-opacity delay-1000 duration-0"
                  }`}
                >
                  {failed[i] ? (
                    <TowerArt />
                  ) : (
                    <Image
                      src={src}
                      alt=""
                      fill
                      priority={i === 0}
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover saturate-[0.85] contrast-[1.05]"
                      onError={() =>
                        setFailed((f) => ({ ...f, [i]: true }))
                      }
                    />
                  )}
                </div>
              ))}

              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-dark/55 via-transparent to-dark/65" />

              {/* Progress bars: the active one fills in 10s, then the next slide shows */}
              <div className="absolute inset-x-3 top-1 z-20 flex gap-2">
                {HERO_IMAGES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrent(i)}
                    aria-label={`${isRTL ? "الصورة" : "Slide"} ${i + 1}`}
                    aria-current={i === current}
                    className="flex-1 py-3"
                  >
                    <span className="block h-[3px] overflow-hidden bg-offwhite/25">
                      <span
                        key={i === current ? `on-${current}` : `off-${i}`}
                        onAnimationEnd={() => {
                          if (i === current) setCurrent((c) => (c + 1) % count);
                        }}
                        className={`block h-full origin-left bg-gold rtl:origin-right ${
                          i < current
                            ? "scale-x-100"
                            : i === current
                              ? "hero-progress"
                              : "scale-x-0"
                        }`}
                        style={
                          i === current && paused
                            ? { animationPlayState: "paused" }
                            : undefined
                        }
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Corner marks */}
            <span className="pointer-events-none absolute -start-2 -top-2 h-6 w-6 border-s-2 border-t-2 border-gold" />
            <span className="pointer-events-none absolute -end-2 -top-2 h-6 w-6 border-e-2 border-t-2 border-gold" />
            <span className="pointer-events-none absolute -bottom-2 -end-2 h-6 w-6 border-b-2 border-e-2 border-gold" />

            {/* Caption plate */}
            <div className="absolute -bottom-7 start-4 z-20 w-[calc(100%-2rem)] max-w-[19rem] border border-dark-400 border-t-2 border-t-gold bg-dark-200/95 p-5 backdrop-blur-sm lg:-start-6">
              <p className="mb-1.5 text-sm font-medium text-gold">
                {t.hero.visual.label}
              </p>
              <p className="text-sm leading-relaxed text-offwhite/70">
                {t.hero.visual.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
