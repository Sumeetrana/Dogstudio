"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHero from "@/components/ui/PageHero";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const TEAM = [
  { name: "Thomas Vanhaute",  role: "Founder & Creative Director", location: "Brussels" },
  { name: "Sarah Chen",       role: "Design Lead",                 location: "Brussels" },
  { name: "Marc Durand",      role: "Technical Director",          location: "Paris"    },
  { name: "Lena Kovács",      role: "Strategy Director",           location: "London"   },
  { name: "James Wu",         role: "Lead Developer",              location: "Remote"   },
  { name: "Sofia Martins",    role: "Art Director",                location: "Brussels" },
];

const VALUES = [
  {
    num: "01",
    title: "Craft",
    body: "We obsess over every pixel, every frame, every micro-interaction. Excellence is not a standard — it is the only option.",
  },
  {
    num: "02",
    title: "Boldness",
    body: "Safe design is forgotten design. We push boundaries, challenge conventions, and make work that demands attention.",
  },
  {
    num: "03",
    title: "Empathy",
    body: "Technology is nothing without people. Every decision is filtered through the human lens — feeling before function.",
  },
  {
    num: "04",
    title: "Curiosity",
    body: "We never stop learning. Emerging tools, shifting cultures, new aesthetics — we absorb everything and reflect it in our work.",
  },
];

const AWARDS = [
  { year: "2025", title: "Awwwards SOTD ×4",          org: "Awwwards"          },
  { year: "2024", title: "FWA Site of the Year",       org: "FWA"               },
  { year: "2024", title: "Cannes Lions Gold",          org: "Cannes Lions"      },
  { year: "2023", title: "D&AD Graphite Pencil",       org: "D&AD"              },
  { year: "2023", title: "Webby Award — Best Design",  org: "The Webby Awards"  },
  { year: "2022", title: "CSS Design Awards WOTD ×8",  org: "CSS Design Awards" },
];

