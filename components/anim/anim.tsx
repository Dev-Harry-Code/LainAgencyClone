"use client";

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

/** Adds `is-in` class when the element scrolls into view (once). */
export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/** Reveal wrapper: children get `is-in` when visible. */
export function Reveal({
  children,
  as: Tag = "div",
  threshold,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  threshold?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(threshold);
  return (
    <Tag
      ref={ref}
      className={`${className}${inView ? " is-in" : ""}`}
    >
      {children}
    </Tag>
  );
}

/** Splits text into per-word spans that light up in sequence. */
export function FillText({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.35);
  const words = text.split(" ");
  return (
    <span ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className={`fill-word${inView ? " is-in" : ""}`}
          style={{ transitionDelay: `${delay + i * 0.045}s` }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/** Counts a number up when scrolled into view. */
export function Counter({
  to,
  suffix = "",
  decimals = 0,
  duration = 1600,
  className = "",
}: {
  to: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.4);
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  return (
    <div ref={ref} className={className}>
      {val.toFixed(decimals)}
      {suffix}
    </div>
  );
}
