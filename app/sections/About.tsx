"use client";
import { Reveal, Photo, Counter } from "../components/ui";
import { IMAGES, STATS } from "../data";
export function About() {
  return (
    <section id="about" className="rb-sec rb-dark" aria-labelledby="rb-about-title">
      <div className="rb-wrap">
        <div className="rb-grid rb-about">
          <Reveal className="rb-about__img">
            <Photo src={IMAGES.about} className="rb-photo--plain" ratio="3/4"
              alt="M&D South Motor Rental poster: a mint Fazzio, a black maxi-scooter and a white PCX 160"
              sizes="(min-width:1024px) 40vw, 100vw" />
          </Reveal>
          <Reveal className="rb-about__txt" delay={1}>
            <div className="rb-sh" style={{ marginBottom: 0 }}>
              <p className="rb-eyebrow"><span className="rb-eyebrow__n">06</span>About Us</p>
              <h2 id="rb-about-title" className="rb-h2">Your next adventure starts with us.</h2>
            </div>
            <p style={{ marginTop: "var(--rb-s4)" }}>Welcome to M&amp;D South Motorental, your trusted partner for convenient and affordable motorcycle rental across Southern Metro Manila and beyond!</p>
            <p>A simple goal to make every ride more accessible, convenient, and memorable that gives you the freedom to move at your own pace.</p>
            <p>As a growing motorcycle rental business, we believe that every customer deserves a smooth and hassle-free rental experience. We are committed to providing well-maintained motorcycles, transparent rental rates, and friendly customer service to make every journey worthwhile.</p>
            <p>At M&amp;D South Motorental, you&rsquo;re not just renting a motorcycle &mdash; you&rsquo;re becoming part of a journey built on trust, passion, and a love for the open road.</p>
            <div className="rb-mission">
              <b>M&amp;D South Motorental</b>
              <p>Ride your way, explore more!</p>
            </div>
          </Reveal>
        </div>
        <div className="rb-stats">
          {STATS.map((s) => (<Counter key={s.id} stat={s} />))}
        </div>
      </div>
    </section>
  );
}
