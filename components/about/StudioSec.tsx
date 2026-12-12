"use client";

import { Counter, FillText, useInView } from "../anim/anim";

const LEAD_LINES = [
  "We are more than a design agency.",
  "We're partners in digital transformation.",
  "We strip away the unnecessary spectacle to",
  "focus on rigorous, scalable systems that",
  "serve a definitive purpose.",
];

const STATS: Array<{ to: number; suffix: string; decimals: number; desc: string }> = [
  { to: 250, suffix: "+", decimals: 0, desc: "Projects delivered worldwide" },
  { to: 16, suffix: "+", decimals: 0, desc: "Specialists in our in-house team" },
  { to: 5, suffix: "", decimals: 1, desc: "Star rating across client reviews" },
  { to: 5, suffix: "+", decimals: 0, desc: "Years of experience" },
];

export default function StudioSec() {
  const { ref, inView } = useInView<HTMLParagraphElement>(0.3);

  return (
    <section className="abl">
      <div className="grid-lines" aria-hidden />
      <div className="abl_top">
        <p className="label-mono abl_label">[ Studio ]</p>
        <p className="abl_lead" ref={ref}>
          {LEAD_LINES.map((line, li) => (
            <span className="fill-line" key={li}>
              {line.split(" ").map((w, wi) => (
                <span
                  key={wi}
                  className={`fill-word${inView ? " is-in" : ""}`}
                  style={{ transitionDelay: `${li * 0.14 + wi * 0.045}s` }}
                >
                  {w}{" "}
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>

      <div className="abl_rule" aria-hidden>
        <span className="plus is-tl" />
        <span className="plus is-tr" />
      </div>

      <div className="abl_bottom">
        <p className="mono-caps abl_para">
          Since 2021, LAIN has worked from Indonesia with brands around the
          world. Our name means “out of the ordinary”, and that is exactly what
          we set out to be for you.
        </p>
        <div className="stats abl_stats">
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
    </section>
  );
}
