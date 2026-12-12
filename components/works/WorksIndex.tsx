"use client";

import { useMemo, useState } from "react";
import SphereView from "./SphereView";

type Row = [slug: string, name: string, cat: string, ind: string, desc: string, media: string, video: boolean];

const CARDS: Row[] = [
  ["rus", "Rus", "Website", "Fashion", "E-commerce website and Instagram post for a luxury fashion label.", "/images/works/rus-p-800.webp", false],
  ["arcmail", "Arcmail", "Website", "Email marketing", "Dark website for an email marketing platform that works from the CRM.", "/images/works/arcmail-p-800.webp", false],
  ["monolith", "Monolith", "Branding", "Music", "Brutalist identity, gig posters, social media and website for a music label.", "/images/works/monolith-p-800.webp", false],
  ["urbanova", "Urbanova", "Branding", "Real estate", "Brand identity, website, brochure and social media for a real estate agency.", "/images/works/urbanova-p-800.webp", false],
  ["auralee", "Auralee", "Website", "Fashion", "Website for a Tokyo clothing label, with campaign pages and a responsive layout.", "/images/works/auralee-p-800.webp", false],
  ["stonehaven", "StoneHaven", "Website", "Finance", "Website for a wealth manager, lit by teal glass and a classic serif.", "/images/works/stonehaven-p-800.webp", false],
  ["lima-ai", "Lima AI", "Website", "AI", "Marketing website and visual system for an AI productivity workspace.", "/images/works/lima-ai-p-800.webp", false],
  ["weyve", "Weyve", "Branding", "Wealth", "Brand identity, presentation deck and social media for a wealth platform that moves with you.", "/images/works/weyve-p-800.webp", false],
  ["outverge", "Outverge", "Branding", "Sportswear", "Forest-green identity and Instagram feed for an outdoor sportswear brand.", "/images/works/outverge-p-800.webp", false],
  ["axiss", "AXISS", "Branding", "Architecture", "Brand identity, presentation deck and social media for an architecture studio, drawn like a set of plans.", "/images/works/axiss-p-800.webp", false],
  ["fleetly", "Fleetly", "App design", "Car rental", "Management dashboard for a car rental fleet, with an Instagram carousel.", "/images/works/fleetly-p-800.webp", false],
  ["omni-agent", "Omni Agent", "Website", "AI", "Website and dashboard for an AI copilot that works the way you ask: in a sentence.", "/images/works/omni-agent-p-800.webp", false],
  ["nexwell", "Nexwell", "Website", "Wellness", "Website and Instagram post for a daily supplement brand.", "/images/works/nexwell-p-800.webp", false],
  ["seon-clinic", "Seon Clinic", "Website", "Skin clinic", "Three-page website for a skin clinic: warm photographs, plain headlines and a plan drawn as a circle.", "/images/works/seon-clinic-p-800.webp", false],
  ["morgana", "Morgana", "Branding", "Crypto", "Brand identity, website, pitch deck and social media for a crypto trading platform.", "/images/works/morgana-p-800.webp", false],
  ["ovia", "OVIA", "Website", "Wellness", "Website for a yoga and pilates studio: warm light, a flared serif and one olive green.", "/media/ovia-home.mp4", true],
  ["verden", "Verden", "Website", "Energy", "Website, brand system and Instagram post for a renewable energy company.", "/images/works/verden-p-800.webp", false],
  ["james-holt", "James Holt", "Website", "Portfolio", "Portfolio website and book page for an art director, with an Instagram carousel.", "/images/works/james-holt-p-800.webp", false],
  ["montreval", "Montreval", "Branding", "Golf club", "Brand identity, prospectus, social media and website for a heritage country club.", "/images/works/montreval-v2-p-800.webp", false],
  ["kiosk", "KIOSK", "Website", "Beverage", "Four-page website for a fruit soda in four flavours, loud pink, lime and yellow.", "/media/kiosk-home.mp4", true],
  ["aurel-vance", "Aurel Vance", "Website", "Photography", "Portfolio website for a photographer, laid out like a printed contact sheet.", "/images/works/aurel-vance-p-800.webp", false],
  ["creagen-hayes", "Creagen Hayes", "Branding", "Portfolio", "Personal brand and portfolio website for a creative director.", "/images/works/creagen-hayes-p-800.webp", false],
  ["ordin", "Ordin", "Branding", "AI", "Logo, identity, deck and social feed for a government AI analytics company.", "/media/27776031_Ordin.mp4", true],
  ["floware", "Floware", "App design", "Warehouse", "Dashboard and landing page for a robotic warehouse.", "/images/works/floware-p-800.webp", false],
  ["lago", "Lago", "Website", "Interior", "Website for a modern interior and furniture studio, with an Instagram carousel.", "/media/27691125_LAGO.mp4", true],
  ["aerium", "Aerium", "App design", "Smart home", "Website and mobile app for a smart home climate system, in dark glass.", "/images/works/aerium-p-800.webp", false],
  ["mavelle", "Mavelle", "Branding", "Fragrance", "Visual identity and campaign for a perfume house and its first scent.", "/media/mavelle-slide-01.mp4", true],
  ["elios", "Elios", "Website", "Logistics", "Website and visual system for a freight and shipping company, built from the container yard up.", "/media/27602125_Elios.mp4", true],
  ["loire", "Loire", "Website", "Tennis", "Three-page website for a private tennis coaching studio: court green, motion-blurred photography, one thin headline.", "/images/works/loire-p-800.webp", false],
  ["gravixpoint", "GravixPoint", "Website", "Construction", "Website and Instagram post for an industrial construction company, drawn like a plan.", "/images/works/gravixpoint-p-800.webp", false],
  ["syntra", "Syntra", "Website", "AI", "Website, brand identity, pitch deck and social media for an AI agent platform.", "/images/works/syntra-p-800.webp", false],
];

