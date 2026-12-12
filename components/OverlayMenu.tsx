"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useMenu } from "./Providers";

const LINKS = [
  { n: "01", t: "Home", href: "/" },
  { n: "02", t: "About", href: "/about" },
  { n: "03", t: "Works", href: "/works" },
  { n: "04", t: "Lab", href: "/lab" },
  { n: "05", t: "Contact", href: "/contact" },
];

const SOCIALS = [
  { t: "Dribbble", href: "https://dribbble.com/laingroup" },
  { t: "Instagram", href: "https://www.instagram.com/laingroup/" },
  { t: "Behance", href: "https://www.behance.net/laingroup" },
  { t: "Pinterest", href: "https://www.pinterest.com/laingroup/" },
  { t: "LinkedIn", href: "https://www.linkedin.com/company/laingroup" },
];

function StudioTime() {
  const [t, setT] = useState("—");
  useEffect(() => {
    const tick = () =>
      setT(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Jakarta",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="menu_time">{t}</span>;
}

export default function OverlayMenu() {
  const { open, close } = useMenu();
  const pathname = usePathname();

  return (
    <nav
      className="menu"
      id="lain-menu"
      aria-hidden={!open}
      aria-label="Menu"
    >
      <div className="menu_cols" aria-hidden>
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="menu_grid grid-lines is-dark" aria-hidden />
      <div className="menu_inner">
        <p className="label-mono menu_label">[ Menu ]</p>
        <ul className="menu_list">
          {LINKS.map((l) => (
            <li className="menu_item" key={l.n}>
              <a
                className={`menu_a${l.href === pathname ? " is-current" : ""}`}
                href={l.href}
                onClick={close}
                aria-current={l.href === pathname ? "page" : undefined}
              >
                <span className="mono menu_n">{l.n}</span>
                <span className="menu_t">
                  {l.t.split("").map((c, i) => (
                    <span className="menu_l" key={i} aria-hidden>
                      <span style={{ transitionDelay: `${0.05 * i}s` }}>
                        {c}
                      </span>
                    </span>
                  ))}
                  <span className="menu_t-sr">{l.t}</span>
                </span>
                <span className="menu_dot" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
        <div className="menu_info">
          <div className="menu_block">
            <p className="mono menu_block-label">Social</p>
            {SOCIALS.map((s) => (
              <p className="mono-caps menu_line" key={s.t}>
                <a className="menu_link" href={s.href} target="_blank" rel="noreferrer">
                  {s.t}
                </a>
              </p>
            ))}
          </div>
          <div className="menu_block">
            <p className="mono menu_block-label">Misc</p>
            <p className="mono-caps menu_line">
              <a className="menu_link" href="/resources">
                Resources
              </a>
            </p>
          </div>
          <div className="menu_block">
            <p className="mono menu_block-label">Get in touch</p>
            <p className="mono-caps menu_line">
              <a className="menu_link" href="mailto:contact@lainagency.com">
                contact@lainagency.com
              </a>
            </p>
            <p className="mono-caps menu_line">
              <a
                className="menu_link"
                href="https://wa.me/6285128037577"
                target="_blank"
                rel="noreferrer"
              >
                +62 851 2803 7577
              </a>
            </p>
          </div>
          <div className="menu_block">
            <p className="mono menu_block-label">Studio time</p>
            <p className="mono-caps menu_line">
              <StudioTime />
            </p>
            <p className="mono-caps menu_line">
              <span className="menu_dim">Working with clients worldwide</span>
            </p>
          </div>
        </div>
      </div>
      <div className="menu_peek" aria-hidden>
        <div className="menu_peek-in" />
      </div>
    </nav>
  );
}
