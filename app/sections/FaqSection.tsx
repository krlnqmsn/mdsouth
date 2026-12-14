"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { Button, SectionHeader } from "../components/ui";
import { FAQS } from "../data";
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="rb-sec" aria-labelledby="rb-faq-title">
      <div className="rb-wrap">
        <div className="rb-grid rb-faq">
          <div className="rb-faq__side">
            <SectionHeader num="08" label="FAQ" title="Questions renters ask first." intro="Not here? Send an inquiry and we will reply the same day." />
            <h3 id="rb-faq-title" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Questions</h3>
            <Button href="#contact" variant="secondary">Send an Inquiry</Button>
          </div>
          <div className="rb-faq__list">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q} className="rb-acc">
                  <h3>
                    <button type="button" className="rb-acc__btn" aria-expanded={isOpen} aria-controls={`rb-faq-p-${i}`} id={`rb-faq-b-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                      {f.q}<Icon name="plus" size={22} />
                    </button>
                  </h3>
                  <div id={`rb-faq-p-${i}`} role="region" aria-labelledby={`rb-faq-b-${i}`} className={`rb-acc__panel ${isOpen ? "rb-acc__panel--open" : ""}`}>
                    <div><p>{f.a}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
