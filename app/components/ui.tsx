"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties, FormEvent, ReactNode, RefObject } from "react";
import Image from "next/image";
import { Icon } from "./Icon";
import type { Motorcycle, Stat } from "../data";
import { useInView, useCountUp } from "../hooks";
import { peso } from "../lib";
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  return (
    <div ref={ref} className={`rb-rv ${seen ? "rb-in" : ""} ${className}`.trim()} style={{ "--d": delay } as CSSProperties}>
      {children}
    </div>
  );
}

export interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "link";
  href?: string;
  onClick?: () => void;
  expanded?: boolean;
  controls?: string;
  arrow?: boolean;
}

export function Button({ children, variant = "primary", href, onClick, expanded, controls, arrow = false }: ButtonProps) {
  const cls = `rb-btn rb-btn--${variant}`;
  const inner = (<>{children}{arrow ? <Icon name="arrow" size={18} /> : null}</>);
  if (href) return <a className={cls} href={href}>{inner}</a>;
  return (
    <button type="button" className={cls} onClick={onClick} aria-expanded={expanded} aria-controls={controls}>
      {inner}
    </button>
  );
}

export function Photo({ src, alt, sizes, preload = false, ratio, className = "" }:
  { src: string; alt: string; sizes: string; preload?: boolean; ratio?: string; className?: string }) {
  const style = ratio ? ({ "--ar": ratio } as CSSProperties) : undefined;
  return (
    <div className={`rb-photo ${className}`.trim()} style={style}>
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} loading={preload ? undefined : "lazy"} />
    </div>
  );
}

export function SectionHeader({ num, label, title, intro, wide }: { num: string; label: string; title: string; intro?: string; wide?: boolean }) {
  return (
    <Reveal className={`rb-sh${wide ? " rb-sh--wide" : ""}`}>
      <p className="rb-eyebrow"><span className="rb-eyebrow__n">{num}</span>{label}</p>
      <h2 className="rb-h2">{title}</h2>
      {intro ? <p>{intro}</p> : null}
    </Reveal>
  );
}

export function Logo({ width }: { width: number }) {
  return (
    <span className="rb-logo" style={{ "--lw": `${width}px` } as CSSProperties}>
      <span className="rb-logo__mark">M&amp;D South</span>
      <span className="rb-logo__sub">Motorcycle Rental</span>
    </span>
  );
}

export function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref);
  const v = useCountUp(stat.value, seen);
  const text = stat.decimals ? v.toFixed(stat.decimals) : peso(Math.round(v)).replace("₱", "");
  return (
    <div className="rb-stat" ref={ref}>
      <b>{text}{stat.suffix}</b>
      <span>{stat.label}</span>
    </div>
  );
}
