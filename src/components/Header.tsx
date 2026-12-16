import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { services } from "../services";
import { Brand } from "./Brand";
import { SectionLink } from "./SectionLink";

const links = [
  ["library", "AI Library"],
  ["about", "About"],
  ["process", "Our Process"],
  ["contact", "Contact"],
];
export function Header({ pick }: { pick: (index: number) => void }) {
  const [mobile, setMobile] = useState(false);
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => {
    setMobile(false);
    setMenu(false);
  }, []);
  useEffect(() => {
    function outside(e: Event) {
      const target = e.target as Element;
      if (!header.current?.contains(target) || target.closest('a[href="#home"]')) close();
      else if (!target.closest(".drop")) setMenu(false);
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (menu) {
        setMenu(false);
        trigger.current?.focus();
      } else if (mobile) {
        close();
        toggle.current?.focus();
      }
    }
    const mq = window.matchMedia("(min-width: 961px)");
    mq.addEventListener("change", close);
    document.addEventListener("keydown", handleEscape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      mq.removeEventListener("change", close);
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [mobile, menu, close]);
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
    function position() {
      setScrolled(window.scrollY > 16);
      const visible = sections.filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.36);
      setCurrent(visible.at(-1)?.id ?? "");
    }
    position();
    window.addEventListener("scroll", position, { passive: true });
    return () => window.removeEventListener("scroll", position);
  }, []);
  return (
    <header
      className={`header${scrolled || mobile || menu ? " solid" : ""}${mobile ? " mobile-open" : ""}`}
      ref={header}
    >
      <div className="wrap header-inner">
        <Brand />
        <button
          type="button"
          className="hamburger"
          aria-expanded={mobile}
          ref={toggle}
          aria-controls="nav"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          onClick={() => {
            setMobile(!mobile);
            setMenu(false);
          }}
        >
          <span />
          <span />
        </button>
        <nav id="nav" aria-label="Main">
          <div className="drop">
            <button
              type="button"
              className={`nav-link${current === "services" ? " active" : ""}`}
              ref={trigger}
              aria-controls="service-links"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              Services <ChevronDown size={15} />
            </button>
            <div id="service-links" className="drop-content" hidden={!menu}>
              {services.map(({ id, title, icon: Icon }, i) => (
                <SectionLink
                  to="services"
                  key={id}
                  prepare={() => {
                    pick(i);
                    close();
                  }}
                >
                  <Icon size={21} />
                  {title}
                </SectionLink>
              ))}
            </div>
          </div>
          {links.map(([id, name]) => (
            <a
              className="nav-link"
              key={id}
              href={`#${id}`}
              aria-current={current === id ? "location" : undefined}
              onClick={close}
            >
              {name}
            </a>
          ))}
        </nav>
        <SectionLink className="button primary header-cta" to="contact" prepare={close}>
          Let's Talk <ArrowUpRight />
        </SectionLink>
      </div>
      {mobile && (
        <button
          type="button"
          aria-label="Dismiss menu"
          tabIndex={-1}
          className="scrim"
          onClick={close}
        />
      )}
    </header>
  );
}
