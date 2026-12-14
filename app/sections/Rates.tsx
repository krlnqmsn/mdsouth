"use client";
import Image from "next/image";
import { Icon } from "../components/Icon";
import { Reveal, SectionHeader } from "../components/ui";
import { IMAGES, QUICK_RATES, RATES, INCLUSIONS, ADDONS, POLICIES } from "../data";
import type { Motorcycle } from "../data";
import { peso } from "../lib";
export function Rates() {
  return (
    <section id="rates" className="rb-sec" aria-labelledby="rb-rates-title">
      <div className="rb-wrap">
        <SectionHeader num="02" label="Rates" title="What you pay, line by line."
          intro="Rates are in Philippine pesos. The illustration card was applicable for locals and tourists." />
        <div className="rb-grid rb-rates">
          <Reveal className="rb-receipt">
            <div className="rb-receipt__head">
              <div>
                <b id="rb-rates-title">M&amp;D South MotoRental</b>
                <span className="rb-small rb-muted">Las Piñas City</span>
              </div>
              <Icon name="license" size={32} />
            </div>
            <h3 className="rb-h3">Rates</h3>
            <table className="rb-quickrates">
              <thead>
                <tr><th scope="col">Motorcycle</th><th scope="col">12 hours</th><th scope="col">24 hours</th></tr>
              </thead>
              <tbody>
                {QUICK_RATES.map((q) => (
                  <tr key={q.label}><th scope="row">{q.label}</th><td>{peso(q.h12)}</td><td>{peso(q.h24)}</td></tr>
                ))}
              </tbody>
            </table>
            {RATES.map((r) => (
              <div key={r.label} className="rb-receipt__row">
                <h3 className="rb-h3">{r.label} <span>Daily {peso(r.daily)} per day</span></h3>
                <p className="rb-receipt__dep">{r.discount}</p>
                <p className="rb-receipt__dep"><b>Security deposit</b></p>
                <dl className="rb-prices">
                  {r.deposits.map((d) => (
                    <div key={d.period}><dt>{d.period}</dt><dd>{peso(d.amount)}<small>{d.note}</small></dd></div>
                  ))}
                </dl>
              </div>
            ))}
            <div className="rb-receipt__foot">
              <p className="rb-small rb-muted">Fuel is not included. Weekly rates cover 7 days for the price of 6. Monthly rates cover 30 days.</p>
              <div className="rb-barcode" aria-hidden="true" />
            </div>
          </Reveal>
          <div className="rb-rates__side">
            <Reveal className="rb-incl" delay={1}>
              <h3 className="rb-h3 rb-incl__head">Inclusions</h3>
              <p className="rb-incl__sub">All inclusions must be returned in good condition after the rental period. Missing, lost, or damaged items will be subject to corresponding replacement or designated charges.</p>
              <ul>{INCLUSIONS.map((i) => (<li key={i}><Icon name="check" size={20} />{i}</li>))}</ul>
              <Image className="rb-incl__img" src={IMAGES.inclusion} width={1584} height={672}
                alt="What comes with every rental: helmets, motorcycle key, OR/CR copy, phone holder, disposable raincoats and a phone plastic cover"
                sizes="(min-width:1024px) 380px, 100vw" loading="lazy" />
            </Reveal>
            <Reveal className="rb-addons" delay={2}>
              <h3 className="rb-h3">Optional add-ons</h3>
              <ul>{ADDONS.map((a) => (<li key={a.name}><span>{a.name}</span><b>{a.price}</b></li>))}</ul>
              <p className="rb-small rb-muted">One-time payment only.</p>
            </Reveal>
          </div>
          <Reveal className="rb-policy" delay={1}>
            <dl>{POLICIES.map((p) => (<div key={p.title}><dt>{p.title}</dt><dd>{p.text}</dd></div>))}</dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
