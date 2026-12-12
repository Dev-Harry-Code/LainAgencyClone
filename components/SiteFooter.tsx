import type { ReactNode } from "react";

type Props = {
  nextLabel?: string;
  nextTitle?: [string, string];
  nextHref?: string;
  children?: ReactNode;
};

export default function SiteFooter({
  nextLabel = "About",
  nextTitle = ["Built for", "what's next."],
  nextHref = "/about",
}: Props) {
  return (
    <footer className="footer is-curtain">
      <div className="footer_grid">
        <span className="footer_vline is-a" aria-hidden />
        <span className="footer_vline is-b" aria-hidden />

        <div className="footer_head">
          <p className="mono footer_kicker">
            LET&apos;S BUILD WORK THAT INSPIRES.
          </p>
          <h2 className="footer_title">
            Ready to build
            <br />
            something bold?
          </h2>
        </div>

        <div className="footer_info">
          <div className="footer_block">
            <p className="mono footer_block-label">Enquire</p>
            <a className="footer_link" href="mailto:contact@lainagency.com">
              contact@lainagency.com
            </a>
            <a
              className="footer_link"
              href="https://wa.me/6285128037577"
              target="_blank"
              rel="noreferrer"
            >
              +62 851 2803 7577
            </a>
          </div>
          <div className="footer_block">
            <p className="mono footer_block-label">Social</p>
            <a
              className="footer_link"
              href="https://dribbble.com/laingroup"
              target="_blank"
              rel="noreferrer"
            >
              Dribbble
            </a>
            <a
              className="footer_link"
              href="https://www.instagram.com/laingroup/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="footer_link"
              href="https://www.behance.net/laingroup"
              target="_blank"
              rel="noreferrer"
            >
              Behance
            </a>
            <a
              className="footer_link"
              href="https://www.pinterest.com/laingroup/"
              target="_blank"
              rel="noreferrer"
            >
              Pinterest
            </a>
            <a
              className="footer_link"
              href="https://www.linkedin.com/company/laingroup"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
          <div className="footer_block">
            <p className="mono footer_block-label">Menu</p>
            <a className="footer_link" href="/">
              Home
            </a>
            <a className="footer_link" href="/about">
              About
            </a>
            <a className="footer_link" href="/works">
              Works
            </a>
            <a className="footer_link" href="/lab">
              Lab
            </a>
            <a className="footer_link" href="/resources">
              Resources
            </a>
            <a className="footer_link" href="/contact">
              Contact
            </a>
          </div>
        </div>

        <div className="footer_scroll">
          <div className="footer_scroll-bar" aria-hidden />
          <p className="footer_scroll-text">Scroll to {nextLabel} Page</p>
        </div>

        <div className="footer_legal">
          <div>
            <a className="footer_legal-link" href="/faq">
              FAQ
            </a>
            {" · "}
            <a className="footer_legal-link" href="/privacy-policy">
              Privacy Policy
            </a>
          </div>
          <div>All rights reserved ©2026</div>
        </div>

        <div className="footer_collage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ph-08-strip.webp" alt="" />
          <p className="mono footer_preview-k">[ Next page — {nextLabel} ]</p>
          <p className="footer_preview-t">
            {nextTitle[0]}
            <br />
            {nextTitle[1]}
          </p>
          <i className="footer_preview-bar" aria-hidden />
        </div>

        <div className="footer_logo" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/lain-logo.svg" alt="" />
        </div>
      </div>
    </footer>
  );
}
