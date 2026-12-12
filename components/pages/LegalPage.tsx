import type { FaqItem } from "./content-data";

type Props = {
  label: string;
  title: [string, string];
  meta: string;
  items: FaqItem[];
};

export default function LegalPage({ label, title, meta, items }: Props) {
  return (
    <section className="legal">
      <div className="grid-lines is-dark" aria-hidden />
      <div className="legal_head">
        <p className="label-mono legal_label">{label}</p>
        <h1 className="legal_title">
          <span className="legal_line-mask">
            <span className="legal_line">{title[0]}</span>
          </span>
          <span className="legal_line-mask">
            <span className="legal_line">{title[1]}</span>
          </span>
        </h1>
        <p className="mono-caps legal_meta">{meta}</p>
      </div>

      <div className="legal_list">
        {items.map((it) => (
          <article className="legal_item" key={it.n}>
            <p className="mono legal_n">{it.n}</p>
            <h2 className="legal_h">{it.q}</h2>
            <div className="legal_body">
              {it.a.map((p, i) => (
                <p className="mono-caps legal_p" key={i}>
                  {p}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
