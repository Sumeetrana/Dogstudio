"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot  = dotRef.current!;
    const ring = ringRef.current!;

    let mx = 0, my = 0;
    let rx = 0, ry = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      gsap.to(dot, { x: mx, y: my, duration: 0.04, ease: "none" });
    };

    const loop = () => {
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      gsap.set(ring, { x: rx, y: ry });
      rafId = requestAnimationFrame(loop);
    };

    loop();
    window.addEventListener("mousemove", onMove);

    const enter = () => {
      gsap.to(ring, { scale: 2.8, opacity: 0.4, duration: 0.35, ease: "power2.out" });
      gsap.to(dot,  { scale: 0,   duration: 0.2,  ease: "power2.out" });
    };
    const leave = () => {
      gsap.to(ring, { scale: 1, opacity: 1,  duration: 0.35, ease: "power2.out" });
      gsap.to(dot,  { scale: 1, duration: 0.2,  ease: "power2.out" });
    };

    const addListeners = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
      });
    };

    addListeners();

    /* Re-scan on DOM mutations so dynamically added links get cursors */
    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Precise dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-[6px] h-[6px] bg-ds-white rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ willChange: "transform" }}
      />
      {/* Lagging ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-10 h-10 border border-ds-white/50 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2"
        style={{ willChange: "transform" }}
      >
        <span
          ref={textRef}
          className="absolute inset-0 flex items-center justify-center text-[7px] font-display uppercase tracking-[0.15em] text-ds-white opacity-0 select-none"
        />
      </div>
    </>
  );
}
