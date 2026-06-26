"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface PageHeroProps {
  label: string;
  title: string[];
  subtitle?: string;
  align?: "left" | "center";
  accent?: string;
}

export default function PageHero({
  label,
  title,
  subtitle,
  align = "left",
  accent = "#e8001d",
}: PageHeroProps) {
  const wrapRef    = useRef<HTMLDivElement>(null);
  const labelRef   = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const inners = wrapRef.current!.querySelectorAll<HTMLElement>(".clip-inner");
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(labelRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6 },
        0.3
      )
      .fromTo(inners,
        { y: "105%" },
        { y: "0%", duration: 1.0, stagger: 0.08 },
        0.45
      );

      if (subtitleRef.current) {
        tl.fromTo(subtitleRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.7 },
          0.9
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`pt-[72px] pb-16 lg:pb-20 border-b border-ds-line ${align === "center" ? "text-center" : ""}`}
    >
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 pt-16 lg:pt-24">
        {/* Label */}
        <span
          ref={labelRef}
          style={{ opacity: 0, color: accent }}
          className="inline-flex items-center gap-2 font-body text-[11px] uppercase tracking-[0.25em] mb-8"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-current" />
          {label}
        </span>

        {/* Title lines */}
        <div className={align === "center" ? "flex flex-col items-center" : ""}>
          {title.map((line, i) => (
            <div key={i} className="clip-wrap" style={{ lineHeight: 0.88 }}>
              <h1
                className="clip-inner font-display font-extrabold uppercase tracking-[-0.04em] text-ds-white"
                style={{ fontSize: "clamp(3rem, 7vw, 9rem)", display: "block" }}
              >
                {line}
              </h1>
            </div>
          ))}
        </div>

        {/* Subtitle */}
        {subtitle && (
          <p
            ref={subtitleRef}
            style={{ opacity: 0 }}
            className={`mt-8 font-body text-[15px] leading-[1.75] text-ds-grey max-w-lg ${align === "center" ? "mx-auto" : ""}`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
