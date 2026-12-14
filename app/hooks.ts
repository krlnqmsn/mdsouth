import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties, FormEvent, ReactNode, RefObject } from "react";
export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useInView<T extends HTMLElement>(ref: RefObject<T | null>): boolean {
  const [seen, setSeen] = useState<boolean>(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("rb-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return seen;
}

export function useScrolled(limit: number): boolean {
  const [scrolled, setScrolled] = useState<boolean>(false);
  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > limit);
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [limit]);
  return scrolled;
}

export function useScrollProgress<T extends HTMLElement>(ref: RefObject<T | null>): number {
  const [p, setP] = useState<number>(0);
  useEffect(() => {
    let raf = 0;
    const update = (): void => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const value = (window.innerHeight * 0.8 - r.top) / r.height;
      setP(Math.min(1, Math.max(0, value)));
    };
    const onScroll = (): void => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    raf = window.requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref]);
  return p;
}

export function useCountUp(target: number, active: boolean, ms = 1400): number {
  const [value, setValue] = useState<number>(0);
  useEffect(() => {
    if (!active) return;
    const duration = prefersReducedMotion() ? 1 : ms;
    let raf = 0;
    let start = 0;
    const tick = (now: number): void => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / duration);
      setValue(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [active, target, ms]);
  return value;
}
