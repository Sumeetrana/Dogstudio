"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHero from "@/components/ui/PageHero";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const ROLES = [
  {
    id: 1,
    title: "Senior UI/UX Designer",
    dept: "Design",
    location: "Brussels, Belgium",
    type: "Full-time",
    description:
      "You will own design systems, lead client presentations, and mentor junior designers. You bring strong visual thinking and systematic rigour to every project.",
    requirements: [
      "5+ years of UI/UX experience at a studio or agency",
      "Expert-level Figma skills",
      "Portfolio demonstrating high-craft interface design",
      "Experience with design systems at scale",
    ],
  },
  {
    id: 2,
    title: "Three.js / WebGL Developer",
    dept: "Engineering",
    location: "Remote",
    type: "Full-time",
    description:
      "Build immersive real-time 3D experiences for the web. You are fluent in GLSL, obsessed with performance, and push what browsers can render.",
    requirements: [
      "3+ years of Three.js / WebGL production experience",
      "Strong GLSL shader writing",
      "React Three Fiber experience a plus",
      "Published live work demonstrating WebGL craft",
    ],
  },
  {
    id: 3,
    title: "Motion Designer",
    dept: "Design",
    location: "Brussels, Belgium",
    type: "Full-time",
    description:
      "Craft animations from concept to delivery: brand films, UI motion, and scroll-driven web experiences. You understand timing, easing, and narrative.",
    requirements: [
      "4+ years of professional motion design experience",
      "After Effects, Cinema 4D, or Blender proficiency",
      "Understanding of GSAP for web animation",
      "Strong sense of rhythm and visual pacing",
    ],
  },
  {
    id: 4,
    title: "Brand Strategist",
    dept: "Strategy",
    location: "London, UK",
    type: "Full-time",
    description:
      "Shape brand narratives for ambitious clients from first discovery to final guidelines. You connect business objectives to cultural resonance.",
    requirements: [
      "5+ years of brand strategy experience",
      "Agency or consultancy background preferred",
      "Excellent written and presentation skills",
      "Experience with global or challenger brands",
    ],
  },
];

const PERKS = [
  { icon: "✦", title: "Remote-friendly",   body: "Work from Brussels, London, or anywhere. We measure output, not hours logged." },
  { icon: "◆", title: "Studio budget",     body: "€2,000 annual budget for tools, courses, conferences, and creative fuel." },
  { icon: "●", title: "Award exposure",    body: "Work that regularly wins Awwwards, FWA, Cannes Lions, and D&AD." },
  { icon: "▲", title: "Small team",        body: "24 people. Your voice matters and your decisions ship." },
  { icon: "■", title: "Profit sharing",    body: "A transparent bonus tied to studio performance, paid quarterly." },
  { icon: "◉", title: "Sabbatical",        body: "Four-week paid sabbatical after every three years — no strings." },
];

