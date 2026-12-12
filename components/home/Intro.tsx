"use client";

import { useEffect, useRef } from "react";

export default function Intro() {
  const ref = useRef<HTMLElement | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const uiRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    requestAnimationFrame(() => el.classList.add("is-ready"));
    let raf = 0;
    const tick = () => {
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      if (titleRef.current) {
        titleRef.current.style.transform = `translateY(${-p * 46}vh)`;
        titleRef.current.style.opacity = String(Math.max(0, 1 - p * 2.4));
      }
      if (uiRef.current) {
        uiRef.current.style.opacity = String(Math.max(0, 1 - p * 3));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="intro" ref={ref}>
      <div className="intro_sticky">
        <div className="grid-lines is-dark" aria-hidden />
        <div className="intro_gl">
          <video
            src="/media/lain-reel.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        </div>
        <div className="hero_scrim" aria-hidden />
        <div className="hero_ui" ref={uiRef}>
          <h1 className="hero_title" ref={titleRef}>
            <span className="hero_line-mask">
              <span className="hero_line">We design brands</span>
            </span>
            <span className="hero_line-mask">
              <span className="hero_line">out of the ordinary.</span>
            </span>
          </h1>
          <div className="hero_recent">
            <p className="mono">Recent works</p>
            <div className="hero_recent-thumb">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="hero_recent-img"
                src="/images/shot-ordin.webp"
                alt="Ordin - Modern GovTech AI Data Company About Page Website Design"
              />
            </div>
            <p className="mono hero_recent-meta">
              <span>
                Ordin - Modern GovTech AI Data Company About Page Website Design
              </span>
              <span>//</span>
              <span className="dim">ui/ux</span>
            </p>
          </div>
          <p className="hero_tagline">
            LAIN means out of the ordinary. We are a design and technology
            studio building websites, brands and apps that stand out and
            perform.
          </p>
          <p className="hero_scroll mono">[ Scroll Down ]</p>
        </div>
      </div>
    </section>
  );
}
