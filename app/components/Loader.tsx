"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Logo } from "./ui";
import { prefersReducedMotion } from "../hooks";
export function Loader() {
  const [done, setDone] = useState<boolean>(false);
  useEffect(() => {
    let timer = 0;
    // Skip only inside the index page's preview iframes; every real page load gets the full hold.
    let inPreview = false;
    try { inPreview = window.self !== window.top && window.top?.location.pathname === "/"; } catch { inPreview = false; }
    if (inPreview || prefersReducedMotion()) { setDone(true); return; }
    const started = performance.now();
    const finish = () => {
      timer = window.setTimeout(() => setDone(true), Math.max(0, 1000 - (performance.now() - started)));
    };
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => { window.clearTimeout(timer); window.removeEventListener("load", finish); };
  }, []);
  return (
    <div className="rb-loader" data-done={done ? "1" : "0"} role="status" aria-label="Loading M&D South MotoRental" aria-hidden={done}>
      <Logo width={220} />
      <div className="rb-loader__bar"><i /></div>
      <p>Rent. Ride. Repeat.</p>
    </div>
  );
}
