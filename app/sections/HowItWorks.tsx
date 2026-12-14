"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties, FormEvent, ReactNode, RefObject } from "react";
import { Icon } from "../components/Icon";
import { SectionHeader } from "../components/ui";
import { STEPS } from "../data";
import type { Step } from "../data";
import { useScrollProgress } from "../hooks";
export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useScrollProgress(ref);
  return (
    <section id="how" className="rb-sec rb-paper" aria-labelledby="rb-how-title">
      <div className="rb-wrap">
        <SectionHeader num="05" label="How to Rent" title="From inquiry to keys in four steps."
          intro="No online payment and no account. You talk to the shop, we confirm, you ride." />
        <h3 id="rb-how-title" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Steps</h3>
        <div className="rb-steps" ref={ref} style={{ "--p": p } as CSSProperties}>
          <div className="rb-track" aria-hidden="true"><i /></div>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.title} className={`rb-step ${p > (i / STEPS.length) * 0.9 + 0.02 ? "rb-step--on" : ""}`}>
                <span className="rb-step__node"><Icon name={s.icon} size={24} /></span>
                <span className="rb-step__n">Step {i + 1}</span>
                <h3 className="rb-h3">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
