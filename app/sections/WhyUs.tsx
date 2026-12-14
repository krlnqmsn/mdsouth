"use client";
import { Icon } from "../components/Icon";
import { Reveal, Photo } from "../components/ui";
import { IMAGES, WHY } from "../data";
import type { Motorcycle } from "../data";
export function WhyUs() {
  return (
    <section id="why" className="rb-sec" aria-labelledby="rb-why-title">
      <div className="rb-wrap">
        <div className="rb-grid rb-why">
          <Reveal className="rb-why__hero">
            <Photo src={IMAGES.why} alt="A rental motorcycle with its helmet, parked and ready to ride" sizes="(min-width:1024px) 40vw, 100vw" />
            <p className="rb-eyebrow" style={{ color: "#fff" }}><span className="rb-eyebrow__n" style={{ background: "#0C0707" }}>04</span>Why choose us</p>
            <h2 id="rb-why-title" className="rb-display">A fair rate and a Motorcycle that starts.</h2>
            <p>We keep the fleet small enough to look after properly.</p>
          </Reveal>
          <div className="rb-why__list">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i}>
                <div className="rb-why__item">
                  <Icon name={w.icon} size={28} />
                  <h3 className="rb-h3">{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
