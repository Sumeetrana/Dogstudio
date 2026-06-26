"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SOCIALS = [
  { label: "Instagram",  href: "#" },
  { label: "Dribbble",   href: "#" },
  { label: "LinkedIn",   href: "#" },
  { label: "Behance",    href: "#" },
];

export default function ContactSection() {
  const sectionRef  = useRef<HTMLElement>(null);
  const headRef     = useRef<HTMLDivElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = headRef.current!.querySelectorAll<HTMLElement>(".clip-inner");
      ScrollTrigger.create({
        trigger: headRef.current,
        start: "top 85%",
        onEnter: () => {
          gsap.to(items, {
            y: "0%",
            skewY: 0,
            duration: 1.1,
            stagger: 0.1,
            ease: "power4.out",
          });
        },
      });

      gsap.fromTo(ctaRef.current,
        { opacity: 0, y: 24 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: ctaRef.current, start: "top 88%" },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="bg-ds-black pt-32 lg:pt-44 pb-0">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">

        {/* Tag */}
        <p className="font-body text-[11px] uppercase tracking-[0.25em] text-ds-red mb-10">
          ✦ Get in touch
        </p>

        {/* Big CTA headline */}
        <div ref={headRef} className="mb-16">
          {["Let's create", "something", "extraordinary."].map((line) => (
            <div key={line} className="clip-wrap leading-[0.85] overflow-hidden">
              <span
                className="clip-inner block font-display font-extrabold uppercase text-ds-white tracking-[-0.04em]"
                style={{
                  fontSize: "clamp(3rem, 9.5vw, 11rem)",
                  transform: "translateY(105%)",
                }}
              >
                {line}
              </span>
            </div>
          ))}
        </div>

        {/* Contact info + email button */}
        <div
          ref={ctaRef}
          style={{ opacity: 0 }}
          className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 border-t border-ds-line pt-12 pb-16"
        >
          {/* Left: email */}
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.2em] text-ds-grey mb-3">
              Say hello
            </p>
            <a
              href="mailto:hello@dogstudio.co"
              className="group flex items-center gap-3 font-display font-bold text-ds-white hover:text-ds-red transition-colors duration-300"
              style={{ fontSize: "clamp(1.1rem, 2.5vw, 2rem)" }}
            >
              hello@dogstudio.co
              <svg
                width="20" height="20" viewBox="0 0 20 20" fill="none"
                className="transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
              >
                <path d="M3 17L17 3M17 3H7M17 3V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </a>
          </div>

          {/* Center: CTA button */}
          <a
            href="mailto:hello@dogstudio.co"
            className="group relative flex items-center justify-center w-40 h-40 rounded-full bg-ds-red hover:bg-ds-white transition-colors duration-500 overflow-hidden"
          >
            <span className="font-display font-extrabold text-center text-[11px] uppercase tracking-[0.15em] text-ds-white group-hover:text-ds-black transition-colors duration-500 leading-tight z-10">
              Start a<br />project
            </span>
            {/* Ring animation */}
            <span className="absolute inset-[-1px] rounded-full border border-ds-red/40 scale-100 group-hover:scale-110 transition-transform duration-500" />
          </a>

          {/* Right: Social links */}
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.2em] text-ds-grey mb-3">
              Follow us
            </p>
            <ul className="list-none flex flex-col gap-1.5">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="font-body text-sm text-ds-grey hover:text-ds-white transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="block w-3 h-px bg-current opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0" />
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Footer bar ────────────────────────────────────────────── */}
      <footer className="border-t border-ds-line">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-7 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo mark */}
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 bg-ds-red flex items-center justify-center rounded-[3px]">
              <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                <path d="M1 1h4.5a4.5 4.5 0 0 1 0 9H1V1Z" fill="white" />
                <circle cx="9.5" cy="9.5" r="2" fill="white" />
              </svg>
            </span>
            <span className="font-display font-extrabold text-sm uppercase tracking-[-0.02em] text-ds-white/60">
              Dog Studio
            </span>
          </div>

          <p className="font-body text-[12px] text-ds-grey/40 tracking-wide text-center">
            © 2025 Dog Studio. All rights reserved.
          </p>

          <div className="flex items-center gap-1 font-body text-[11px] text-ds-grey/40 tracking-wide">
            <span>Crafted with</span>
            <span className="text-ds-red mx-0.5">♥</span>
            <span>in Brussels</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
