"use client";

/* Page shell: fonts, global styles, loader, navbar, and section composition.
   Each section lives in its own file under app/sections/. */

import { useEffect, useRef } from "react";
import { displayFont, bodyFont } from "./fonts";
import { CSS } from "./landing/styles";
import { Loader } from "./components/Loader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./sections/Hero";
import { Fleet } from "./sections/Fleet";
import { Rates } from "./sections/Rates";
import { Requirements } from "./sections/Requirements";
import { WhyUs } from "./sections/WhyUs";
import { HowItWorks } from "./sections/HowItWorks";
import { About } from "./sections/About";
import { Testimonials } from "./sections/Testimonials";
import { FaqSection } from "./sections/FaqSection";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function Page() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Enables the reveal-hidden state only after JS has loaded, so content never stays invisible.
    const el = rootRef.current;
    if (!el) return;
    el.classList.add("rb-js");
    return () => el.classList.remove("rb-js");
  }, []);

  return (
    <div ref={rootRef} className={`rb-root ${displayFont.variable} ${bodyFont.variable}`}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <a className="rb-skip" href="#fleet">Skip to motorcycles</a>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Fleet />
        <Rates />
        <Requirements />
        <WhyUs />
        <HowItWorks />
        <About />
        <Testimonials />
        <FaqSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
