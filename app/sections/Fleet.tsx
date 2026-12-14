"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { Button, Photo, SectionHeader } from "../components/ui";
import { CATEGORY_LABEL, FILTERS, MOTORCYCLES } from "../data";
import type { Filter, Motorcycle } from "../data";
import { peso } from "../lib";
export function Fleet() {
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const list = MOTORCYCLES.filter((m) => filter === "all" || m.category === filter);
  return (
    <section id="fleet" className="rb-sec rb-paper" aria-labelledby="rb-fleet-title">
      <div className="rb-wrap">
        <SectionHeader num="01" label="Our Motorcycles" title="Pick the Motorcycle that fits your trip." wide
          intro="Choose from our selection of well-maintained motorcycles, perfect for city rides, daily errands, weekend getaways, and provincial adventures. Quality rides, affordable rates, and hassle-free bookings." />
        <h3 id="rb-fleet-title" className="rb-small rb-muted" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Fleet</h3>
        <div className="rb-filter">
          <label className="rb-filter__label" htmlFor="rb-fleet-filter">Filter by category</label>
          <select
            id="rb-fleet-filter"
            className="rb-filter__select"
            value={filter}
            onChange={(e) => { setFilter(e.target.value as Filter); setOpenId(null); }}
          >
            {FILTERS.map((f) => (
              <option key={f.id} value={f.id}>{f.label}</option>
            ))}
          </select>
          <div className="rb-chips" role="group" aria-label="Filter by category">
            {FILTERS.map((f) => (
              <button key={f.id} type="button" className="rb-chip" aria-pressed={filter === f.id} onClick={() => { setFilter(f.id); setOpenId(null); }}>
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="rb-strip" role="region" aria-label="Motorcycle list, scroll sideways" tabIndex={0}>
          {list.map((b) => {
            const open = openId === b.id;
            const soon = b.status === "coming-soon";
            return (
              <article key={b.id} className={`rb-card ${soon ? "rb-card--soon" : ""}`}>
                <div className="rb-card__media">
                  <Photo src={b.img} alt={b.alt} sizes="(min-width:1024px) 340px, 82vw" />
                  {soon ? (
                    <div className="rb-soon">
                      <b><i aria-hidden="true" />Coming soon</b>
                      <span>These motorcycles are not yet part of our active fleet and are currently unavailable for booking. Stay tuned for upcoming additions to our lineup!</span>
                    </div>
                  ) : b.rate ? (
                    <p className="rb-rate  ">{peso(b.rate)} <small>/ day</small></p>
                  ) : null}
                </div>
                <div className="rb-card__body">
                  <p className="rb-card__cat">{CATEGORY_LABEL[b.category]}</p>
                  <h3 className="rb-h3">{b.name}</h3>
                  {b.cc > 0 ? (
                    <dl className="rb-specs">
                      <div><dt>Engine</dt><dd>{b.cc} cc</dd></div>
                      <div><dt>Gearbox</dt><dd>{b.transmission}</dd></div>
                      <div><dt>Fuel</dt><dd>{b.fuel}</dd></div>
                    </dl>
                  ) : null}
                  <p className="rb-card__desc">{b.desc}</p>
                  {b.details.length > 0 ? (
                    <div className={`rb-more ${open ? "rb-more--open" : ""}`} id={`rb-more-${b.id}`}>
                      <div>
                        <ul>
                          {b.details.map((d) => (<li key={d}><Icon name="check" size={18} />{d}</li>))}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                  <div className="rb-card__actions">
                    {soon ? <span className="rb-soon-tag">Rate on arrival</span> : null}
                    {b.details.length > 0 ? (
                      <Button variant="secondary" expanded={open} controls={`rb-more-${b.id}`} onClick={() => setOpenId(open ? null : b.id)}>
                        {open ? "Hide Details" : "View Details"}
                      </Button>
                    ) : null}
                    {soon ? null : <Button href="#contact">Ask About This Unit</Button>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="rb-small rb-muted rb-note">Photos are for illustration. Model and color on pickup day may differ slightly.</p>
      </div>
    </section>
  );
}
