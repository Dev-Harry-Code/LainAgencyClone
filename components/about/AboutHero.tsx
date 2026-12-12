"use client";

import { useEffect, useRef } from "react";
import { useScrollProgress } from "../anim/useScrollProgress";
import { FillText } from "../anim/anim";

const CAPS = [
  {
    n: "01",
    t: "High-quality results",
    d: "Design and development built to a high standard.",
    pos: { left: "56vw", top: "24vh" },
  },
  {
    n: "02",
    t: "Optimized results",
    d: "Optimized for SEO, AEO, performance and implementation.",
    pos: { left: "74vw", top: "40vh" },
  },
  {
    n: "03",
    t: "Professional, efficient workflow",
    d: "A clear process with regular updates, so you always know the progress and what comes next.",
    pos: { left: "52vw", top: "56vh" },
  },
  {
    n: "04",
    t: "Client understanding",
    d: "A moodboard and questionnaire to get to know you, and involve you in every step.",
    pos: { left: "76vw", top: "68vh" },
  },
];

export default function AboutHero() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // GL-ish animated field background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let t = 0;
    const dots = Array.from({ length: 90 }, (_, i) => ({
      x: ((i * 137) % 100) / 100,
      y: ((i * 71) % 100) / 100,
      r: 0.6 + ((i * 13) % 10) / 6,
    }));
    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (canvas.width !== w * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      t += 0.004;
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#141416");
      g.addColorStop(0.5, "#101012");
      g.addColorStop(1, "#0a0a0b");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // flowing curve lines
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let l = 0; l < 6; l++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const y =
            h * (0.2 + l * 0.12) +
            Math.sin(x * 0.004 + t * 2 + l) * (40 + l * 14) +
            Math.cos(x * 0.001 + t) * 30;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      // dots
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      for (const d of dots) {
        ctx.beginPath();
        ctx.arc(
          d.x * w,
          ((d.y + Math.sin(t + d.x * 6) * 0.02) * h + 1000) % h,
          d.r,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  // phase transitions: title → capabilities → shade
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const capsIn = Math.min(1, Math.max(0, (progress - 0.22) / 0.2));
    const capsOut = Math.min(1, Math.max(0, (progress - 0.72) / 0.15));
    const shade = Math.min(1, Math.max(0, (progress - 0.86) / 0.14));
    stage.style.setProperty("--caps", String(capsIn * (1 - capsOut)));
    stage.style.setProperty("--shade", String(shade));
    stage.style.setProperty(
      "--hero-out",
      String(Math.min(1, Math.max(0, (progress - 0.3) / 0.2)))
    );
  }, [progress]);

  return (
    <div className="abx" ref={ref}>
      <div className="abx_stage" ref={stageRef}>
        <div className="abx_gl">
          <canvas ref={canvasRef} />
        </div>
        <div className="abx_hero">
          <div className="abx_meta">
            <p className="mono">[ About LAIN ]</p>
            <p className="mono">Est. 2021</p>
            <p className="mono">Indonesia</p>
            <p className="mono">Design · Technology</p>
          </div>
          <h1 className="abx_title">
            <span className="abx_line-mask">
              <span className="abx_line">
                <FillText text="Built for" />
              </span>
            </span>
            <span className="abx_line-mask">
              <span className="abx_line">
                <FillText text="what's next." delay={0.2} />
              </span>
            </span>
          </h1>
          <div className="abx_side">
            <p className="mono-caps abx_sub">
              A design and technology studio from Indonesia. Design, build and
              motion at one table, for brands worldwide.
            </p>
            <div className="abx_btns">
              <a className="bracket-btn is-dark" href="/contact">
                Start a project
              </a>
            </div>
          </div>
          <p className="mono abx_cue">
            [ Scroll ]
            <i aria-hidden />
          </p>
        </div>

        <div className="abr_copy abx_copy">
          <p className="label-mono abr_label">[ Capabilities ]</p>
          <p className="abr_title">What sets us apart.</p>
          <p className="mono-caps abr_para">
            Four things every project gets from us, from the first call to launch
            day.
          </p>
        </div>

        {CAPS.map((c) => (
          <div className="abr_lbl" key={c.n} style={c.pos}>
            <div className="abr_lbl-in">
              <i className="abr_stem" aria-hidden />
              <p className="mono abr_lbl-n">{c.n}</p>
              <p className="abr_lbl-t">{c.t}</p>
              <p className="mono abr_lbl-d">{c.d}</p>
            </div>
          </div>
        ))}

        <p className="mono abr_read abx_read">ELEV 1240 M · BEARING 180.0°</p>
        <div className="abx_shade" aria-hidden />
      </div>
    </div>
  );
}
