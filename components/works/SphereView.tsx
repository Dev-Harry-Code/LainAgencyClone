"use client";

import { useEffect, useRef } from "react";

type Row = [string, string, string, string, string, string, boolean];

/** Simplified take on the reference "360°" view: a draggable ring of project cards. */
export default function SphereView({
  cards,
  onClose,
}: {
  cards: Row[];
  onClose: () => void;
}) {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const angleRef = useRef(0);
  const velRef = useRef(0.12);
  const dragRef = useRef<{ active: boolean; lastX: number }>({
    active: false,
    lastX: 0,
  });

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const ring = ringRef.current;
      if (ring) {
        if (!dragRef.current.active) {
          velRef.current += (0.12 - velRef.current) * 0.02;
        }
        angleRef.current += velRef.current;
        ring.style.transform = `translateZ(-34vw) rotateY(${angleRef.current}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const down = (e: PointerEvent) => {
      dragRef.current = { active: true, lastX: e.clientX };
    };
    const move = (e: PointerEvent) => {
      if (!dragRef.current.active) return;
      const dx = e.clientX - dragRef.current.lastX;
      dragRef.current.lastX = e.clientX;
      angleRef.current += dx * 0.25;
      velRef.current = dx * 0.25;
    };
    const up = () => {
      dragRef.current.active = false;
    };
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  const n = cards.length;

  return (
    <div className="wk_sphere" aria-label="360 degree project view">
      <div className="wk_sphere-stage">
        <div className="wk_sphere-ring" ref={ringRef}>
          {cards.map((c, i) => (
            <a
              className="wk_sphere-card"
              key={c[0]}
              href={`/works/${c[0]}`}
              style={{ transform: `rotateY(${(360 / n) * i}deg) translateZ(34vw)` }}
            >
              {c[6] ? (
                <video src={c[5]} autoPlay muted loop playsInline />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c[5]} alt={c[1]} />
              )}
              <span className="mono wk_sphere-name">{c[1]}</span>
            </a>
          ))}
        </div>
      </div>
      <p className="mono wk_sphere-hint">Drag to spin — click a card to open</p>
      <button type="button" className="wk_sphere-close mono" onClick={onClose}>
        [ Back to grid ]
      </button>
    </div>
  );
}
