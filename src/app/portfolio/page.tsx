"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHero from "@/components/ui/PageHero";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { id: "01", title: "Nexus",      subtitle: "Brand Identity",              category: "Branding", year: "2025", color: "#e8001d", bg: "from-[#1a0505] to-[#2d0810]" },
  { id: "02", title: "Luminary",   subtitle: "Interactive Campaign",        category: "Digital",  year: "2025", color: "#0055ff", bg: "from-[#030818] to-[#071230]" },
  { id: "03", title: "Axiom",      subtitle: "Motion Design + Product UI",  category: "Motion",   year: "2024", color: "#8b5cf6", bg: "from-[#0d0818] to-[#180f2a]" },
  { id: "04", title: "Prism",      subtitle: "XR Spatial Installation",     category: "Spatial",  year: "2024", color: "#10b981", bg: "from-[#030e09] to-[#071a10]" },
  { id: "05", title: "Velocity",   subtitle: "E-Commerce Platform",         category: "Digital",  year: "2024", color: "#f97316", bg: "from-[#180a02] to-[#2a1205]" },
  { id: "06", title: "Orbit",      subtitle: "Mobile App Design",           category: "Branding", year: "2023", color: "#06b6d4", bg: "from-[#020d14] to-[#041825]" },
  { id: "07", title: "Echo",       subtitle: "Sonic Identity System",       category: "Branding", year: "2023", color: "#eab308", bg: "from-[#141002] to-[#241d04]" },
  { id: "08", title: "Titan",      subtitle: "Corporate Rebrand",           category: "Branding", year: "2023", color: "#f2f2f0", bg: "from-[#0f0f0f] to-[#1a1a1a]" },
  { id: "09", title: "Solaris",    subtitle: "WebGL Experience",            category: "Digital",  year: "2022", color: "#ec4899", bg: "from-[#180510] to-[#2a0820]" },
  { id: "10", title: "Meridian",   subtitle: "Immersive Data Visualisation",category: "Spatial",  year: "2022", color: "#0055ff", bg: "from-[#030818] to-[#071230]" },
];

const CATEGORIES = ["All", "Branding", "Digital", "Motion", "Spatial"];

export default function PortfolioPage() {
  const [active, setActive] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current!.querySelectorAll<HTMLElement>(".proj-card");
      gsap.fromTo(cards,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, [active]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current!.querySelectorAll(".proj-card"),
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 88%", once: true },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-ds-black min-h-screen">
      <PageHero
        label="Selected Work"
        title={["Our", "Portfolio"]}
        subtitle="Ten years of shaping brands, experiences and digital worlds for the most ambitious companies on the planet."
      />

      {/* Filter bar */}
      <div className="sticky top-[72px] z-30 bg-ds-black/90 backdrop-blur-md border-b border-ds-line">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="flex items-center gap-1 py-4 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`shrink-0 font-body text-[12px] uppercase tracking-[0.15em] px-5 py-2 rounded-full transition-all duration-250 ${
                  active === cat
                    ? "bg-ds-red text-ds-white"
                    : "text-ds-grey hover:text-ds-white border border-ds-line hover:border-ds-white/20"
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="ml-auto font-body text-[11px] text-ds-grey/40 shrink-0 pl-4">
              {filtered.length} projects
            </span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-12 lg:py-16">
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </main>
  );
}

function ProjectCard({ project }: { project: (typeof PROJECTS)[number] }) {
  const cardRef   = useRef<HTMLDivElement>(null);
  const glowRef   = useRef<HTMLDivElement>(null);

  const onEnter = () => {
    gsap.to(cardRef.current, { scale: 0.97, duration: 0.3, ease: "power2.out" });
    gsap.to(glowRef.current, { opacity: 1, duration: 0.4 });
  };
  const onLeave = () => {
    gsap.to(cardRef.current, { scale: 1, duration: 0.4, ease: "power2.out" });
    gsap.to(glowRef.current, { opacity: 0, duration: 0.4 });
  };

  return (
    <div
      ref={cardRef}
      className="proj-card group cursor-pointer overflow-hidden rounded-2xl border border-ds-line hover:border-ds-white/10 transition-colors duration-300"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      style={{ willChange: "transform" }}
    >
      {/* Visual */}
      <div
        className={`relative w-full h-64 bg-gradient-to-br ${project.bg} overflow-hidden`}
      >
        {/* Glow */}
        <div
          ref={glowRef}
          className="absolute inset-0 opacity-0"
          style={{ background: `radial-gradient(ellipse at center, ${project.color}22 0%, transparent 65%)` }}
        />
        {/* Decorative rings */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.12]" viewBox="0 0 400 256">
          <circle cx="200" cy="128" r="70"  fill="none" stroke={project.color} strokeWidth="0.6" />
          <circle cx="200" cy="128" r="100" fill="none" stroke={project.color} strokeWidth="0.4" />
          <circle cx="200" cy="128" r="130" fill="none" stroke={project.color} strokeWidth="0.3" />
        </svg>
        {/* Project number watermark */}
        <span
          className="absolute font-display font-extrabold opacity-[0.05] select-none pointer-events-none"
          style={{
            fontSize: "12rem", color: project.color,
            bottom: "-0.2em", right: "0.05em",
            lineHeight: 1, letterSpacing: "-0.06em",
          }}
        >
          {project.id}
        </span>
        {/* Category badge */}
        <span className="absolute top-4 right-4 font-body text-[10px] uppercase tracking-[0.15em] px-3 py-1 rounded-full border"
          style={{ borderColor: project.color + "40", color: project.color }}>
          {project.category}
        </span>
      </div>

      {/* Info */}
      <div className="bg-ds-card p-6 flex items-end justify-between gap-4">
        <div>
          <h3 className="font-display font-extrabold uppercase text-ds-white tracking-[-0.03em] text-2xl leading-none group-hover:text-ds-red transition-colors duration-300">
            {project.title}
          </h3>
          <p className="font-body text-[13px] text-ds-grey mt-1.5">{project.subtitle}</p>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="font-body text-[11px] text-ds-grey/40">{project.year}</span>
          <div
            className="w-8 h-8 rounded-full border border-ds-line flex items-center justify-center group-hover:bg-ds-red group-hover:border-ds-red transition-all duration-300"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