export default function CareersPage() {
  const [openId, setOpenId] = useState<number | null>(null);
  const perksRef = useRef<HTMLDivElement>(null);
  const rolesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        perksRef.current!.querySelectorAll(".perk-item"),
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: perksRef.current, start: "top 85%" },
        }
      );
      gsap.fromTo(
        rolesRef.current!.querySelectorAll(".role-row"),
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.55, stagger: 0.09, ease: "power3.out",
          scrollTrigger: { trigger: rolesRef.current, start: "top 88%" },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-ds-black min-h-screen">
      <PageHero
        label="Careers"
        title={["Work With Us"]}
        subtitle="We are building a studio where exceptional talent does the most meaningful work of their careers. See if there's a place for you."
      />

      {/* Open roles count */}
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 pt-16 pb-6">
        <div className="flex items-center gap-4">
          <span className="font-display font-extrabold text-ds-white" style={{ fontSize: "clamp(3rem, 5vw, 6rem)", letterSpacing: "-0.04em" }}>
            {ROLES.length}
          </span>
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.2em] text-ds-red">Open positions</p>
            <p className="font-body text-[13px] text-ds-grey mt-0.5">across Design, Engineering and Strategy</p>
          </div>
        </div>
      </div>

      {/* Role listings */}
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 pb-12">
        <div ref={rolesRef} className="border-t border-ds-line">
          {ROLES.map((role) => {
            const isOpen = openId === role.id;
            return (
              <div key={role.id} className="role-row border-b border-ds-line">
                {/* Header row */}
                <button
                  className="w-full flex items-center justify-between py-7 text-left group"
                  onClick={() => setOpenId(isOpen ? null : role.id)}
                >
                  <div className="flex items-center gap-6 min-w-0">
                    <span className="font-body text-[11px] uppercase tracking-[0.15em] text-ds-grey/50 shrink-0 hidden sm:block">
                      {role.dept}
                    </span>
                    <h3 className="font-display font-bold text-ds-white uppercase tracking-[-0.02em] group-hover:text-ds-red transition-colors duration-300 truncate"
                        style={{ fontSize: "clamp(1.1rem, 2.5vw, 2rem)" }}>
                      {role.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-6 shrink-0 ml-4">
                    <span className="hidden md:flex items-center gap-1.5 font-body text-[12px] text-ds-grey/50">
                      <span className="w-1 h-1 rounded-full bg-green-400" />
                      {role.location}
                    </span>
                    <span className="font-body text-[11px] text-ds-grey/40 hidden lg:block">{role.type}</span>
                    <div
                      className="w-8 h-8 rounded-full border border-ds-line flex items-center justify-center transition-all duration-300 group-hover:border-ds-red"
                      style={{ transform: isOpen ? "rotate(45deg)" : "none", transition: "transform 0.3s" }}
                    >
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M5 1v8M1 5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
                      </svg>
                    </div>
                  </div>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <div className="pb-10 pl-0 sm:pl-[calc(theme(spacing.6)+theme(spacing.6)+2px)]">
                    <p className="font-body text-[14px] text-ds-grey leading-[1.8] mb-6 max-w-2xl">
                      {role.description}
                    </p>
                    <div className="mb-8">
                      <p className="font-body text-[11px] uppercase tracking-[0.2em] text-ds-grey mb-4">Requirements</p>
                      <ul className="space-y-2">
                        {role.requirements.map((req) => (
                          <li key={req} className="flex items-start gap-3 font-body text-[13px] text-ds-grey">
                            <span className="text-ds-red mt-1 shrink-0">→</span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-3 bg-ds-red text-ds-white font-display font-bold text-sm uppercase tracking-[0.1em] px-7 py-3.5 rounded-full hover:bg-ds-white hover:text-ds-black transition-all duration-300"
                    >
                      Apply for this role
                      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                        <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                      </svg>
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="section-line mx-8 lg:mx-16" />

      {/* Perks */}
      <section className="max-w-[1440px] mx-auto px-8 lg:px-16 py-24 lg:py-32">
        <div className="flex items-end justify-between mb-16">
          <h2 className="font-display font-extrabold uppercase text-ds-white tracking-[-0.04em]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 5rem)" }}>
            Why Dog Studio
          </h2>
          <span className="font-body text-[11px] uppercase tracking-[0.2em] text-ds-red hidden md:block">
            ✦ The Package
          </span>
        </div>
        <div ref={perksRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PERKS.map((perk) => (
            <div key={perk.title}
              className="perk-item bg-ds-card border border-ds-line rounded-2xl p-8 hover:border-ds-red/20 transition-colors duration-300">
              <span className="block text-ds-red text-2xl mb-5">{perk.icon}</span>
              <h3 className="font-display font-bold text-ds-white text-xl tracking-[-0.02em] mb-3">{perk.title}</h3>
              <p className="font-body text-[13px] text-ds-grey leading-[1.75]">{perk.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-ds-line">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-20 text-center">
          <p className="font-body text-[11px] uppercase tracking-[0.25em] text-ds-red mb-6">Don&apos;t see a fit?</p>
          <h2 className="font-display font-extrabold uppercase text-ds-white tracking-[-0.04em] mb-6"
              style={{ fontSize: "clamp(2rem, 4vw, 5rem)" }}>
            Send a speculative brief
          </h2>
          <p className="font-body text-[15px] text-ds-grey max-w-md mx-auto mb-10 leading-relaxed">
            If you believe you have something unique to bring to the studio, we always want to hear from exceptional people.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-3 border border-ds-white/20 hover:border-ds-red hover:bg-ds-red/10 text-ds-white font-display font-bold text-sm uppercase tracking-[0.1em] px-8 py-4 rounded-full transition-all duration-300">
            Get in touch
          </Link>
        </div>
      </section>
    </main>
  );
}
