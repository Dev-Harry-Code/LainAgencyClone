"use client";

import { Counter, FillText, useInView } from "../anim/anim";

const LEAD_LINES = [
  "We are more than just a design agency,",
  "we're your partners in digital",
  "transformation and innovation. We strip",
  "away the unnecessary spectacle to",
  "focus on rigorous, scalable design",
  "systems that serve a definitive purpose",
];

const STATS: Array<{ to: number; suffix: string; decimals: number; desc: string }> = [
  { to: 250, suffix: "+", decimals: 0, desc: "Projects delivered worldwide" },
  { to: 16, suffix: "+", decimals: 0, desc: "Specialists in our in-house team" },
  { to: 5, suffix: "", decimals: 1, desc: "Star rating across client reviews" },
  { to: 5, suffix: "+", decimals: 0, desc: "Years of experience" },
];

function Wipe({ color }: { color: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.02);
  return (
    <div className="wipe" ref={ref} aria-hidden>
      {Array.from({ length: 10 }, (_, i) => (
        <i
          key={i}
          className="wipe_col"
          style={{
            background: color,
            transitionDelay: `${i * 0.05}s`,
            transform: inView ? "scaleY(1)" : "scaleY(0)",
          }}
        />
      ))}
    </div>
  );
}

export default function AboutSec() {
  const { ref: leadRef, inView } = useInView<HTMLParagraphElement>(0.3);

  return (
    <section className="about">
      <div className="grid-lines" aria-hidden />
      <div className="about_top">
        <p className="label-mono about_label">[ About ]</p>
        <div className="about_media-rail">
          <div className="about_media">
            <video
              className="about_media-video"
              src="/media/lain-about.mp4"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
        </div>
        <p className="about_lead" ref={leadRef}>
          {LEAD_LINES.map((line, li) => (
            <span className="fill-line" key={li}>
              {line.split(" ").map((w, wi) => (
                <span
                  key={wi}
                  className={`fill-word${inView ? " is-in" : ""}`}
                  style={{ transitionDelay: `${li * 0.18 + wi * 0.05}s` }}
                >
                  {w}{" "}
                </span>
              ))}
            </span>
          ))}
        </p>
        <a className="bracket-btn about_btn" href="/about">
          More about LAIN
        </a>
      </div>

      <div className="about_rule" aria-hidden>
        <span className="plus is-tl" />
        <span className="plus is-tr" />
        <span className="plus is-bl" />
        <span className="plus is-br" />
      </div>

      <div className="about_bottom">
        <div className="about_featured">
          <p className="about_featured-title">
            HANDS-ON,
            <br />
            START TO FINISH
          </p>
          <p className="mono-caps about_featured-text">
            A senior team of designers and developers building websites, brands
            and apps for clients around the world.
          </p>
          <div className="about_badge">
            <p className="about_badge-text">
              DRIBBBLE
              <br />
              SELECT
            </p>
          </div>
        </div>
        <p className="mono-caps about_note">
          Every project is led by the people who design and build it, from the
          first call to launch day.
        </p>
        <div className="stats">
          <div className="stat_highlight" aria-hidden />
          {STATS.map((s) => (
            <div className="stat_row" key={s.desc}>
              <Counter
                className="stat_num"
                to={s.to}
                suffix={s.suffix}
                decimals={s.decimals}
              />
              <span className="stat_dot" aria-hidden />
              <p className="mono stat_desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <Wipe color="#f1f1f3" />
    </section>
  );
}
