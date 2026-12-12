"use client";

import { useEffect, useRef } from "react";
import { FillText } from "../anim/anim";

type City = { code: string; name: string; lat: number; lon: number; home?: boolean };

const CITIES: City[] = [
  { code: "HQ", name: "LAIN", lat: -6.2, lon: 106.8, home: true },
  { code: "CH", name: "Switzerland", lat: 46.9, lon: 7.4 },
  { code: "US", name: "United States", lat: 39.8, lon: -98.6 },
  { code: "UK", name: "United Kingdom", lat: 54.0, lon: -2.0 },
  { code: "AE", name: "United Arab Emirates", lat: 24.5, lon: 54.4 },
  { code: "AU", name: "Australia", lat: -25.3, lon: 133.8 },
];

export default function ReachSec() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const labelRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let rot = 0.6;
    let current = 1;
    let currentTimer = 0;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = section.clientWidth * dpr;
      canvas.height = section.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const project = (lat: number, lon: number, R: number, cx: number, cy: number) => {
      const la = (lat * Math.PI) / 180;
      const lo = ((lon * Math.PI) / 180) + rot;
      const x = Math.cos(la) * Math.sin(lo);
      const y = Math.sin(la);
      const z = Math.cos(la) * Math.cos(lo);
      return { x: cx + x * R, y: cy - y * R, z };
    };

    const draw = () => {
      const w = section.clientWidth;
      const h = section.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w * 0.21, h * 0.42);
      const cx = w * 0.63;
      const cy = h * 0.5;
      rot += 0.0016;

      ctx.strokeStyle = "rgba(17,17,17,0.32)";
      ctx.lineWidth = 1;

      // latitudes
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 4) {
          const p = project(lat, lon, R, cx, cy);
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else ctx.lineTo(p.x, p.y);
          } else started = false;
        }
        ctx.stroke();
      }
      // longitudes
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -90; lat <= 90; lat += 4) {
          const p = project(lat, lon, R, cx, cy);
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(p.x, p.y);
              started = true;
            } else ctx.lineTo(p.x, p.y);
          } else started = false;
        }
        ctx.stroke();
      }
      // outline
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // city labels
      currentTimer += 1;
      if (currentTimer > 140) {
        currentTimer = 0;
        current = (current + 1) % CITIES.length;
        if (current === 0) current = 1;
      }
      CITIES.forEach((c, i) => {
        const el = labelRefs.current[i];
        if (!el) return;
        const p = project(c.lat, c.lon, R, cx, cy);
        el.style.transform = `translate(${p.x + 14}px, ${p.y - 18}px)`;
        el.classList.toggle("is-home", !!c.home);
        el.classList.toggle("is-current", i === current && p.z > 0);
      });

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section className="mrd" ref={sectionRef}>
      <div className="mrd_stage">
        <div className="grid-lines" aria-hidden />
        <p className="label-mono mrd_label">[ Reach ]</p>
        <div className="mrd_head">
          <h2 className="mrd_title">
            <FillText text="One studio," /> <br />
            <FillText text="every time zone." delay={0.2} />
          </h2>
          <p className="mono-caps mrd_text">
            We design and build for teams all over the map, from Zurich to
            Sydney, New York to Dubai.
          </p>
        </div>
        <div className="mrd_globe">
          <canvas className="mrd_canvas" ref={canvasRef} />
          <div className="mrd_labels">
            {CITIES.map((c, i) => (
              <div
                className={`mrd_city${c.home ? " is-home" : ""}`}
                key={c.code}
                ref={(el) => {
                  labelRefs.current[i] = el;
                }}
              >
                <p className="mono mrd_city-i">{c.code}</p>
                <p className="mrd_city-t">{c.name}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mrd_now">
          <p className="mono mrd_now-i">[ Now shipping ]</p>
          <p className="mrd_now-t">
            <span className="mrd_now-a">LAIN →</span> <span>the world</span>
          </p>
        </div>
        <p className="mono mrd_readout">LAT −01.50° · LON +118.00°</p>
      </div>
      <div className="wipe" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <i
            key={i}
            className="wipe_col wipe-dark"
            style={{ transitionDelay: `${i * 0.05}s` }}
          />
        ))}
      </div>
    </section>
  );
}
