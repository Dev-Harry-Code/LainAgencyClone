"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";

type MenuState = { open: boolean; toggle: () => void; close: () => void };

const MenuCtx = createContext<MenuState>({
  open: false,
  toggle: () => {},
  close: () => {},
});

export const useMenu = () => useContext(MenuCtx);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function Providers({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    window.__lenis = lenis;
    let id = requestAnimationFrame(function raf(t: number) {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const lenis = window.__lenis;
    if (lenis) {
      if (open) lenis.stop();
      else lenis.start();
    }
  }, [open]);

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <MenuCtx.Provider value={{ open, toggle, close }}>
      {children}
    </MenuCtx.Provider>
  );
}
