"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Project = {
  name: string;
  desc: string;
  tags: string[];
  media: string;
  video?: boolean;
  dir: "is-up" | "is-down";
};

const PROJECTS: Project[] = [
  {
    name: "Elios",
    desc: "Website for a shipping and freight logistics company.",
    tags: ["[Website]", "[Logistics]"],
    media: "/media/27602125_Elios.mp4",
    video: true,
    dir: "is-down",
  },
  {
    name: "Montreval",
    desc: "Brand identity for a heritage country club.",
    tags: ["[Branding]", "[Logo]"],
    media: "/images/27373288_Montreval.webp",
    dir: "is-up",
  },
  {
    name: "Rus",
    desc: "E-commerce website for a luxury fashion label.",
    tags: ["[Website]", "[E-commerce]"],
    media: "/images/27412132_Rus.webp",
    dir: "is-down",
  },
  {
    name: "Outverge",
    desc: "Instagram design for an outdoor sportswear brand.",
    tags: ["[Social Media]", "[Instagram]"],
    media: "/images/26336713_OUTVERGE.webp",
    dir: "is-up",
  },
  {
    name: "Floware",
    desc: "Dashboard for smart warehouse management.",
    tags: ["[Dashboard]", "[SaaS]"],
    media: "/images/27213762_Floware.webp",
    dir: "is-down",
  },
  {
    name: "James Holt",
    desc: "Portfolio website for an art director.",
    tags: ["[Website]", "[Portfolio]"],
    media: "/images/27288946_JH.webp",
    dir: "is-up",
  },
];

const COL_A = [
  { src: "/images/26624315_Serenica.webp", video: false },
  { src: "/media/27621487_NS.mp4", video: true },
  { src: "/images/27462147_Syntra.webp", video: false },
  { src: "/media/27594360_Cira.mp4", video: true },
  { src: "/images/27119196_NH.webp", video: false },
];
const COL_B = [
  { src: "/media/26288457_NeuroNest.mp4", video: true },
  { src: "/images/27017549_Aerium.webp", video: false },
  { src: "/media/27782711_Verion.mp4", video: true },
  { src: "/images/26806967_NIO.webp", video: false },
  { src: "/images/27673404_Loire.webp", video: false },
];

export default function WorksSec() {
  const spacerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [trackW, setTrackW] = useState(0);
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (track) setTrackW(track.scrollWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 600);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const spacer = spacerRef.current;
      if (spacer) {
        const rect = spacer.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
        setProgress(p);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const maxX = Math.max(
    0,
    trackW - (typeof window === "undefined" ? 0 : window.innerWidth)
  );

  return (
    <section className="work">
      <div
        className="work_spacer"
        ref={spacerRef}
        style={{ height: `calc(100vh + ${maxX}px)` }}
      >
        <div className="work_pin">
          <div className="work_hlines" aria-hidden />
          <div
            className="work_track"
            ref={trackRef}
            style={{ transform: `translate3d(${-progress * maxX}px,0,0)` }}
          >
            <div className="work_intro">
              <p className="label-mono">[ Selected Works ]</p>
              <h2 className="work_title">
                Where vision
                <br />
                meets execution.
              </h2>
              <p className="work_para">
                A selection of our latest works: websites, brands and apps
                built to stand out and perform.
              </p>
              <a className="bracket-btn work_intro-btn" href="/works">
                See more works
              </a>
            </div>

            <div className="work_cols">
              <div className="work_col">
                {[...COL_A, ...COL_A].map((c, i) => (
                  <div className="work_col-card" key={`a${i}`}>
                    {c.video ? (
                      <video src={c.src} autoPlay muted loop playsInline />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.src} alt="" />
                    )}
                  </div>
                ))}
              </div>
              <div className="work_col is-b">
                {[...COL_B, ...COL_B].map((c, i) => (
                  <div className="work_col-card" key={`b${i}`}>
                    {c.video ? (
                      <video src={c.src} autoPlay muted loop playsInline />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.src} alt="" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="work_cards">
              {PROJECTS.map((p) => (
                <a
                  className={`project ${p.dir}`}
                  href={`/works/${p.name.toLowerCase().replace(/\s+/g, "-")}`}
                  key={p.name}
                >
                  <div className="project_frame">
                    {p.video ? (
                      <video
                        className="project_img"
                        src={p.media}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className="project_img" src={p.media} alt={p.name} />
                    )}
                    <div className="project_tags">
                      {p.tags.map((t) => (
                        <span className="tag is-light" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="project_view">
                      <span className="project_view-icon" />
                      <span className="mono">See Detail</span>
                    </div>
                  </div>
                  <div className="project_meta">
                    <p className="project_client">{p.name}</p>
                    <p className="project_desc">{p.desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="work_ruler" aria-hidden>
            <div
              className="work_ruler-marker"
              style={{ left: `${progress * 100}%` }}
            />
            <div className="work_ruler-labels">
              {PROJECTS.map((p) => (
                <span key={p.name}>{p.name}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
