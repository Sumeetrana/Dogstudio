"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHero from "@/components/ui/PageHero";

gsap.registerPlugin(ScrollTrigger);

const ARTICLES = [
  {
    id: 1,
    title: "The Future of Immersive Branding",
    excerpt: "As WebGL matures and headsets proliferate, brands that fail to think spatially will be left behind. We explore what immersive identity systems look like in practice.",
    category: "Design",
    date: "June 2025",
    readTime: "7 min read",
    featured: true,
  },
  {
    id: 2,
    title: "WebGL and the Next Generation of Web Experiences",
    excerpt: "From particle systems to shader art, the modern browser has become a canvas for real-time 3D. A technical deep-dive into our pipeline.",
    category: "Technology",
    date: "May 2025",
    readTime: "12 min read",
    featured: false,
  },
  {
    id: 3,
    title: "Building a Design Culture That Lasts",
    excerpt: "Studios burn out when craft is sacrificed for velocity. Here is how we maintain creative rigour while shipping for demanding clients.",
    category: "Culture",
    date: "April 2025",
    readTime: "5 min read",
    featured: false,
  },
  {
    id: 4,
    title: "Motion Design Principles for 2025",
    excerpt: "Micro-interactions, scroll-driven animation, and the physics of perceived responsiveness — our updated internal motion guide.",
    category: "Design",
    date: "March 2025",
    readTime: "9 min read",
    featured: false,
  },
  {
    id: 5,
    title: "The Role of AI in Creative Workflows",
    excerpt: "Not a replacement — an instrument. How we are integrating generative tools without compromising the human hand behind our work.",
    category: "Process",
    date: "February 2025",
    readTime: "6 min read",
    featured: false,
  },
  {
    id: 6,
    title: "Case Study: Rebuilding Nexus from the Ground Up",
    excerpt: "A year-long brand overhaul for a global fintech challenger. The brief was ambitious; the constraints were tighter. We document every decision.",
    category: "Process",
    date: "January 2025",
    readTime: "15 min read",
    featured: false,
  },
];

const CATS = ["All", "Design", "Technology", "Culture", "Process"];

const CAT_COLORS: Record<string, string> = {
  Design:     "#e8001d",
  Technology: "#0055ff",
  Culture:    "#8b5cf6",
  Process:    "#10b981",
};

export default function JournalPage() {
  const [active, setActive] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);

  const featured  = ARTICLES[0];
  const rest = ARTICLES.slice(1).filter((a) => active === "All" || a.category === active);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current!.querySelectorAll(".article-card"),
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, [active]);

  return (
    <main className="bg-ds-black min-h-screen">
      <PageHero
        label="Journal"
        title={["Thoughts &", "Perspectives"]}
        subtitle="Ideas on design, technology, culture, and the spaces where they collide."
      />

      {/* Featured article */}
      <section className="max-w-[1440px] mx-auto px-8 lg:px-16 py-16">
        <div className="group relative rounded-3xl overflow-hidden border border-ds-line hover:border-ds-red/30 transition-colors duration-300 cursor-pointer">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px]">
            {/* Visual panel */}
            <div
              className="relative h-64 lg:h-auto min-h-[320px] bg-gradient-to-br from-[#1a0505] to-[#0d0818] overflow-hidden"
            >
              {/* Decorative */}
              <div className="absolute inset-0">
                <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 600 400">
                  <circle cx="300" cy="200" r="120" fill="none" stroke="#e8001d" strokeWidth="0.6" />
                  <circle cx="300" cy="200" r="180" fill="none" stroke="#0055ff" strokeWidth="0.4" />
                  <circle cx="300" cy="200" r="240" fill="none" stroke="#e8001d" strokeWidth="0.3" />
                </svg>
                <div className="absolute inset-0" style={{
                  background: "radial-gradient(ellipse at 40% 50%, rgba(232,0,29,0.12) 0%, transparent 60%)",
                }} />
              </div>
              {/* Featured label */}
              <div className="absolute top-6 left-6">
                <span className="font-body text-[10px] uppercase tracking-[0.2em] text-ds-red border border-ds-red/30 px-3 py-1 rounded-full">
                  Featured
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="bg-ds-card p-10 lg:p-14 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="font-body text-[11px] uppercase tracking-[0.18em] px-3 py-1 rounded-full"
                    style={{
                      background: (CAT_COLORS[featured.category] ?? "#e8001d") + "18",
                      color: CAT_COLORS[featured.category] ?? "#e8001d",
                    }}
                  >
                    {featured.category}
                  </span>
                  <span className="font-body text-[12px] text-ds-grey/50">{featured.date}</span>
                  <span className="font-body text-[12px] text-ds-grey/50">{featured.readTime}</span>
                </div>
                <h2 className="font-display font-extrabold uppercase text-ds-white tracking-[-0.03em] leading-[0.9] mb-5"
                    style={{ fontSize: "clamp(1.8rem, 3.5vw, 3.8rem)" }}>
                  {featured.title}
                </h2>
                <p className="font-body text-[14px] text-ds-grey leading-[1.8]">
                  {featured.excerpt}
                </p>
              </div>
              <div className="mt-10">
                <span className="group/btn inline-flex items-center gap-3 font-body text-sm text-ds-white hover:text-ds-red transition-colors duration-300 tracking-wide">
                  Read article
                  <span className="group-hover/btn:translate-x-1 transition-transform inline-block">→</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter + grid */}
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        {/* Filter */}
        <div className="flex items-center gap-2 pb-10 border-b border-ds-line overflow-x-auto">
          {CATS.map((cat) => (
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
        </div>

        {/* Articles grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ds-line py-px my-10"
        >
          {rest.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </main>
  );
}

function ArticleCard({ article }: { article: (typeof ARTICLES)[number] }) {
  const accentColor = CAT_COLORS[article.category] ?? "#e8001d";

  return (
    <div className="article-card group bg-ds-black hover:bg-ds-card transition-colors duration-300 p-8 cursor-pointer">
      <div className="flex items-center gap-2 mb-5">
        <span
          className="font-body text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full"
          style={{ background: accentColor + "18", color: accentColor }}
        >
          {article.category}
        </span>
        <span className="font-body text-[11px] text-ds-grey/40">{article.date}</span>
      </div>
      <h3 className="font-display font-bold text-ds-white uppercase tracking-[-0.02em] leading-tight mb-3 group-hover:text-ds-red transition-colors duration-300"
          style={{ fontSize: "clamp(1.1rem, 1.8vw, 1.6rem)" }}>
        {article.title}
      </h3>
      <p className="font-body text-[13px] text-ds-grey leading-[1.75] line-clamp-3">
        {article.excerpt}
      </p>
      <div className="flex items-center justify-between mt-8">
        <span className="font-body text-[11px] text-ds-grey/40 tracking-wide">{article.readTime}</span>
        <span className="font-body text-[12px] text-ds-grey group-hover:text-ds-white transition-colors flex items-center gap-1.5">
          Read
          <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
        </span>
      </div>
    </div>
  );
}
