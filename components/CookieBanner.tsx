"use client";

import { useEffect, useState } from "react";

const KEY = "lain-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const decide = (value: "accepted" | "declined") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="consent" role="dialog" aria-label="Cookies">
      <p className="label-mono consent_label">[ Cookies ]</p>
      <p className="mono-caps consent_text">
        We use cookies to keep the site working and to understand how it is
        used. You can decline at any time.{" "}
        <a className="consent_link" href="/privacy-policy#cookies">
          Cookie policy
        </a>
      </p>
      <div className="consent_row">
        <button
          className="bracket-btn is-dark consent_btn"
          type="button"
          onClick={() => decide("accepted")}
        >
          Got it
        </button>
        <button
          className="bracket-btn is-dark consent_btn is-quiet"
          type="button"
          onClick={() => decide("declined")}
        >
          Decline
        </button>
      </div>
    </div>
  );
}
