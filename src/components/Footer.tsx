import { ArrowUp, ArrowUpRight } from "lucide-react";
import { indiaUrl, services } from "../services";
import { Brand } from "./Brand";
import { SectionLink } from "./SectionLink";
export function Footer({ pick }: { pick: (index: number) => void }) {
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <Brand />
            <p>AI, IT services and live production for organizations in and around Calgary, Alberta.</p>
          </div>
          <nav aria-label="Footer services">
            <h2>Services</h2>
            {services.map(({ label, id }, i) => (
              <SectionLink key={id} to="services" prepare={() => pick(i)}>
                {label}
              </SectionLink>
            ))}
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <a href="#library">AI Library</a>
            <a href="#about">About Zion Media</a>
            <a href="#process">Our Process</a>
            <a href="#applications">Applications</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="circle" href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
        <div className="foot-bottom">
          <p>© {new Date().getUTCFullYear()} Zion Media Canada</p>
          <a href={indiaUrl} target="_blank" rel="noreferrer">
            Zion Media India <ArrowUpRight size={16} />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
