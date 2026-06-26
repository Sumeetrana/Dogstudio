"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHero from "@/components/ui/PageHero";

gsap.registerPlugin(ScrollTrigger);

const PROJECT_TYPES = [
  "Brand Identity",
  "Digital Experience",
  "Motion Design",
  "Spatial / XR",
  "UI/UX Design",
  "Strategy",
  "Other",
];

const BUDGETS = [
  "< $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k – $250k",
  "$250k+",
  "Let's discuss",
];

const OFFICES = [
  { city: "Brussels", label: "Headquarters", address: "Rue du Trône 62\n1050 Brussels, Belgium", email: "hello@dogstudio.co" },
  { city: "London",   label: "Studio",        address: "23 Curtain Road\nLondon EC2A 3LT, UK",   email: "london@dogstudio.co" },
];

export default function ContactPage() {
  const formRef   = useRef<HTMLFormElement>(null);
  const infoRef   = useRef<HTMLDivElement>(null);
  const [sent, setSent]   = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(formRef.current,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: formRef.current, start: "top 85%" } }
      );
      gsap.fromTo(infoRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: infoRef.current, start: "top 85%" } }
      );
    });
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <main className="bg-ds-black min-h-screen">
      <PageHero
        label="Get in touch"
        title={["Let's build", "something great"]}
        subtitle="Tell us about your project and we'll get back to you within 24 hours."
      />

      <section className="max-w-[1440px] mx-auto px-8 lg:px-16 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-16 lg:gap-20">

          {/* ── Form ──────────────────────────────────────────────── */}
          {sent ? (
            <div className="flex flex-col justify-center items-start gap-6 py-20">
              <div className="w-16 h-16 rounded-full bg-ds-red/10 border border-ds-red/30 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l5 5L19 7" stroke="#e8001d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="font-display font-extrabold uppercase text-ds-white tracking-[-0.03em]"
                  style={{ fontSize: "clamp(2rem, 4vw, 4rem)" }}>
                Message received.
              </h3>
              <p className="font-body text-[15px] text-ds-grey leading-relaxed max-w-sm">
                We will review your brief and follow up within 24 hours. Talk soon.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-4 font-body text-sm text-ds-grey hover:text-ds-white transition-colors underline underline-offset-4"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-7" style={{ opacity: 0 }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormField label="Full name" type="text" name="name" placeholder="Jane Smith" required />
                <FormField label="Email address" type="email" name="email" placeholder="jane@company.com" required />
              </div>
              <FormField label="Company / Organisation" type="text" name="company" placeholder="Acme Inc." />

              {/* Project type */}
              <div>
                <label className="block font-body text-[11px] uppercase tracking-[0.2em] text-ds-grey mb-3">
                  Project type
                </label>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((t) => (
                    <label key={t} className="cursor-pointer">
                      <input type="checkbox" className="sr-only peer" name="type" value={t} />
                      <span className="block font-body text-[12px] tracking-wide px-4 py-2 rounded-full border border-ds-line text-ds-grey peer-checked:border-ds-red peer-checked:text-ds-white peer-checked:bg-ds-red/10 hover:border-ds-white/20 hover:text-ds-white transition-all duration-200 cursor-pointer">
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block font-body text-[11px] uppercase tracking-[0.2em] text-ds-grey mb-3">
                  Estimated budget
                </label>
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((b) => (
                    <label key={b} className="cursor-pointer">
                      <input type="radio" className="sr-only peer" name="budget" value={b} />
                      <span className="block font-body text-[12px] tracking-wide px-4 py-2 rounded-full border border-ds-line text-ds-grey peer-checked:border-ds-red peer-checked:text-ds-white peer-checked:bg-ds-red/10 hover:border-ds-white/20 hover:text-ds-white transition-all duration-200 cursor-pointer">
                        {b}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block font-body text-[11px] uppercase tracking-[0.2em] text-ds-grey mb-3">
                  Tell us about your project *
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Share your vision, challenges, timeline…"
                  className="w-full bg-ds-card border border-ds-line rounded-xl px-5 py-4 font-body text-[14px] text-ds-white placeholder:text-ds-grey/40 focus:outline-none focus:border-ds-red/50 transition-colors duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="group flex items-center gap-3 bg-ds-red text-ds-white font-display font-bold text-sm uppercase tracking-[0.1em] px-8 py-4 rounded-full hover:bg-ds-white hover:text-ds-black transition-all duration-300 disabled:opacity-60"
              >
                {loading ? "Sending…" : "Send message"}
                {!loading && (
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none"
                    className="transition-transform duration-300 group-hover:translate-x-0.5">
                    <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                  </svg>
                )}
              </button>
            </form>
          )}

          {/* ── Info sidebar ──────────────────────────────────────── */}
          <div ref={infoRef} className="space-y-10 pt-2" style={{ opacity: 0 }}>
            {OFFICES.map((o) => (
              <div key={o.city} className="border-l-2 border-ds-red/30 pl-6">
                <span className="font-body text-[10px] uppercase tracking-[0.2em] text-ds-red block mb-2">
                  {o.label}
                </span>
                <p className="font-display font-bold text-ds-white text-xl tracking-[-0.02em] mb-2">
                  {o.city}
                </p>
                <p className="font-body text-[13px] text-ds-grey leading-[1.7] whitespace-pre-line mb-3">
                  {o.address}
                </p>
                <a href={`mailto:${o.email}`}
                   className="font-body text-[13px] text-ds-grey hover:text-ds-white transition-colors underline underline-offset-4">
                  {o.email}
                </a>
              </div>
            ))}

            <div className="border-t border-ds-line pt-8">
              <p className="font-body text-[11px] uppercase tracking-[0.2em] text-ds-grey mb-4">Follow</p>
              <div className="flex flex-col gap-2">
                {["Instagram", "Dribbble", "LinkedIn", "Behance"].map((s) => (
                  <a key={s} href="#"
                     className="font-body text-sm text-ds-grey hover:text-ds-white transition-colors duration-300 flex items-center gap-2 group">
                    <span className="block w-3 h-px bg-current opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-300" />
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Response time */}
            <div className="bg-ds-card border border-ds-line rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-body text-[12px] text-ds-grey/70 uppercase tracking-wider">Available</span>
              </div>
              <p className="font-body text-[13px] text-ds-grey leading-relaxed">
                We typically respond within <span className="text-ds-white">24 hours</span> on weekdays.
                For urgent briefs, email us directly.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function FormField({
  label,
  type,
  name,
  placeholder,
  required,
}: {
  label: string;
  type: string;
  name: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block font-body text-[11px] uppercase tracking-[0.2em] text-ds-grey mb-3">
        {label} {required && <span className="text-ds-red">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full bg-ds-card border border-ds-line rounded-xl px-5 py-3.5 font-body text-[14px] text-ds-white placeholder:text-ds-grey/40 focus:outline-none focus:border-ds-red/50 transition-colors duration-200"
      />
    </div>
  );
}
