"use client";

import { useEffect, useRef, useState } from "react";

type Service = {
  title: string;
  timeline: string;
  desc: string;
  tags: string[];
  img: string;
};

const SERVICES: Service[] = [
  {
    title: "Website design & development",
    timeline: "Typical timeline: 6 to 10 weeks.",
    desc: "From concept to code. We design and build websites that feel intentional: fast, responsive and built to convert. Every pixel earns its place.",
    tags: ["UI/UX Design", "Development", "CMS", "E-Commerce", "Webflow", "Framer", "Shopify"],
    img: "/images/27373288_Montreval.webp",
  },
  {
    title: "Logo & brand identity",
    timeline: "Typical timeline: 4 to 6 weeks.",
    desc: "Identities with a point of view: marks, systems and guidelines that scale from favicon to billboard.",
    tags: ["Logo", "Visual Identity", "Brand Guideline", "Design System", "Typography", "Colors"],
    img: "/images/26588190_Zentra.webp",
  },
  {
    title: "Dashboard & app design",
    timeline: "Typical timeline: 8 to 12 weeks.",
    desc: "Native-feeling product design, from flows and prototypes to production-ready UI kits.",
    tags: ["Mobile App", "Desktop App", "Web App", "Dashboard", "SaaS", "Prototyping"],
    img: "/images/27213762_Floware-p-1080.webp",
  },
  {
    title: "Social media design",
    timeline: "Typical timeline: Ongoing.",
    desc: "Campaign visuals and social systems that keep a brand recognisable at the speed of the feed.",
    tags: ["Instagram", "LinkedIn", "Meta Ads", "Carousel", "Campaign"],
    img: "/images/25384719_Ray-Ban.webp",
  },
  {
    title: "Graphic design",
    timeline: "Typical timeline: 2 to 4 weeks.",
    desc: "Posters, brochures, packaging and campaign assets, crafted to the same standard as the brand behind them.",
    tags: ["Print", "Packaging", "Mockups", "Presentations", "Pitch Decks"],
    img: "/images/25690037_Archivr-p-1080.webp",
  },
];

export default function ServicesIndex() {
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [count, setCount] = useState("01");

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = wrapRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
        const idx = Math.min(SERVICES.length - 1, Math.floor(p * SERVICES.length));
        setActive(idx);
        setCount(String(idx + 1).padStart(2, "0"));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const svc = SERVICES[active];

  return (
    <section className="services is-gl" data-module="services-index" ref={wrapRef}>
      <div className="grid-lines is-dark" aria-hidden />
      <div className="services_side">
        <div className="services_sticky">
          <div className="sidx">
            <div className="sidx_top">
              <p className="mono sidx_label">[ Services ]</p>
              <p className="mono sidx_count">{count} / 05</p>
            </div>
            <div className="sidx_mid">
              <p className="sidx_num">{count}</p>
              <h2 className="sidx_title svc_swapbox">
                <span className="svc_swap" key={svc.title}>
                  {svc.title}
                </span>
              </h2>
              <span className="sidx_rule" aria-hidden />
              <p className="mono-caps sidx_desc">{svc.timeline}</p>
              <div className="tags sidx_chips">
                {svc.tags.slice(0, 4).map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="services_cols">
        <div className="services_col is-center">
          {SERVICES.slice(0, 3).map((s, i) => (
            <article
              className={`service_card${i > 0 ? " is-muted" : ""}`}
              key={s.title}
            >
              <div className="service_media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="service_img" src={s.img} alt="" />
                <div className="project_view">
                  <span className="project_view-icon" />
                  <span className="mono">See Detail</span>
                </div>
              </div>
              <p className="mono service_desc">{s.desc}</p>
              <div className="tags">
                {s.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="services_col is-right">
          {SERVICES.slice(3).map((s) => (
            <article className="service_card is-alt is-muted" key={s.title}>
              <div className="service_media">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="service_img" src={s.img} alt="" />
                <div className="project_view">
                  <span className="project_view-icon" />
                  <span className="mono">See Detail</span>
                </div>
              </div>
              <p className="mono service_desc">{s.desc}</p>
              <div className="tags">
                {s.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="services_fade" aria-hidden>
        <div className="services_fade-sticky" />
      </div>
    </section>
  );
}