export default function AboutPage() {
  const teamRef  = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const awardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Team cards */
      gsap.fromTo(
        teamRef.current!.querySelectorAll(".team-card"),
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out",
          scrollTrigger: { trigger: teamRef.current, start: "top 85%" },
        }
      );

      /* Value items */
      gsap.fromTo(
        valuesRef.current!.querySelectorAll(".value-item"),
        { opacity: 0, x: -24 },
        {
          opacity: 1, x: 0, duration: 0.7, stagger: 0.1, ease: "power3.out",
          scrollTrigger: { trigger: valuesRef.current, start: "top 85%" },
        }
      );

      /* Award rows */
      gsap.fromTo(
        awardsRef.current!.querySelectorAll(".award-row"),
        { opacity: 0, y: 16 },
        {
          opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: "power2.out",
          scrollTrigger: { trigger: awardsRef.current, start: "top 88%" },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-ds-black min-h-screen">
      <PageHero
        label="About the Studio"
        title={["We Are", "Dog Studio"]}
        subtitle="An independent creative studio founded in 2015 on the belief that exceptional design is the most powerful force for cultural change."
      />

      {/* ── Story ───────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 lg:px-16 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="font-body text-[16px] leading-[1.9] text-ds-grey mb-6">
              Dog Studio was born out of a shared frustration: too much design that was technically
              proficient but emotionally inert. We set out to build a studio where strategy, craft,
              and technology converge to create work that actually moves people.
            </p>
            <p className="font-body text-[16px] leading-[1.9] text-ds-grey mb-6">
              Over nine years we have partnered with startups, cultural institutions, and Fortune
              500 companies across 18 countries. The common thread: ambitious clients who understand
              that extraordinary work requires extraordinary collaboration.
            </p>
            <p className="font-body text-[16px] leading-[1.9] text-ds-grey">
              Today we are a team of 24 creatives, strategists, and engineers based primarily in
              Brussels with studios in London and remote contributors worldwide.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { val: "9+",  label: "Years" },
              { val: "24",  label: "Team members" },
              { val: "200+",label: "Projects" },
              { val: "18",  label: "Countries" },
            ].map(({ val, label }) => (
              <div key={label} className="bg-ds-card border border-ds-line rounded-2xl p-8">
                <p className="font-display font-extrabold text-ds-white tracking-[-0.04em]"
                   style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
                  {val}
                </p>
                <p className="font-body text-[11px] uppercase tracking-[0.2em] text-ds-grey mt-2">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-line mx-8 lg:mx-16" />

      {/* ── Values ──────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 lg:px-16 py-24 lg:py-32">
        <div className="flex items-end justify-between mb-16">
          <h2 className="font-display font-extrabold uppercase text-ds-white tracking-[-0.04em]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 5rem)" }}>
            How we work
          </h2>
          <span className="font-body text-[11px] uppercase tracking-[0.2em] text-ds-red hidden md:block">
            ✦ Our Values
          </span>
        </div>
        <div ref={valuesRef} className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ds-line">
          {VALUES.map((v) => (
            <div key={v.num} className="value-item bg-ds-black p-10 hover:bg-ds-card transition-colors duration-300">
              <span className="font-body text-[11px] text-ds-red tracking-[0.2em] uppercase mb-4 block">
                {v.num}
              </span>
              <h3 className="font-display font-extrabold text-ds-white uppercase tracking-[-0.03em] mb-4"
                  style={{ fontSize: "clamp(1.8rem, 3vw, 3rem)" }}>
                {v.title}
              </h3>
              <p className="font-body text-[14px] text-ds-grey leading-[1.8]">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="section-line mx-8 lg:mx-16" />

      {/* ── Team ────────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 lg:px-16 py-24 lg:py-32">
        <div className="flex items-end justify-between mb-16">
          <h2 className="font-display font-extrabold uppercase text-ds-white tracking-[-0.04em]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 5rem)" }}>
            The people
          </h2>
          <Link href="/careers"
            className="hidden md:flex items-center gap-2 font-body text-sm text-ds-grey hover:text-ds-white transition-colors tracking-wide group">
            We&apos;re hiring
            <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
          </Link>
        </div>
        <div ref={teamRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEAM.map((person) => (
            <div key={person.name}
              className="team-card group bg-ds-card border border-ds-line rounded-2xl p-8 hover:border-ds-red/30 transition-all duration-300 cursor-default">
              {/* Avatar placeholder */}
              <div className="w-14 h-14 rounded-full bg-ds-line mb-6 flex items-center justify-center overflow-hidden group-hover:ring-2 ring-ds-red/30 transition-all duration-300">
                <span className="font-display font-extrabold text-xl text-ds-grey">
                  {person.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-ds-white tracking-[-0.02em] leading-tight">
                {person.name}
              </h3>
              <p className="font-body text-[13px] text-ds-grey mt-1">{person.role}</p>
              <span className="inline-flex items-center gap-1.5 mt-4 font-body text-[11px] uppercase tracking-[0.15em] text-ds-grey/50">
                <span className="w-1 h-1 rounded-full bg-ds-red/60" />
                {person.location}
              </span>
            </div>
          ))}
        </div>
      </section>

      <div className="section-line mx-8 lg:mx-16" />

      {/* ── Awards ──────────────────────────────────────────────────── */}
      <section className="max-w-[1440px] mx-auto px-8 lg:px-16 py-24 lg:py-32">
        <div className="flex items-end justify-between mb-16">
          <h2 className="font-display font-extrabold uppercase text-ds-white tracking-[-0.04em]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 5rem)" }}>
            Recognition
          </h2>
          <span className="font-body text-[11px] uppercase tracking-[0.2em] text-ds-red hidden md:block">
            ✦ Awards
          </span>
        </div>
        <div ref={awardsRef}>
          {AWARDS.map((a, i) => (
            <div key={i}
              className="award-row flex items-center justify-between py-6 border-b border-ds-line group hover:px-4 transition-all duration-300">
              <div className="flex items-center gap-8">
                <span className="font-body text-[13px] text-ds-grey/50 w-10">{a.year}</span>
                <span className="font-display font-bold text-ds-white text-lg tracking-[-0.02em] group-hover:text-ds-red transition-colors duration-300">
                  {a.title}
                </span>
              </div>
              <span className="font-body text-[12px] text-ds-grey/50 tracking-wide">{a.org}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <section className="border-t border-ds-line">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="font-display font-extrabold uppercase text-ds-white tracking-[-0.03em]"
             style={{ fontSize: "clamp(1.5rem, 3vw, 3.5rem)" }}>
            Want to work with us?
          </p>
          <Link href="/contact"
            className="group flex items-center gap-3 bg-ds-red text-ds-white font-display font-bold text-sm uppercase tracking-[0.1em] px-8 py-4 rounded-full hover:bg-ds-white hover:text-ds-black transition-all duration-300">
            Start a project
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none"
              className="transition-transform duration-300 group-hover:translate-x-0.5">
              <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
          </Link>
        </div>
      </section>
    </main>
  );
}
