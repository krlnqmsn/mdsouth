"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { Button, Photo } from "../components/ui";
import { px, IMAGES, TRUST } from "../data";
import type { Motorcycle } from "../data";
import { prefersReducedMotion } from "../hooks";
export function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const parRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = (): void => {
      raf = 0;
      const media = mediaRef.current;
      const par = parRef.current;
      if (!media || !par) return;
      const y = Math.min(window.scrollY, media.offsetHeight + 200);
      par.style.setProperty("--rb-py", `${(y * 0.08).toFixed(1)}px`);
    };
    const onScroll = (): void => { if (!raf) raf = window.requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section id="home" className="rb-hero" aria-labelledby="rb-hero-title">
      <div className="rb-hero__top">
        <div className="rb-hero__media" ref={mediaRef}>
          <div className="rb-hero__par" ref={parRef}>
            <Photo src={IMAGES.hero} alt="A rental motorcycle parked on an open road beside the water, ready for pickup" sizes="(min-width:1024px) 56vw, 100vw" preload ratio="16/9" />
          </div>
          <div className="rb-hero__tag"><b>₱500</b><span>per day, helmet included</span></div>
        </div>
        <div className="rb-wrap rb-hero__copy">
          <p className="rb-hero__kicker"><i aria-hidden="true" />Motorcycle rental in Las Piñas City</p>
          <h1 id="rb-hero-title" className="rb-display">Rent a motor</h1>
          <p>Explore more with M&amp;D South Motorental! Affordable, reliable, and hassle-free motorcycle rentals for your everyday rides and adventures.</p>
          <div className="rb-actions">
            <Button href="#fleet" arrow>View Our Motorcycles</Button>
            <Button href="#rates" variant="secondary">Rates &amp; Requirements</Button>
          </div>
        </div>
      </div>
      <div className="rb-trust">
        <div className="rb-wrap">
          <ul className="rb-trust__row">
            {TRUST.map((t) => (
              <li key={t.title} className="rb-trust__item">
                <Icon name={t.icon} size={28} />
                <b>{t.title}</b>
                <span>{t.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
