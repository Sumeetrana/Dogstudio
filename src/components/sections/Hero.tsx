"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4";

export default function Hero() {
  const sectionRef  = useRef<HTMLElement>(null);
  const tagRef      = useRef<HTMLDivElement>(null);
  const headingRef  = useRef<HTMLDivElement>(null);
  const subRef      = useRef<HTMLDivElement>(null);
  const statsRef    = useRef<HTMLDivElement>(null);
  const scrollRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const lineInners = headingRef.current!.querySelectorAll<HTMLElement>(".clip-inner");

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(tagRef.current,   { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7 }, 0.5)
        .fromTo(lineInners,       { y: "105%" },          { y: "0%", duration: 1.0, stagger: 0.1 }, 0.65)
        .fromTo(subRef.current,   { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, 1.1)
        .fromTo(statsRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, 1.3)
        .fromTo(scrollRef.current,{ opacity: 0 },         { opacity: 1, duration: 0.6 }, 1.6);

      /* Subtle parallax */
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          gsap.set(headingRef.current, { y: self.progress * 80 });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-ds-black"
      style={{ height: "100svh" }}
    >
      {/* ── Video background ─────────────────────────────────────── */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "70% center" }}
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* ── Overlay stack ────────────────────────────────────────── */}
      {/* Dark base — lighter so video shows through */}
      <div className="absolute inset-0 bg-ds-black/30" />
      {/* Bottom gradient — makes stats/subtitle legible */}
      <div className="absolute inset-x-0 bottom-0 h-[60%]"
           style={{ background: "linear-gradient(to top, rgba(8,8,8,0.85) 0%, rgba(8,8,8,0.35) 50%, transparent 100%)" }} />
      {/* Top gradient — nav bleed */}
      <div className="absolute inset-x-0 top-0 h-36"
           style={{ background: "linear-gradient(to bottom, rgba(8,8,8,0.7) 0%, transparent 100%)" }} />
      {/* Left-side vignette */}
      <div className="absolute inset-y-0 left-0 w-[50%]"
           style={{ background: "linear-gradient(to right, rgba(8,8,8,0.55) 0%, transparent 100%)" }} />

      {/* Noise grain */}
      <div className="absolute inset-0 pointer-events-none opacity-20"
           style={{
             backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E\")",
             backgroundSize: "160px",
           }} />

      {/* ── Content ──────────────────────────────────────────────── */}
      <div
        className="relative z-10 flex flex-col justify-between w-full max-w-[1440px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20"
        style={{ height: "100svh", paddingTop: "80px" }}
      >
        {/* Top block */}
        <div className="flex flex-col pt-10 sm:pt-14">

          {/* Tag */}
          <div ref={tagRef} style={{ opacity: 0 }} className="flex items-center gap-3 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-ds-red shrink-0" />
            <span className="font-body text-[11px] uppercase tracking-[0.26em] text-white/60">
              Creative Studio · Est. 2015
            </span>
            <span className="hidden sm:block h-px w-6 bg-white/20" />
            <span className="hidden sm:block font-body text-[10px] uppercase tracking-[0.2em] text-white/30">
              Brussels · London
            </span>
          </div>

          {/* Headline — each word on its own clip-reveal line */}
          <div ref={headingRef}>
            {[
              { text: "We Shape",      accent: false },
              { text: "Digital",       accent: false },
              { text: "Experiences",   accent: true  },
            ].map(({ text, accent }) => (
              <div key={text} className="clip-wrap" style={{ lineHeight: 0.9 }}>
                <span
                  className={`clip-inner font-display font-extrabold uppercase block ${accent ? "text-ds-red" : "text-ds-white"}`}
                  style={{
                    fontSize: "clamp(2rem, 5vw, 7rem)",
                    letterSpacing: "-0.04em",
                  }}
                >
                  {text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom block */}
        <div className="pb-10 sm:pb-14">
          <div ref={subRef} style={{ opacity: 0 }}
               className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 mb-10">
            <p className="max-w-sm font-body text-[14px] sm:text-[15px] leading-[1.8] text-white/55">
              We craft immersive digital experiences at the intersection of strategy,
              design, and emerging technology.
            </p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a href="/portfolio"
                 className="group flex items-center gap-2.5 bg-ds-white text-ds-black font-display font-bold text-xs uppercase tracking-[0.12em] px-6 py-3.5 rounded-full hover:bg-ds-red hover:text-ds-white transition-all duration-300">
                View Work
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none"
                     className="transition-transform duration-300 group-hover:translate-x-0.5">
                  <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </a>
              <a href="/about"
                 className="flex items-center gap-2 border border-white/20 hover:border-white/50 px-6 py-3.5 rounded-full font-body text-xs text-white/60 hover:text-white transition-all duration-300 tracking-wide">
                Our Story
              </a>
            </div>
          </div>

          {/* Stats row */}
          <div ref={statsRef} style={{ opacity: 0 }}
               className="flex items-center gap-8 sm:gap-14 pt-8 border-t border-white/10">
            {[
              { val: "9+",   label: "Years"    },
              { val: "200+", label: "Projects"  },
              { val: "42",   label: "Awards"    },
              { val: "24",   label: "Team"      },
            ].map(({ val, label }) => (
              <div key={label}>
                <p className="font-display font-extrabold text-ds-white tracking-tight"
                   style={{ fontSize: "clamp(1.3rem, 2.5vw, 2.2rem)" }}>
                  {val}
                </p>
                <p className="font-body text-[10px] uppercase tracking-[0.2em] text-white/35 mt-0.5">
                  {label}
                </p>
              </div>
            ))}

            {/* Scroll indicator — pushed to the right */}
            <div ref={scrollRef} style={{ opacity: 0 }}
                 className="ml-auto flex items-center gap-3">
              <div className="relative w-px h-8 bg-white/15 overflow-hidden">
                <div className="absolute top-0 left-0 w-full bg-white/60"
                     style={{ height: "40%", animation: "scrollLine 1.8s ease-in-out infinite" }} />
              </div>
              <span className="font-body text-[9px] uppercase tracking-[0.25em] text-white/30"
                    style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
                Scroll
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
