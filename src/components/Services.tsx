import { ArrowUpRight, Plus } from "lucide-react";
import { services } from "../services";
import { Kicker } from "./Brand";
import { SectionLink } from "./SectionLink";

type Props = { active: number; pick: (index: number) => void; plan: (service: string) => void };
export function Services({ active, pick, plan }: Props) {
  return (
    <section id="services" aria-labelledby="services-title" className="services section">
      <div className="wrap">
        <div className="section-top" data-reveal="">
          <div>
            <Kicker>Our services</Kicker>
            <h2 id="services-title">What we do.</h2>
          </div>
          <p>
            Start with one workflow, a cloud migration or a live event. Explore what a project in Calgary
            could include.
          </p>
        </div>
        <div className="service-layout" data-reveal="">
          <div className="service-list">
            {services.map(({ title, id, intro, details, focus, image, alt }, i) => {
              const open = active === i;
              return (
                <article className={`service-row${open ? " selected" : ""}`} key={id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`${id}-panel`}
                      onClick={() => pick(open ? -1 : i)}
                    >
                      <span className="num">0{i + 1}</span>
                      {title}
                      <span className="plus">
                        <Plus size={21} />
                      </span>
                    </button>
                  </h3>
                  <div
                    className={`service-photo${i === Math.max(0, active) ? " featured" : ""}`}
                    aria-hidden={i !== Math.max(0, active)}
                  >
                    <ServicePhoto image={image} alt={alt} />
                  </div>
                  <div className="expansion" id={`${id}-panel`} inert={!open}>
                    <div>
                      <div className="service-body">
                        <p>{intro}</p>
                        <ul>
                          {details.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                        <SectionLink to="contact" className="text-link" prepare={() => plan(title)}>
                          Plan a{focus === "AI" || focus === "IT" ? "n" : ""} {focus} project{" "}
                          <ArrowUpRight />
                        </SectionLink>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
function ServicePhoto({ image, alt }: { image: string; alt: string }) {
  return (
    <img
      loading="lazy"
      width="1320"
      height="900"
      src={`/media/${image}-660.webp`}
      srcSet={`/media/${image}-660.webp 660w, /media/${image}-1320.webp 1320w`}
      sizes="(max-width: 880px) 91vw, 42vw"
      alt={alt}
    />
  );
}
