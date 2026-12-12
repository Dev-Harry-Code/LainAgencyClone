"use client";

import { useEffect, useState } from "react";
import { useScrollProgress } from "../anim/useScrollProgress";
import { BEATS, POLYS, GUIDES, SCENES } from "./lab-data";

const ALL_BEATS: string[][] = [
  ...BEATS,
  ["Ready to build", "something bold?"],
];

/** scene index shown for each beat */
const SCENE_OF_BEAT = [
  0, 0, 1, 2, 2, 3, 4, 5, 5, 6, 6, 6, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
];

/** extra screenshots for the s6 chapters (montreval-case) */
const S6_SHOTS: Record<number, string> = {
  7: "/images/montreval-case/home-7.webp",
  8: "/images/montreval-case/cc-morning.webp",
  9: "/images/montreval-case/cc-clubhouse.webp",
};

const BOARD_KEYS = {
  tl: "Montreval · Mark",
  tr: "01 · Construction",
  bl: "106 nodes · straight runs",
  br: "1200 × 800",
};

function useScale(w: number, h: number, pad = 1) {
  const [s, setS] = useState(0.5);
  useEffect(() => {
    const fit = () =>
      setS(
        Math.min(
          (window.innerWidth * pad) / w,
          (window.innerHeight * pad) / h
        )
      );
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [w, h, pad]);
  return s;
}

function WireSheet({
  scene,
  scale,
  on,
}: {
  scene: (typeof SCENES)[number];
  scale: number;
  on: boolean;
}) {
  const mc = scene.mc?.[0];
  const boxHasMc = scene.boxes.some((b) => b.img && b.img === mc);
  return (
    <div className={`mg-sec is-${scene.cls}${on ? " is-on" : ""}`}>
      <div
        className="mg-sheet"
        style={{
          height: scene.h,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {mc && !boxHasMc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="mc-shot" src={mc} alt="" />
        )}
        {scene.boxes.map((b, i) => (
          <div
            key={i}
            className={`mg-wbox ${b.c}`}
            style={{
              left: b.s.left,
              top: b.s.top,
              width: b.s.width,
              height: b.s.height,
            }}
          >
            <span>{b.l}</span>
            {b.img &&
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.img} alt="" />}
          </div>
        ))}
      </div>
    </div>
  );
}

function HeroSheet({ scale, on }: { scale: number; on: boolean }) {
  const sc = SCENES[0];
  return (
    <div className={`mg-sec is-hero${on ? " is-on" : ""}`}>
      <div
        className="mg-sheet"
        style={{
          height: sc.h,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-photo" src="/images/montreval-case/hero-photo.webp" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-title" src="/images/montreval-case/hero-title.webp" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hero-nav" src="/images/montreval-case/hero-nav.webp" alt="" />
        {sc.boxes.map((b, i) => (
          <div
            key={i}
            className={`mg-wbox ${b.c}`}
            style={{
              left: b.s.left,
              top: b.s.top,
              width: b.s.width,
              height: b.s.height,
            }}
          >
            <span>{b.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MarkScene({ progress, on }: { progress: number; on: boolean }) {
  const scale = useScale(1200, 800, 0.84);
  const mp = Math.min(1, Math.max(0, progress));
  const guideP = Math.min(1, mp / 0.3);
  const polyP = Math.min(1, Math.max(0, (mp - 0.2) / 0.55));
  const fillP = Math.min(1, Math.max(0, (mp - 0.75) / 0.2));

  // pin anchors sampled from the main outline
  const main = (POLYS[1] || POLYS[0] || "").trim().split(/\s+/);
  const anchors: Array<[number, number]> = [];
  for (let i = 0; i < main.length; i += 9) {
    const [x, y] = main[i].split(",").map(Number);
    if (!Number.isNaN(x) && !Number.isNaN(y)) anchors.push([x, y]);
  }

  return (
    <div className={`mark-scene${on ? " is-on" : ""}`}>
      <div className="mg-board" style={{ transform: `scale(${scale})` }}>
        <div className="mg-board_grid" aria-hidden />
        <p className="mg-board_k is-tl">{BOARD_KEYS.tl}</p>
        <p className="mg-board_k is-tr">{BOARD_KEYS.tr}</p>
        <p className="mg-board_k is-bl">{BOARD_KEYS.bl}</p>
        <p className="mg-board_k is-br">{BOARD_KEYS.br}</p>

        <svg className="mark-svg" viewBox="0 0 1200 800" aria-hidden>
          {GUIDES.map((g, i) => {
            const d =
              g.t === "line"
                ? `M ${g.x1} ${g.y1} L ${g.x2} ${g.y2}`
                : g.t === "circle"
                  ? undefined
                  : ((g as { d?: string }).d as string);
            if (g.t === "circle") {
              return (
                <circle
                  key={i}
                  className={`mg-gd${g.fine ? " is-fine" : ""}`}
                  cx={g.cx}
                  cy={g.cy}
                  r={g.r}
                  pathLength={1}
                  style={{ strokeDashoffset: 1 - guideP }}
                />
              );
            }
            return (
              <path
                key={i}
                className={`mg-gd${g.fine ? " is-fine" : ""}`}
                d={d}
                pathLength={1}
                style={{ strokeDashoffset: 1 - guideP }}
              />
            );
          })}
          {POLYS.map((pts, i) => {
            const local = Math.min(
              1,
              Math.max(0, polyP * POLYS.length - i)
            );
            return (
              <polygon
                key={i}
                className="mv-ol"
                points={pts}
                pathLength={1}
                style={{
                  strokeDashoffset: 1 - local,
                  fillOpacity: i === 1 ? fillP : 0,
                }}
              />
            );
          })}
        </svg>

        {anchors.map(([x, y], i) => {
          const th = (i / anchors.length) * 0.7;
          const shown = mp > 0.15 + th;
          const done = mp > 0.88;
          return (
            <i
              key={i}
              className={`mg-pin${shown ? " is-shown" : ""}${done ? " is-done" : ""}`}
              style={{ left: x, top: y }}
            >
              {i + 1}
            </i>
          );
        })}
      </div>
    </div>
  );
}

export default function LabStory() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const beatF = progress * ALL_BEATS.length;
  const beat = Math.min(ALL_BEATS.length - 1, Math.floor(beatF));
  const scene = SCENE_OF_BEAT[beat] ?? 0;
  const isLight = scene === 6;
  const markP = scene === 6 ? (beatF - 9) / 5 : 0;
  const sheetScale = useScale(1440, 931, 0.92);

  const lines = ALL_BEATS[beat] || [""];

  return (
    <div
      className={`cp11${isLight ? " is-light" : ""}`}
      ref={ref}
      style={{ height: "calc(100svh * 30)" }}
    >
      <div className="st_pin">
        <div className="st_stage">
          <HeroSheet scale={sheetScale} on={scene === 0} />
          {SCENES.slice(1).map((sc, i) => (
            <WireSheet
              key={sc.cls + i}
              scene={sc}
              scale={sheetScale}
              on={scene === i + 1}
            />
          ))}
          <MarkScene progress={markP} on={scene === 6} />
          {/* s6 chapters */}
          {scene >= 7 && scene <= 9 && (
            <div className="mg-sec is-s6 is-on s6-chapter">
              <div
                className="mg-sheet"
                style={{
                  height: 749,
                  transform: `translate(-50%, -50%) scale(${sheetScale})`,
                }}
              >
                {scene === 7 && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img className="mc-shot" src={S6_SHOTS[7]} alt="" />
                    {SCENES[6].boxes.slice(0, 8).map((b, i) => (
                      <div
                        key={i}
                        className={`mg-wbox ${b.c}`}
                        style={{
                          left: b.s.left,
                          top: b.s.top,
                          width: b.s.width,
                          height: b.s.height,
                        }}
                      >
                        <span>{b.l}</span>
                      </div>
                    ))}
                  </>
                )}
                {scene > 7 && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="mc-shot" src={S6_SHOTS[scene]} alt="" />
                )}
              </div>
            </div>
          )}
          <div className={`st_fade${isLight ? " is-light" : ""}`} aria-hidden />
          <div
            className="st_curtain"
            style={{ opacity: scene === 10 ? Math.min(1, (beatF - 19.4) / 2) : 0 }}
            aria-hidden
          />
        </div>

        <div className="st_ui">
          <p className="mono st_label">[ Lab — Montreval Golf ]</p>
          <div className="st_beat" key={beat}>
            <h2 className="st_h">
              <i className="st_glow" aria-hidden />
              {lines.map((l, i) => (
                <span className="st_line-mask" key={i}>
                  <span className="st_line" style={{ animationDelay: `${i * 0.09}s` }}>
                    {l}
                  </span>
                </span>
              ))}
            </h2>
          </div>
          <p className="mono st_count">
            <b>{String(beat + 1).padStart(2, "0")}</b> / {ALL_BEATS.length}
          </p>
        </div>
      </div>
    </div>
  );
}
