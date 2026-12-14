"use client";
import { Stars } from "../components/Stars";
import { Reveal, SectionHeader } from "../components/ui";
import { TESTIMONIALS } from "../data";
export function Testimonials() {
  return (
    <section id="reviews" className="rb-sec rb-paper" aria-labelledby="rb-rev-title">
      <div className="rb-wrap">
        <SectionHeader num="07" label="Renter reviews" title="What riders say after the return."
          intro="Pulled from messages and Facebook reviews from the last year." />
        <h3 id="rb-rev-title" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Reviews</h3>
        <div className="rb-grid rb-reviews">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i} className={`rb-review rb-review--${t.span}`}>
              <Stars rating={t.rating} />
              <blockquote>{t.quote}</blockquote>
              <footer><b>{t.name}</b><span>{t.bike}, {t.length}</span></footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