const FILTERS = ["Website", "Branding", "App design", "Social media", "Graphic design"];

function Card({ row, muted }: { row: Row; muted: boolean }) {
  const [slug, name, cat, ind, desc, media, video] = row;
  return (
    <a
      className={`wk_card${muted ? " is-muted" : ""}`}
      href={`/works/${slug}`}
    >
      <div className="wk_media">
        {video ? (
          <video className="wk_img" src={media} autoPlay muted loop playsInline />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="wk_img" src={media} alt={name} loading="lazy" />
        )}
        <span className="concept_frame wk_frame" aria-hidden />
        <div className="wk_view">
          <span className="mono">See Detail</span>
        </div>
      </div>
      <div className="wk_meta">
        <p className="wk_name">{name}</p>
        <div className="wk_tags">
          <span className="tag">{cat}</span>
          <span className="tag">{ind}</span>
        </div>
        <p className="mono wk_desc">{desc}</p>
      </div>
    </a>
  );
}

export default function WorksIndex() {
  const [filter, setFilter] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"grid" | "sphere">("grid");

  const match = (r: Row) => {
    const byCat = !filter || r[2] === filter;
    const byQ = !query || (r[1] + " " + r[3] + " " + r[4]).toLowerCase().includes(query.toLowerCase());
    return byCat && byQ;
  };

  const visible = useMemo(() => CARDS.filter(match), [filter, query]);
  const colA = visible.filter((_, i) => i % 2 === 0);
  const colB = visible.filter((_, i) => i % 2 === 1);

  return (
    <section className={`wk is-w${view === "sphere" ? " is-sphere" : ""}`}>
      <div className="wk_content">
        <div className="wk_head">
          <p className="label-mono wk_label">[ Works ]</p>
          <h1 className="wk_title">
            <span className="wk_line-mask">
              <span className="wk_line">Selected</span>
            </span>
            <span className="wk_line-mask">
              <span className="wk_line">works.</span>
            </span>
          </h1>
          <div className="wk_side">
            <p className="mono-caps wk_sub">
              Websites, brand identities, apps, social media and graphic
              design, each one built to set its owner apart.
            </p>
          </div>
          <div className="wk_filters">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`wk_filter mono${filter === f ? " is-on" : ""}`}
                onClick={() => setFilter(filter === f ? null : f)}
              >
                {f}
              </button>
            ))}
            <input
              className="wk_search-in mono"
              type="search"
              placeholder="Search works"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search works"
            />
            <div className="wk_views">
              <button
                type="button"
                className={`wk_view-b${view === "grid" ? " is-on" : ""}`}
                onClick={() => setView("grid")}
              >
                Grid
              </button>
              <button
                type="button"
                className={`wk_view-b${view === "sphere" ? " is-on" : ""}`}
                onClick={() => setView("sphere")}
              >
                360°
              </button>
            </div>
          </div>
        </div>

        <p className="seo-text">
          Selected works by LAIN. Websites, brand identities, apps, social media
          and graphic design, each one built to set its owner apart. Filter by
          Website, Branding, App design, Social media or Graphic design.
        </p>

        <div className="wk_grid">
          <div className="wk_col">
            {colA.map((r) => (
              <Card row={r} muted={false} key={r[0]} />
            ))}
          </div>
          <div className="wk_col is-right">
            {colB.map((r) => (
              <Card row={r} muted={false} key={r[0]} />
            ))}
          </div>
          <p className={`wk_empty mono${visible.length === 0 ? " is-on" : ""}`}>
            No projects match this filter — try another one.
          </p>
        </div>

        <p className="mono wk_read">
          {String(visible.length).padStart(2, "0")} PROJECTS · EST. 2021
        </p>
      </div>

      {view === "sphere" && (
        <SphereView cards={CARDS} onClose={() => setView("grid")} />
      )}
    </section>
  );
}
