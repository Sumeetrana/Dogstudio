"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: "01",
    title: "Nexus",
    subtitle: "Brand Identity + Digital Experience",
    category: "Branding",
    color: "from-[#1a0a0a] to-[#2d0814]",
    accent: "#e8001d",
    year: "2025",
    tags: ["Identity", "Motion", "Web"],
  },
  {
    id: "02",
    title: "Luminary",
    subtitle: "Interactive Campaign · Generative Art",
    category: "Digital",
    color: "from-[#050a1a] to-[#081430]",
    accent: "#0055ff",
    year: "2024",
    tags: ["WebGL", "Interactive", "Campaign"],
  },
  {
    id: "03",
    title: "Axiom",
    subtitle: "Motion Design + Product UI",
    category: "Product",
    color: "from-[#0a0a0a] to-[#181020]",
    accent: "#8b5cf6",
    year: "2024",
    tags: ["Motion", "UI/UX", "3D"],
  },
  {
    id: "04",
    title: "Prism",
    subtitle: "Spatial Experience · XR Installation",
    category: "Spatial",
    color: "from-[#050d0a] to-[#0a1a14]",
    accent: "#10b981",
    year: "2023",
    tags: ["AR/VR", "Spatial", "Art"],
  },
];

export default function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef  = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* Header reveal — fromTo owns the initial state so no inline transform needed */
      const headerInner = headerRef.current!.querySelectorAll<HTMLElement>(".clip-inner");
      gsap.set(headerInner, { y: "105%" });
      ScrollTrigger.create({
        trigger: headerRef.current,
        start: "top 88%",
        onEnter: () => {
          gsap.to(headerInner, {
            y: "0%",
            duration: 1.0,
            stagger: 0.1,
            ease: "power4.out",
          });
        },
      });

      /* Card stagger */
      const cards = cardsRef.current!.querySelectorAll<HTMLElement>(".project-card");
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 70 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none none",
            },
            delay: i % 2 === 0 ? 0 : 0.12,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="bg-ds-black py-32 lg:py-40">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">

        {/* Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20 border-b border-ds-line pb-10">
          <div>
            <div className="clip-wrap mb-4">
              <span
                className="clip-inner font-body text-[11px] uppercase tracking-[0.25em] text-ds-red"
              >
                ✦ Selected Work
              </span>
            </div>
            <div className="clip-wrap">
              <h2
                className="clip-inner font-display font-extrabold uppercase text-ds-white tracking-[-0.04em] leading-none"
                style={{ fontSize: "clamp(2.5rem, 6vw, 6rem)" }}
              >
                Our Projects
              </h2>
            </div>
          </div>
          <p className="max-w-xs font-body text-sm text-ds-grey leading-relaxed">
            A curated selection of recent work across branding, digital experiences, and immersive environments.
          </p>
        </div>

        {/* Project grid — 2 cols on desktop */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} large={i === 0} />
          ))}
        </div>

        {/* View all */}
        <div className="mt-16 flex justify-center">
          <a
            href="#"
            className="group flex items-center gap-4 border border-ds-line hover:border-ds-white/30 px-8 py-4 rounded-full transition-all duration-300 font-body text-sm text-ds-grey hover:text-ds-white tracking-wide"
          >
            View all projects
            <span className="flex items-center justify-center w-7 h-7 rounded-full border border-ds-line group-hover:border-ds-red group-hover:bg-ds-red transition-all duration-300">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ── Individual project card ──────────────────────────────────────── */
function ProjectCard({
  project,
  large,
}: {
  project: (typeof PROJECTS)[number];
  large?: boolean;
}) {
  const cardRef   = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef  = useRef<HTMLHeadingElement>(null);

  const handleEnter = () => {
    gsap.to(overlayRef.current, { opacity: 1, duration: 0.4, ease: "power2.out" });
    gsap.to(cardRef.current, { scale: 0.985, duration: 0.4, ease: "power2.out" });
  };
  const handleLeave = () => {
    gsap.to(overlayRef.current, { opacity: 0, duration: 0.4, ease: "power2.out" });
    gsap.to(cardRef.current, { scale: 1, duration: 0.4, ease: "power2.out" });
  };

  return (
    <div
      className={`project-card opacity-0 group relative overflow-hidden rounded-2xl cursor-pointer ${large ? "md:col-span-2 lg:col-span-1" : ""}`}
      ref={cardRef}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ willChange: "transform" }}
    >
      {/* Visual panel */}
      <div
        className={`relative w-full bg-gradient-to-br ${project.color} flex items-center justify-center`}
        style={{ height: large ? "520px" : "380px" }}
      >
        {/* Abstract geometry decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute rounded-full opacity-20"
            style={{
              width: "280px", height: "280px",
              background: `radial-gradient(circle, ${project.accent} 0%, transparent 70%)`,
              top: "50%", left: "50%",
              transform: "translate(-50%, -50%)",
            }}
          />
          <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 400 300">
            <circle cx="200" cy="150" r="80" fill="none" stroke={project.accent} strokeWidth="0.5" />
            <circle cx="200" cy="150" r="120" fill="none" stroke={project.accent} strokeWidth="0.3" />
            <line x1="0" y1="150" x2="400" y2="150" stroke={project.accent} strokeWidth="0.3" />
            <line x1="200" y1="0" x2="200" y2="300" stroke={project.accent} strokeWidth="0.3" />
          </svg>
        </div>

        {/* Project number — huge watermark */}
        <span
          className="absolute font-display font-extrabold opacity-[0.06] select-none pointer-events-none"
          style={{
            fontSize: "clamp(8rem, 22vw, 22rem)",
            letterSpacing: "-0.06em",
            color: project.accent,
            bottom: "-0.15em",
            right: "0.05em",
            lineHeight: 1,
          }}
        >
          {project.id}
        </span>

        {/* Hover overlay */}
        <div
          ref={overlayRef}
          className="absolute inset-0 opacity-0"
          style={{
            background: `linear-gradient(135deg, ${project.accent}18, transparent)`,
          }}
        />
      </div>

      {/* Info row */}
      <div className="bg-ds-card border border-ds-line/50 border-t-0 rounded-b-2xl p-6 flex items-start justify-between gap-4">
        <div>
          <h3
            ref={titleRef}
            className="font-display font-extrabold uppercase tracking-[-0.03em] text-ds-white group-hover:text-ds-white transition-colors"
            style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}
          >
            {project.title}
          </h3>
          <p className="font-body text-[13px] text-ds-grey mt-1 leading-snug">
            {project.subtitle}
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-body text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border border-ds-line text-ds-grey/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="font-body text-[11px] text-ds-grey/40 tracking-wider">
            {project.year}
          </span>
          <div
            className="w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 group-hover:bg-ds-red group-hover:border-ds-red"
            style={{ borderColor: project.accent + "44" }}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
