"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { Button, Logo } from "./ui";
import { NAV } from "../data";
import { useScrolled } from "../hooks";
export function Navbar() {
  const scrolled = useScrolled(24);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent): void => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`rb-nav ${scrolled ? "rb-nav--small" : ""}`}>
      <div className="rb-wrap rb-nav__in">
        <a href="#home" aria-label="M&D South MotoRental, home"><Logo width={200} /></a>
        <nav aria-label="Main">
          <ul className="rb-nav__links">
            {NAV.map((n) => (<li key={n.href}><a href={n.href}>{n.label}</a></li>))}
          </ul>
        </nav>
        <div className="rb-nav__cta"><Button href="#contact">Contact Us</Button></div>
        <button type="button" className="rb-burger" aria-label="Open menu" aria-expanded={open} aria-controls="rb-drawer" onClick={() => setOpen(true)}>
          <Icon name="menu" />
        </button>
      </div>
      <div className={`rb-scrim ${open ? "rb-scrim--open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div id="rb-drawer" className={`rb-drawer ${open ? "rb-drawer--open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="rb-drawer__top">
          <button type="button" className="rb-burger" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <Icon name="close" />
          </button>
        </div>
        {NAV.map((n) => (
          <a key={n.href} className="rb-drawer__link" href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>{n.label}</a>
        ))}
        <a className="rb-btn rb-btn--primary" href="#contact" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Contact Us</a>
      </div>
    </header>
  );
}
