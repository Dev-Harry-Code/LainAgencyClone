"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollProgress } from "../anim/useScrollProgress";
import { FillText } from "../anim/anim";

const PHASES = [
  {
    n: "01",
    title: "Alignment",
    items: [
      "Moodboarding and questionnaire",
      "Brand analysis and research",
      "Client goals and objectives",
    ],
    pos: { left: "12vw", top: "54vh" },
    t: 0.06,
  },
  {
    n: "02",
    title: "Creative development",
    items: [
      "Concept exploration",
      "Design development",
      "Initial presentations",
      "Creative direction refinement",
    ],
    pos: { left: "37vw", top: "58vh" },
    t: 0.36,
  },
  {
    n: "03",
    title: "Refinement",
    items: [
      "Design iterations",
      "Client feedback integration",
      "Detail refinement",
      "Quality assurance",
    ],
    pos: { left: "57vw", top: "38vh" },
    t: 0.66,
  },
  {
    n: "04",
    title: "Final delivery",
    items: [
      "File preparation",
      "Guidelines compilation",
      "Asset organization",
      "Client handover",
    ],
    pos: { left: "63vw", top: "20vh" },
    t: 1,
  },
];

const ROUTE_A = { x: 6, y: 97 }; // % of viewport
const ROUTE_B = { x: 62, y: 48 };

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function ProcessSec() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // seeded pseudo-random for stable starfield
    let seed = 42;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const stars = Array.from({ length: 160 }, () => ({
      x: rnd(),
      y: rnd(),
      r: 0.4 + rnd() * 1.3,
      a: 0.25 + rnd() * 0.6,
    }));
    const crosses = Array.from({ length: 34 }, () => ({
      x: rnd(),
      y: rnd(),
      s: 4 + rnd() * 9,
      a: 0.25 + rnd() * 0.55,
    }));

    let raf = 0;
    const draw = () => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      ctx.clearRect(0, 0, w, h);
      const drift = progress * 40;

      for (const s of stars) {
        ctx.globalAlpha = s.a;
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(s.x * w, ((s.y * h + drift) % h), s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 1;
      for (const c of crosses) {
        ctx.globalAlpha = c.a;
        const x = c.x * w;
        const y = (c.y * h + drift * 0.6) % h;
        ctx.beginPath();
        ctx.moveTo(x - c.s, y);
        ctx.lineTo(x + c.s, y);
        ctx.moveTo(x, y - c.s);
        ctx.lineTo(x, y + c.s);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [progress]);

  useEffect(() => {
    const p = progress;
    if (p < 0.04) setPhase(-1);
    else setPhase(Math.min(3, Math.floor((p - 0.04) / 0.24)));
  }, [progress]);

  const x = lerp(ROUTE_A.x, ROUTE_B.x, progress);
  const y = lerp(ROUTE_A.y, ROUTE_B.y, progress);
  const activeT = PHASES[Math.max(0, phase)]?.t ?? 0;

  // readout
  const raH = Math.floor(progress * 23);
  const raM = Math.floor((progress * 23 * 60) % 60);
  const raS = Math.floor((progress * 23 * 3600) % 60);
  const decD = Math.floor(progress * 60);
  const decM = Math.floor((progress * 60 * 60) % 60);

  return (
    <div className="prc" ref={ref}>
      <div className="prc_view" ref={wrapRef}>
        <p className="mono concept_label">[ Process ]</p>
        <p className="mono concept_aside">
          Phase {phase < 0 ? "00" : PHASES[phase].n} / 04
        </p>
        <div className="prc_gl">
          <canvas ref={canvasRef} />
        </div>
        <div className="grid-lines is-dark is-over" aria-hidden />

        <div className="prc_head">
          <h2 className="prc_title">
            <FillText text="From first spark" /> <br />
            <span className="dim">
              <FillText text="to final pixel." delay={0.25} />
            </span>
          </h2>
          <p className="mono prc_sum">04 phases · one route</p>
        </div>

        {/* route line */}
        <svg
          className="prc_route"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden
          style={{ position: "absolute", inset: 0, zIndex: 2, width: "100%", height: "100%" }}
        >
          <line
            x1={ROUTE_A.x}
            y1={ROUTE_A.y}
            x2={lerp(ROUTE_A.x, ROUTE_B.x, activeT)}
            y2={lerp(ROUTE_A.y, ROUTE_B.y, activeT)}
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="0.12"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={lerp(ROUTE_A.x, ROUTE_B.x, activeT)}
            y1={lerp(ROUTE_A.y, ROUTE_B.y, activeT)}
            x2={ROUTE_B.x}
            y2={ROUTE_B.y}
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="0.12"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
          <circle
            cx={ROUTE_B.x}
            cy={ROUTE_B.y}
            r="2.4"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="0.12"
            strokeDasharray="1.4 1.4"
            vectorEffect="non-scaling-stroke"
          />
          {/* moving X marker */}
          <g
            transform={`translate(${x} ${y})`}
            stroke="#fff"
            strokeWidth="0.14"
            vectorEffect="non-scaling-stroke"
          >
            <line x1="-0.9" y1="-0.9" x2="0.9" y2="0.9" />
            <line x1="-0.9" y1="0.9" x2="0.9" y2="-0.9" />
          </g>
          {/* node numbers */}
          {PHASES.map((p) => (
            <text
              key={p.n}
              x={lerp(ROUTE_A.x, ROUTE_B.x, p.t) + 1.6}
              y={lerp(ROUTE_A.y, ROUTE_B.y, p.t) - 1}
              fill="rgba(255,255,255,0.6)"
              fontSize="1.6"
              fontFamily="Geist Mono, monospace"
            >
              {p.n}
            </text>
          ))}
        </svg>

        <div className="prc_nodes">
          {PHASES.map((p, i) => (
            <div
              key={p.n}
              className={`prc_node${i === phase ? " is-active" : ""}`}
              style={p.pos}
            >
              <p className="mono prc_node-i">{p.n}</p>
              <div className="prc_node-body">
                <h3 className="prc_node-t">{p.title}</h3>
                <div className="prc_node-l">
                  {p.items.map((it) => (
                    <p className="mono" key={it}>
                      {it}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="prc_tl">
          <div className="prc_tl-head">
            <span className="mono">Route</span>
            <span className="mono">
              {phase < 0 ? "00" : PHASES[phase].n} / 04
            </span>
          </div>
          <div className="prc_tl-body">
            {PHASES.map((p, i) => (
              <div className="prc_tl-row" key={p.n}>
                <span className="mono prc_tl-n">{p.n}</span>
                <span className="prc_tl-track">
                  <i
                    className="prc_tl-bar"
                    style={{
                      width: `${Math.min(1, Math.max(0, progress * 4.4 - i)) * 100}%`,
                    }}
                  />
                </span>
              </div>
            ))}
            <div className="prc_tl-over" aria-hidden />
          </div>
        </div>

        <p className="mono prc_readout">
          RA {String(raH).padStart(2, "0")}h {String(raM).padStart(2, "0")}m{" "}
          {String(raS).padStart(2, "0")}s · DEC +{String(decD).padStart(2, "0")}°{" "}
          {String(decM).padStart(2, "0")}′
        </p>
      </div>
    </div>
  );
}
