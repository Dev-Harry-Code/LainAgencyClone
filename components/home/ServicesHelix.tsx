"use client";

import { useScrollProgress } from "../anim/useScrollProgress";

type Service = {
  title: string;
  desc: string;
  tags: string[];
  imgs: string[];
};

const SERVICES: Service[] = [
  {
    title: "Website",
    desc: "From concept to code. We design and develop websites that feel intentional: fast, responsive and built to convert. Every pixel earns its place.",
    tags: ["UI/UX Design", "Development", "CMS", "E-Commerce", "Webflow", "Framer", "Shopify"],
    imgs: ["/images/works/creagen-hayes-p-1080.webp", "/images/works/arcmail-p-1080.webp"],
  },
  {
    title: "Branding",
    desc: "Identities with a point of view — logos, brand systems and guidelines that scale from favicon to billboard.",
    tags: ["Logo", "Visual identity", "Brand guidelines", "Design system", "Typography", "Colour"],
    imgs: ["/images/27275535_Monolith-p-1080.webp", "/images/26421725_NeuroNest-p-1080.webp"],
  },
  {
    title: "App design",
    desc: "Product design for desktop and mobile — flows, prototypes and production-ready UI that feels native on every screen.",
    tags: ["Mobile app", "Desktop app", "Web app", "Dashboard", "SaaS", "Prototyping"],
    imgs: ["/images/27005176_Aerium-p-1080.webp", "/images/26427853_Omni-p-1080.webp"],
  },
  {
    title: "Social media",
    desc: "Feeds, posts and campaign material that keep a brand recognisable at the speed of the scroll.",
    tags: ["Instagram", "LinkedIn", "Meta ads", "Carousels", "Campaigns"],
    imgs: ["/images/works/outverge-p-1080.webp", "/media/27610251_MAVELLE.mp4"],
  },
  {
    title: "Graphic design",
    desc: "Posters, brochures, everything in between — clear, crafted design for every everyday need.",
    tags: ["Print", "Packaging", "Mockups", "Presentations", "Pitch decks"],
    imgs: ["/images/25690037_Archivr-p-1080.webp", "/images/27569879_UN.webp"],
  },
];

const STEP_DEG = 36; // 10 cards around the cylinder
const R = "34vw";

export default function ServicesHelix() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const active = Math.min(4, Math.round(progress * 4));
  const stageDeg = -progress * (STEP_DEG * 8); // travels through 8 card slots
  const svc = SERVICES[active];

  return (
    <div className="hlx-wrap" ref={ref}>
      <section className="concept hlx">
        <div className="grid-lines is-dark" aria-hidden />
        <p className="mono concept_label">[ Services ]</p>
        <p className="mono concept_aside">
          Service {String(active + 1).padStart(2, "0")} / 05
        </p>

        <div
          className="hlx_stage"
          style={{ transform: `rotateY(${stageDeg}deg)` }}
        >
          {SERVICES.map((s, si) =>
            s.imgs.map((src, ii) => {
              const i = si * 2 + ii;
              const angle = i * STEP_DEG;
              const y = (i - 3.5) * 2.2; // vw — helix climb
              return (
                <div
                  className="hlx_card"
                  key={`${si}-${ii}`}
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${R}) translateY(${y}vw)`,
                  }}
                >
                  {src.endsWith(".mp4") ? (
                    <video src={src} autoPlay muted loop playsInline />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt="" />
                  )}
                </div>
              );
            })
          )}
        </div>

        <h2 className="hlx_title">
          <span className="swap" key={svc.title}>
            {svc.title}
          </span>
        </h2>

        <div className="hlx_foot">
          <p className="hlx_desc">{svc.desc}</p>
          <div className="hlx_tags">
            {svc.tags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>

        <ul className="hlx_index">
          {SERVICES.map((s, i) => (
            <li key={s.title} className={i === active ? "is-active" : ""}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </li>
          ))}
        </ul>

        <p className="mono hlx_read">
          θ {(progress * 288).toFixed(1)}° · Y +0.00
        </p>
      </section>
    </div>
  );
}
