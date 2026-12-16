import { ArrowUpRight, MapPin } from "lucide-react";
import { indiaUrl } from "../services";
import { Kicker } from "./Brand";

export function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="wrap split">
        <div className="about-photo" data-reveal="">
          <img
            src="/media/switching-700.webp"
            alt="Multi-camera video feeds on a live production switcher"
            width="1500"
            height="1000"
            sizes="(max-width: 880px) 90vw, 46vw"
            srcSet="/media/switching-700.webp 700w, /media/switching-1500.webp 1500w"
            loading="lazy"
          />
        </div>
        <div className="copy" data-reveal="">
          <Kicker>About Zion Media</Kicker>
          <h2 id="about-title">Broadcast experience from India.</h2>
          <p>
            Zion Media Canada brings a Calgary focus to the technology and production services proposed
            here. The broadcast approach draws on the experience of Zion Media IT Services Private
            Limited, incorporated in New Delhi, India, in 2016.
          </p>
          <p>
            The India team covers conferences, sports and public events with mobile outside broadcast
            units, live switching and multi-camera HD and 4K production. Its work also spans web hosting,
            streaming infrastructure and online video delivery.
          </p>
          <a href={indiaUrl} target="_blank" rel="noreferrer" className="text-link">
            Visit Zion Media India <ArrowUpRight />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}

const steps = [
  [
    "Discover",
    "Walk us through a typical workday or your event schedule. We’ll identify the people, tools and constraints involved.",
  ],
  [
    "Design",
    "Review a proposed workflow or production plan with the scope, timing and responsibilities clearly set out.",
  ],
  [
    "Implement",
    "Test a working version or rehearse the live show together. We’ll resolve issues before rollout or broadcast.",
  ],
  [
    "Support",
    "Give staff a practical handover, agree on support and use their feedback to plan improvements.",
  ],
];
export function Process() {
  return (
    <section className="process section" id="process" aria-labelledby="process-title">
      <div className="wrap" data-reveal="">
        <Kicker>Our process</Kicker>
        <h2 id="process-title">How we work.</h2>
        <ol className="timeline">
          {steps.map(([name, details], index) => (
            <li key={name}>
              <span className="num">0{index + 1}</span>
              <h3>{name}</h3>
              <p>{details}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const applications = [
  [
    "Associations & member organizations",
    "Stream an AGM, then give members private access to a captioned replay and related documents.",
  ],
  [
    "Training & education",
    "Turn workshops into searchable lessons, with reviewed transcripts and links to the right chapter.",
  ],
  [
    "Corporate teams",
    "Connect an employee onboarding form to account requests, training material and approvals.",
  ],
  [
    "Conferences & events",
    "Coordinate remote speakers and multiple cameras, then deliver session recordings and highlights.",
  ],
  [
    "Professional services",
    "Collect intake documents through a client portal and route them to the appropriate CRM record.",
  ],
];
export function Industries() {
  return (
    <section className="industries section" id="applications" aria-labelledby="applications-title">
      <div className="wrap split">
        <div className="industry-title" data-reveal="">
          <Kicker>Applications</Kicker>
          <h2 id="applications-title">Where it fits.</h2>
          <p>See how a project could work for your organization.</p>
          <div className="conference">
            <img
              src="/media/conference-800.webp"
              srcSet="/media/conference-800.webp 800w, /media/conference-1680.webp 1680w"
              width="1680"
              height="1120"
              alt="Speaker facing an audience in a conference hall"
              loading="lazy"
              sizes="(max-width: 880px) 90vw, 43vw"
            />
          </div>
        </div>
        <div data-reveal="">
          {applications.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Location() {
  return (
    <p className="location">
      <MapPin size={19} />
      Calgary and surrounding communities, Alberta
    </p>
  );
}
