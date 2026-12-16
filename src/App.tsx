import { useEffect, useState } from "react";
import { initialBrief } from "./brief";
import { About, Industries, Process } from "./components/Company";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { CapabilityStrip, Hero } from "./components/Hero";
import { Library } from "./components/Library";
import { Services } from "./components/Services";

export function App() {
  const [active, pick] = useState(0);
  const [brief, update] = useState(initialBrief);
  function plan(service: string) {
    update((current) => ({ ...current, service }));
  }
  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -32px" },
    );
    for (const el of document.querySelectorAll("[data-reveal]")) {
      if (el.getBoundingClientRect().top < window.innerHeight - 10) continue;
      el.classList.add("waiting");
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header pick={pick} />
      <main id="main">
        <Hero />
        <CapabilityStrip pick={pick} />
        <Services active={active} pick={pick} plan={plan} />
        <Library plan={plan} />
        <About />
        <Process />
        <Industries />
        <Contact brief={brief} update={update} />
      </main>
      <Footer pick={pick} />
    </>
  );
}
