"use client";
import { Icon } from "../components/Icon";
import { Logo } from "../components/ui";
import { NAV, CONTACT } from "../data";
import type { Motorcycle } from "../data";
export function Footer() {
  return (
    <footer className="rb-footer">
      <div className="rb-wrap">
        <div className="rb-footer__grid">
          <div>
            <Logo width={200} />
            <p>Motorcycle rentals in Las Piñas City. Scooters, underbones and big Motorcycles by the day, week or month.</p>
            <div className="rb-socials">
              <a href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Icon name="facebook" /></a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><Icon name="whatsapp" /></a>
            </div>
          </div>
          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>{NAV.map((n) => (<li key={n.href}><a href={n.href}>{n.label}</a></li>))}</ul>
          </nav>
          <div>
            <h3>Visit or call</h3>
            <ul>
              <li><a href="#contact">{CONTACT.addressShort}</a></li>
              <li><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href="#contact">Mon–Fri 7:00AM to 10:00PM · Sat–Sun 5:00AM to 12:00AM</a></li>
            </ul>
          </div>
        </div>
        <p className="rb-copy">© 2026 M&amp;D South Motorrental. All rights reserved.</p>
      </div>
    </footer>
  );
}
