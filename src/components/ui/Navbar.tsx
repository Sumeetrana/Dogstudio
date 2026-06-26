"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

const NAV_LINKS = [
  { label: "Work",    href: "/portfolio" },
  { label: "Studio",  href: "/about"     },
  { label: "Journal", href: "/journal"   },
  { label: "Contact", href: "/contact"   },
];

export default function Navbar() {
  const navRef     = useRef<HTMLElement>(null);
  const logoRef    = useRef<HTMLDivElement>(null);
  const linksRef   = useRef<HTMLUListElement>(null);
  const ctaRef     = useRef<HTMLAnchorElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuLinksRef = useRef<HTMLUListElement>(null);
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* ── Entrance animation ─────────────────────────────────────────── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.6 });
      tl.fromTo(logoRef.current,
        { opacity: 0, x: -16 },
        { opacity: 1, x: 0, duration: 0.7, ease: "power3.out" }
      )
      .fromTo(linksRef.current!.querySelectorAll("li"),
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(ctaRef.current,
        { opacity: 0, x: 16 },
        { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" },
        "-=0.3"
      );
    }, navRef);

    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* ── Full-screen menu toggle ────────────────────────────────────── */
  const toggle = () => {
    const next = !open;
    setOpen(next);

    const overlay = overlayRef.current!;
    const items   = menuLinksRef.current!.querySelectorAll("li");

    if (next) {
      gsap.set(overlay, { display: "flex" });
      gsap.fromTo(overlay,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power4.inOut" }
      );
      gsap.fromTo(items,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out", delay: 0.3 }
      );
    } else {
      gsap.to(items,
        { opacity: 0, y: -20, duration: 0.25, stagger: 0.04, ease: "power2.in" }
      );
      gsap.to(overlay, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.55,
        ease: "power4.inOut",
        delay: 0.15,
        onComplete: () => gsap.set(overlay, { display: "none" }),
      });
    }
  };

  return (
    <>
      {/* ── Main bar ──────────────────────────────────────────────── */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-16 h-[72px] transition-colors duration-500 ${
          scrolled || open ? "bg-ds-black/95 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div ref={logoRef} style={{ opacity: 0 }}>
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="w-7 h-7 bg-ds-red flex items-center justify-center rounded-[4px]">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 1h4.5a4.5 4.5 0 0 1 0 9H1V1Z" fill="white" />
                <circle cx="9.5" cy="9.5" r="2" fill="white" />
              </svg>
            </span>
            <span className="font-display font-extrabold text-base tracking-[-0.03em] text-ds-white uppercase leading-none">
              Dog Studio
            </span>
          </Link>
        </div>

        {/* Desktop links */}
        <ul ref={linksRef} className="hidden md:flex items-center gap-9 list-none">
          {NAV_LINKS.map((l) => (
            <li key={l.label} style={{ opacity: 0 }}>
              <Link
                href={l.href}
                className="font-body text-[13px] text-ds-grey hover:text-ds-white transition-colors duration-300 tracking-wide"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-5">
          <Link
            ref={ctaRef}
            href="/contact"
            style={{ opacity: 0 }}
            className="hidden md:flex items-center gap-2 border border-ds-white/15 hover:border-ds-red/60 hover:bg-ds-red/8 transition-all duration-300 px-5 py-2 rounded-full text-[13px] font-body text-ds-white/70 hover:text-ds-white"
          >
            Let&apos;s Talk
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </Link>

          {/* Hamburger — SVG-based for reliable cross-browser rendering */}
          <button
            onClick={toggle}
            className="relative flex items-center justify-center w-9 h-9"
            aria-label="Toggle menu"
          >
            <svg
              width="24" height="14" viewBox="0 0 24 14"
              fill="none" xmlns="http://www.w3.org/2000/svg"
              className="overflow-visible"
            >
              {/* Top line */}
              <line
                x1="0" y1="1" x2="24" y2="1"
                stroke="white" strokeWidth="1.5" strokeLinecap="round"
                style={{
                  transformOrigin: "12px 1px",
                  transition: "transform 0.35s cubic-bezier(0.65,0,0.35,1)",
                  transform: open ? "rotate(45deg) translateY(6px)" : "none",
                }}
              />
              {/* Middle line */}
              <line
                x1="4" y1="7" x2="24" y2="7"
                stroke="white" strokeWidth="1.5" strokeLinecap="round"
                style={{
                  transition: "opacity 0.2s, transform 0.35s",
                  opacity: open ? 0 : 1,
                  transform: open ? "translateX(4px)" : "none",
                }}
              />
              {/* Bottom line */}
              <line
                x1="0" y1="13" x2="24" y2="13"
                stroke="white" strokeWidth="1.5" strokeLinecap="round"
                style={{
                  transformOrigin: "12px 13px",
                  transition: "transform 0.35s cubic-bezier(0.65,0,0.35,1)",
                  transform: open ? "rotate(-45deg) translateY(-6px)" : "none",
                }}
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* ── Full-screen overlay menu ───────────────────────────────── */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-40 bg-ds-black hidden flex-col justify-center px-8 lg:px-16"
        style={{ clipPath: "inset(0 0 100% 0)" }}
      >
        {/* Decorative label */}
        <span className="font-body text-ds-grey/40 text-xs uppercase tracking-[0.2em] mb-12">
          Navigation
        </span>

        <ul ref={menuLinksRef} className="list-none space-y-2">
          {NAV_LINKS.map((l, i) => (
            <li key={l.label} style={{ opacity: 0, transform: "translateY(40px)" }}>
              <Link
                href={l.href}
                onClick={toggle}
                className="group flex items-baseline gap-6 font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-ds-white/20 hover:text-ds-white transition-colors duration-400"
                style={{ fontSize: "clamp(3rem, 9vw, 9rem)" }}
              >
                <span className="text-[clamp(0.75rem,1vw,1rem)] font-body font-normal tracking-widest text-ds-grey/40 group-hover:text-ds-red transition-colors duration-300">
                  0{i + 1}
                </span>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Footer row */}
        <div className="absolute bottom-10 left-8 lg:left-16 right-8 lg:right-16 flex items-center justify-between border-t border-ds-line pt-6">
          <span className="font-body text-ds-grey/40 text-xs tracking-wider">
            © 2025 Dog Studio
          </span>
          <div className="flex gap-6">
            {["Instagram", "Dribbble", "LinkedIn"].map((s) => (
              <a key={s} href="#" className="font-body text-xs text-ds-grey/40 hover:text-ds-white transition-colors duration-300 tracking-wide">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
