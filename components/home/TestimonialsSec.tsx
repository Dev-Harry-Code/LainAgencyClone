"use client";

import { useRef } from "react";
import { Reveal, useInView } from "../anim/anim";

type Quote = {
  text: string;
  name: string;
  co: string;
};

const QUOTES: Quote[] = [
  {
    text: "Fantastic studio. They took the time to iterate on a complex brief. I'm delighted with the outcome - it's better than I imagined which is testimony to their commitment to the project. I look forward to working with them again in the future!",
    name: "Sean Rice",
    co: "SYCL",
  },
  {
    text: "I can not say enough good things about Lain, so I will keep it short..these guys are IT! If you are on the fence about hiring them, I hope this review helps you make the right decision by getting them on board with your team. You will not regret it.",
    name: "Sev",
    co: "The Good Ring",
  },
  {
    text: "Working with LAIN was an absolute pleasure. The team did a brilliant job on the project, but beyond the project is what impressed me the most. They provided daily updates, regularly sought feedback, quickly incorporated my feedback, and were open to discussions about the direction of the design. They really know their craft, and had excellent suggestions for the UI/UX of the website design, and the result is stunning. I look forward to continuing to work with LAIN on my next project.",
    name: "Mike Lawrence",
    co: "Quantis Tools",
  },
  {
    text: "The Lain team were an absolute pleasure to work with. Attentive and responsive from the first day. They accommodated all the feedback from my team, and were able to execute to the tee. Will definitely be working with them again, and highly recommend others to as well.",
    name: "Hayden Kim",
    co: "Fairwayze",
  },
  {
    text: "LAIN provided a professional, thoughtful and collaborative experience, with clear communication and a genuine effort to understand our business and objectives.",
    name: "Gus Nader",
    co: "Ameri Selections",
  },
  {
    text: "I had an amazing experience with LAIN, they helped me design my brand and my website from A to Z. They also designed my packaging for my product and everything was done on time and with quality. They were very adaptive when I wanted things changed and they helped wherever they could. Communication was fast and prompt. I would work with them again in the future!!",
    name: "Quan Vu",
    co: "Matcha Morning",
  },
  {
    text: "It was an absolute pleasure working with LAIN. The team was professional, responsive, and very easy to communicate with throughout the entire project. They understood the vision for Runway Relay and delivered a result that exceeded my expectations. I genuinely enjoyed the whole process and would highly recommend them.",
    name: "Aisha M.",
    co: "Runway Relay",
  },
  {
    text: "The website they designed and developed is outstanding. They were super responsive and easy to work with throughout the whole process. The site promotes a luxury brand image and, even more importantly, converts visitors to prospects. I highly recommend working with Lain.",
    name: "Ryan E.",
    co: "Lumineer",
  },
];

function Slot({ quotes }: { quotes: Quote[] }) {
  return (
    <div className="tmw_slot">
      {quotes.map((q) => (
        <article className="tmw_card" key={q.name}>
          <div className="tmw_tilt">
            <span className="tmw_fill" aria-hidden />
            <span className="tmw_frame" aria-hidden />
            <p className="tmw_q">{q.text}</p>
            <div className="tmw_who">
              <p className="tmw_name">{q.name}</p>
              <p className="mono tmw_co">{q.co}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function TestimonialsSec() {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const { ref: secRef, inView } = useInView<HTMLDivElement>(0.15);

  return (
    <>
      <section className="tm" ref={secRef}>
        <div className={`tm_inner${inView ? " is-in" : ""}`}>
          <p className="label-mono tm_label">[ Testimonials ]</p>
          <h2 className="tm_title">
            <span className="tm_line-mask">
              <span className="tm_line">Kind words</span>
            </span>
            <span className="tm_line-mask">
              <span className="tm_line">from our clients.</span>
            </span>
          </h2>
          <div className="tm_side">
            <p className="mono-caps tm_sub">
              The people we build with, in their own words.
            </p>
          </div>

          <div className="tmw_row" ref={rowRef}>
            <Slot quotes={QUOTES.slice(0, 2)} />
            <Slot quotes={QUOTES.slice(2, 4)} />
            <Slot quotes={QUOTES.slice(4, 6)} />
            <Slot quotes={QUOTES.slice(6, 8)} />
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta_gl" aria-hidden />
        <div className="cta_frame">
          <div className="cta_card">
            <h2 className="cta_title">
              Got a project
              <br />
              in mind?
            </h2>
            <p className="cta_text">
              Contact us today to schedule a consultation and discover how LAIN
              can transform your digital landscape.
            </p>
            <div className="cta_btns">
              <a className="bracket-btn" href="/contact">
                Send message
              </a>
              <a className="cta_mail" href="mailto:contact@lainagency.com">
                contact@lainagency.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
