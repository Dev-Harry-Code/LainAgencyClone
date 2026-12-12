"use client";

import { useMemo, useState } from "react";
import { ARTICLES } from "./content-data";

const FILTERS = [
  "Website",
  "Branding",
  "App design",
  "Social media",
  "Graphic design",
];
const TOPICS = [
  "Website design",
  "Branding",
  "App design",
  "Social media design",
  "Graphic design",
];
const PER_PAGE = 10;

export default function ResourcesIndex() {
  const [filter, setFilter] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const matched = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      const cat = a.meta[0] || "";
      const byCat = !filter || cat === filter;
      const byQ =
        !q ||
        (a.name + " " + a.excerpt + " " + a.meta.join(" "))
          .toLowerCase()
          .includes(q);
      return byCat && byQ;
    });
  }, [filter, query]);

  const pages = Math.max(1, Math.ceil(matched.length / PER_PAGE));
  const current = Math.min(page, pages);

  const setF = (f: string) => {
    setFilter(filter === f ? null : f);
    setPage(1);
  };

  return (
    <section className="bl">
      <div className="grid-lines" aria-hidden />
      <div className="bl_head">
        <p className="label-mono bl_label">[ Resources ]</p>
        <h1 className="bl_title">
          <span className="bl_line-mask">
            <span className="bl_line">Design guides</span>
          </span>
          <span className="bl_line-mask">
            <span className="bl_line">&amp; insights.</span>
          </span>
        </h1>
        <div className="bl_side">
          <p className="mono-caps bl_sub">
            Practical guides on website design, branding, app design, social
            media and graphic design from LAIN, a design and technology studio.
          </p>
        </div>
        <div className="bl_tools">
          <div className="bl_filters">
            {FILTERS.map((f) => (
              <button
                type="button"
                key={f}
                className={`bl_filter mono${filter === f ? " is-on" : ""}`}
                onClick={() => setF(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <input
            className="bl_search-in mono"
            type="search"
            placeholder="Search articles"
            aria-label="Search articles"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      <p className="mono bl_count">
        {matched.length} article{matched.length === 1 ? "" : "s"}, page{" "}
        {current} of {pages}
      </p>

      <div className="bl_browse mono">
        <span>Browse by topic</span>
        {TOPICS.map((t) => (
          <button
            type="button"
            key={t}
            className={`bl_filter mono${filter === t ? " is-on" : ""}`}
            onClick={() => setF(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="bl_grid">
        {matched.map((a, i) => {
          const onPage = i >= (current - 1) * PER_PAGE && i < current * PER_PAGE;
          return (
            <article
              className="bl_card"
              key={a.href}
              hidden={!onPage}
            >
              <a
                className="bl_media"
                href={a.href.startsWith("/") ? a.href : "#"}
                tabIndex={-1}
                aria-hidden="true"
              >
                {a.img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="bl_img"
                    src={a.img}
                    alt=""
                    width={1600}
                    height={1200}
                    loading="lazy"
                  />
                )}
              </a>
              <span className="concept_frame bl_frame" aria-hidden />
              <div className="bl_meta">
                <p className="mono bl_info">
                  <span className="tag">{a.meta[0]}</span>
                  {a.meta[1] && <span>{a.meta[1]}</span>}
                  {a.meta[2] && <span>{a.meta[2]}</span>}
                </p>
                <h2 className="bl_name">
                  <a
                    className="bl_link"
                    href={a.href.startsWith("/") ? a.href : "#"}
                  >
                    {a.name}
                  </a>
                </h2>
                <p className="mono-caps bl_excerpt">{a.excerpt}</p>
              </div>
            </article>
          );
        })}
        {matched.length === 0 && (
          <p className="mono bl_empty" style={{ gridColumn: "1 / -1" }}>
            No articles match — try another topic or search.
          </p>
        )}
      </div>

      <div className="bl_pager">
        <button
          type="button"
          className="bl_pg bl_pg-step mono"
          onClick={() => setPage(Math.max(1, current - 1))}
          disabled={current <= 1}
        >
          Prev
        </button>
        {Array.from({ length: pages }, (_, i) => (
          <button
            type="button"
            key={i}
            className={`bl_pg mono${current === i + 1 ? " is-on" : ""}`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button
          type="button"
          className="bl_pg bl_pg-step mono"
          onClick={() => setPage(Math.min(pages, current + 1))}
          disabled={current >= pages}
        >
          Next
        </button>
      </div>
    </section>
  );
}
