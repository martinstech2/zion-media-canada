import { ArrowDown, ArrowLeft, ArrowRight, CirclePlay } from "lucide-react";
import { useState } from "react";
import { services } from "../services";
import { SectionLink } from "./SectionLink";

const frames = [
  {
    file: "production",
    title: "Live production",
    alt: "Camera operator silhouetted in beams of stage light",
    widths: [840, 1440, 2040],
  },
  {
    file: "infrastructure",
    title: "Cloud infrastructure",
    alt: "Network hardware with green status lights in a server rack",
    widths: [840, 1700],
  },
  {
    file: "computing",
    title: "Applied AI",
    alt: "Close-up of interconnected chips on a computer board",
    widths: [840, 1700],
  },
];

function HeroReel() {
  const [frame, setFrame] = useState(0);
  const [visited, setVisited] = useState([0]);
  function change(step: number) {
    const target = (frame + step + frames.length) % frames.length;
    if (!visited.includes(target)) setVisited([...visited, target]);
    setFrame(target);
  }
  return (
    <>
      <div className="imagery">
        {frames.map(
          ({ file, widths, alt }, i) =>
            visited.includes(i) && (
              <img
                key={file}
                alt={alt}
                aria-hidden={i !== frame}
                className={file + (i === frame ? " displayed" : "")}
                width={widths.at(-1)}
                height={i === 0 ? 1360 : 1000}
                fetchPriority={i === 0 ? "high" : "auto"}
                src={`/media/${file}-840.webp`}
                srcSet={widths.map((width) => `/media/${file}-${width}.webp ${width}w`).join(", ")}
                sizes="(max-width: 760px) 112vw, 82vw"
              />
            ),
        )}
      </div>
      <div className="shade" />
      <div className="viewfinder" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="wrap reel">
        <a href="#services" className="scroll-link">
          <span>
            <ArrowDown size={15} />
          </span>
          Scroll to explore
        </a>
        <fieldset className="frame-controls" aria-label="Featured capabilities">
          <span className="frame-title" aria-live="polite" aria-atomic="true">
            <span className="on-air" aria-hidden="true" />
            {frames[frame].title}
          </span>
          <span className="meter" aria-hidden="true">
            0{frame + 1}
            <span className={`rail at-${frame}`} />
            03
          </span>
          <button
            className="circle"
            type="button"
            aria-label="Previous image"
            onClick={() => change(-1)}
          >
            <ArrowLeft />
          </button>
          <button className="circle" type="button" aria-label="Next image" onClick={() => change(1)}>
            <ArrowRight />
          </button>
        </fieldset>
      </div>
    </>
  );
}

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="title">
      <HeroReel />
      <div className="wrap hero-main">
        <p className="place">
          <svg
            width="35"
            height="20"
            viewBox="0 0 35 20"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M1 9v2m4-6v10m4-7v4m4-10v16m4-12v8m4-10v12m4-8v4m4-5v6m4-4v2" />
          </svg>
          Calgary, Alberta · Canada
        </p>
        <h1 id="title">
          <span>Technology that</span> <span>moves business</span> <span>forward.</span>
        </h1>
        <p className="lead">
          Applied AI, managed IT and live media production for organizations that want to work smarter
          and reach more people.
        </p>
        <div className="actions">
          <a className="button primary" href="#services">
            Explore Services <ArrowDown />
          </a>
          <a className="button secondary" href="#library">
            <CirclePlay />
            Try AI Library
          </a>
        </div>
      </div>
    </section>
  );
}

export function CapabilityStrip({ pick }: { pick: (index: number) => void }) {
  return (
    <nav className="strip" aria-label="Explore capabilities">
      <div className="wrap">
        {services.map(({ id, label, icon: Icon }, i) => (
          <SectionLink key={id} to="services" prepare={() => pick(i)}>
            <Icon aria-hidden="true" strokeWidth={1.55} />
            {label}
          </SectionLink>
        ))}
      </div>
    </nav>
  );
}
