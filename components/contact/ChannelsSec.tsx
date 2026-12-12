"use client";

import { useInView } from "../anim/anim";

type Channel = {
  n: string;
  t: string;
  h: string;
  sub: string;
  go: string;
  href: string;
  ext?: boolean;
};

const CHANNELS: Channel[] = [
  { n: "01", t: "Book a Call", h: "Book a Call", sub: "Calendly", go: "[ Book ]", href: "https://lainagency.com/book", ext: true },
  { n: "02", t: "WhatsApp", h: "WhatsApp", sub: "+62 851 2803 7577", go: "[ Chat ]", href: "https://wa.me/6285128037577?text=Hi%20LAIN!", ext: true },
  { n: "03", t: "Email", h: "Email", sub: "contact@lainagency.com", go: "[ Write ]", href: "mailto:contact@lainagency.com" },
  { n: "04", t: "Dribbble", h: "Dribbble", sub: "@laingroup", go: "[ Follow ]", href: "https://dribbble.com/laingroup", ext: true },
  { n: "05", t: "Instagram", h: "Instagram", sub: "@laingroup", go: "[ Follow ]", href: "https://www.instagram.com/laingroup/", ext: true },
  { n: "06", t: "Behance", h: "Behance", sub: "@laingroup", go: "[ Follow ]", href: "https://www.behance.net/laingroup", ext: true },
  { n: "07", t: "Pinterest", h: "Pinterest", sub: "@laingroup", go: "[ Follow ]", href: "https://www.pinterest.com/laingroup/", ext: true },
  { n: "08", t: "LinkedIn", h: "LinkedIn", sub: "@laingroup", go: "[ Follow ]", href: "https://www.linkedin.com/company/laingroup", ext: true },
];

function Roll({ text }: { text: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  return (
    <span className="cxc_t" ref={ref}>
      <span className="cxc_t-in">
        {text.split("").map((c, i) => (
          <span
            key={i}
            className="cxc_t-l"
            style={{
              animationDelay: `${i * 0.03}s`,
              animationPlayState: inView ? "running" : "paused",
            }}
          >
            {c === " " ? "\u00A0" : c}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function ChannelsSec() {
  return (
    <section className="cx is-channels" id="channels">
      <div className="grid-lines is-dark cx_lines" aria-hidden />
      <div className="cx_inner">
        <div className="cx_head">
          <p className="label-mono cx_label">[ Elsewhere ]</p>
          <h2 className="cx_title">
            <span className="cx_line-mask">
              <span className="cx_line">Or find us</span>
            </span>
            <span className="cx_line-mask">
              <span className="cx_line">elsewhere.</span>
            </span>
          </h2>
          <div className="cx_side">
            <p className="mono-caps cx_sub">
              Rather talk than type? Message the studio directly, or follow the
              work as it ships.
            </p>
          </div>
        </div>

        <ul className="cxc_list">
          {CHANNELS.map((c) => (
            <li className="cxc_row" key={c.n}>
              <span className="cxc_hl" aria-hidden />
              <a
                className="cxc_a"
                href={c.href}
                {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <span className="mono cxc_n">{c.n}</span>
                <Roll text={c.t} />
                <span className="mono-caps cxc_h">
                  {c.h}
                  <br />
                  {c.sub}
                </span>
                <span className="mono cxc_go">{c.go}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
