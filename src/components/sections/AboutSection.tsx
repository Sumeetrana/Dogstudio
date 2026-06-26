"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 9,   suffix: "+", label: "Years of craft"    },
  { value: 200, suffix: "+", label: "Projects delivered" },
  { value: 42,  suffix: "",  label: "Industry awards"   },
  { value: 18,  suffix: "",  label: "Countries reached" },
];

const SERVICES = [
  "Brand Identity",
  "Digital Strategy",
  "Motion Design",
  "WebGL / 3D",
  "UX Research",
  "Art Direction",
];

export default function AboutSection() {
  const sectionRef   = useRef<HTMLElement>(null);
  const statRefs     = useRef<(HTMLSpanElement | null)[]>([]);
  const marqueeRef   = useRef<HTMLDivElement>(null);
  const headerRef    = useRef<HTMLDivElement>(null);
  const bodyRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ── Marquee (auto-scrolling text) ── */
      if (marqueeRef.current) {
        const inner = marqueeRef.current.querySelector<HTMLElement>(".marquee-inner");
        if (inner) {
          gsap.to(inner, {
            x: "-50%",
            duration: 18,
            ease: "none",
            repeat: -1,
          });
        }
      }

      /* ── Header clip reveal ── */
      const headerItems = headerRef.current!.querySelectorAll<HTMLElement>(".clip-inner");
      ScrollTrigger.create({
        trigger: headerRef.current,
        start: "top 85%",
        onEnter: () => {
          gsap.to(headerItems, {
            y: "0%",
            skewY: 0,
            duration: 1.1,
            stagger: 0.1,
            ease: "power4.out",
          });
        },
      });

      /* ── Body content fade ── */
      gsap.fromTo(
        bodyRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: bodyRef.current,
            start: "top 88%",
          },
        }
      );

      /* ── Number counters ── */
      statRefs.current.forEach((el, i) => {
        if (!el) return;
        const target = STATS[i].value;
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          onEnter: () => {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                if (el) el.textContent = Math.round(obj.val).toString();
              },
            });
          },
          once: true,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="bg-ds-dark overflow-hidden">

      {/* ── Marquee banner ──────────────────────────────────────── */}
      <div
        ref={marqueeRef}
        className="border-y border-ds-line py-5 overflow-hidden"
      >
        <div className="marquee-inner flex items-center gap-10 whitespace-nowrap w-max">
          {Array(4).fill(null).map((_, ri) =>
            SERVICES.concat(SERVICES).map((s, si) => (
              <span
                key={`${ri}-${si}`}
                className="font-display font-bold uppercase text-ds-white/10 tracking-[0.12em] text-sm flex items-center gap-10"
              >
                {s}
                <span className="text-ds-red">✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-32 lg:py-44">

        {/* ── Header ───────────────────────────────────────────── */}
        <div ref={headerRef} className="mb-20 max-w-5xl">
          <div className="clip-wrap mb-4">
            <span
              className="clip-inner font-body text-[11px] uppercase tracking-[0.25em] text-ds-red"
              style={{ transform: "translateY(100%)" }}
            >
              ✦ About the Studio
            </span>
          </div>
          <div className="clip-wrap">
            <h2
              className="clip-inner font-display font-extrabold uppercase text-ds-white tracking-[-0.04em] leading-[0.88]"
              style={{
                fontSize: "clamp(2.6rem, 7vw, 7.5rem)",
                transform: "translateY(105%)",
              }}
            >
              We believe design
            </h2>
          </div>
          <div className="clip-wrap">
            <h2
              className="clip-inner font-display font-extrabold uppercase text-ds-white/20 tracking-[-0.04em] leading-[0.88]"
              style={{
                fontSize: "clamp(2.6rem, 7vw, 7.5rem)",
                transform: "translateY(105%)",
              }}
            >
              changes the world
            </h2>
          </div>
        </div>

        {/* ── Body content ─────────────────────────────────────── */}
        <div
          ref={bodyRef}
          style={{ opacity: 0 }}
          className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-20 items-start"
        >
          {/* Left: Description */}
          <div>
            <p className="font-body text-[16px] leading-[1.85] text-ds-grey mb-8">
              Dog Studio is an independent creative agency founded on the belief that exceptional
              design is the most powerful tool for shaping culture and driving meaningful change.
            </p>
            <p className="font-body text-[16px] leading-[1.85] text-ds-grey mb-12">
              We partner with ambitious brands to craft experiences that don&apos;t just look beautiful —
              they perform, connect, and endure. From brand genesis to digital activation, we bring
              vision into vivid reality.
            </p>

            {/* Service list */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-3">
              {SERVICES.map((s) => (
                <div key={s} className="flex items-center gap-2.5 group">
                  <span className="w-1 h-1 rounded-full bg-ds-red group-hover:scale-150 transition-transform duration-300" />
                  <span className="font-body text-[13px] text-ds-grey group-hover:text-ds-white transition-colors duration-300 tracking-wide">
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-px bg-ds-line rounded-2xl overflow-hidden">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="bg-ds-dark p-8 flex flex-col justify-between gap-4 hover:bg-ds-card transition-colors duration-300"
              >
                <div className="font-display font-extrabold text-ds-white tracking-[-0.04em]"
                  style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
                >
                  <span
                    ref={(el) => { statRefs.current[i] = el; }}
                  >
                    0
                  </span>
                  <span className="text-ds-red">{stat.suffix}</span>
                </div>
                <p className="font-body text-[12px] uppercase tracking-[0.18em] text-ds-grey">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom separator */}
      <div className="section-line mx-8 lg:mx-16" />
    </section>
  );
}
