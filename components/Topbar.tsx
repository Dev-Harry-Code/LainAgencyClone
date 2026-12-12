"use client";

import { useMenu } from "./Providers";

export default function Topbar() {
  const { open, toggle } = useMenu();

  return (
    <header className="topbar">
      <div className="topbar_plus">
        <span className="topbar_plus-i" aria-hidden />
        <span className="topbar_plus-i" aria-hidden />
        <button className="topbar_sound" aria-label="Toggle sound" type="button">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path
              d="M2 5.2v3.6h2.2L7.4 11V3L4.2 5.2H2Z"
              fill="currentColor"
            />
            <path
              d="M9.2 5.1a2.7 2.7 0 0 1 0 3.8M10.7 3.6a4.8 4.8 0 0 1 0 6.8"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      <a className="topbar_logo" href="/" aria-label="LAIN home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="topbar_logo-img"
          src="/images/lain-logo.svg"
          alt="LAIN"
        />
      </a>
      <div className="topbar_loc">Website • UI/UX • Branding Agency</div>
      <a className="bracket-btn is-dark topbar_cta" href="/contact">
        Contact Us
      </a>
      <button
        className={`topbar_menu${open ? " is-open" : ""}`}
        aria-label="Menu"
        aria-expanded={open}
        type="button"
        onClick={toggle}
      >
        <span className="topbar_menu-line" />
        <span className="topbar_menu-line" />
      </button>
    </header>
  );
}
