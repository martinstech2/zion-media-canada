import { ArrowUpRight, ChevronDown, FileText, Layers, Search, X } from "lucide-react";
import { useRef, useState } from "react";
import { findSamples, type Scope } from "../library";
import { libraryName } from "../services";
import { Kicker } from "./Brand";
import { SectionLink } from "./SectionLink";

function Demo() {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<Scope>("All");
  const [open, setOpen] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const results = findSamples(query, scope);
  function reset() {
    setQuery("");
    setScope("All");
    setOpen("");
    input.current?.focus();
  }
  return (
    <div className="demo">
      <div className="demo-heading">
        <h3>
          <Layers size={21} />
          Sample library
        </h3>
        <span>Interactive demo</span>
      </div>
      <search>
        <label className="sr-only" htmlFor="query">
          Search sample recordings and documents
        </label>
        <div className="search-box">
          <Search size={21} />
          <input
            id="query"
            ref={input}
            type="search"
            value={query}
            placeholder="Search a topic or keyword"
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen("");
            }}
            aria-describedby="demo-note"
            maxLength={120}
          />
          {query && (
            <button
              aria-label="Clear search"
              type="button"
              onClick={() => {
                setQuery("");
                setOpen("");
                input.current?.focus();
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
        <div className="filters">
          {(["All", "Recording", "Document"] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={scope === f}
              onClick={() => {
                setScope(f);
                setOpen("");
              }}
            >
              {f === "All" ? f : `${f}s`}
            </button>
          ))}
          <span role="status">
            {results.length} {results.length === 1 ? "result" : "results"}
          </span>
        </div>
      </search>
      <div className="results">
        {results.map((r) => (
          <article key={r.title}>
            <h4>
              <button
                className="result"
                type="button"
                onClick={() => setOpen(open === r.title ? "" : r.title)}
                aria-expanded={open === r.title}
                aria-controls={`source-${r.position.replace(" ", "-")}`}
              >
                <span className="thumb">
                  {r.thumbnail ? (
                    <img
                      src={`/media/${r.thumbnail}-220.webp`}
                      loading="lazy"
                      width="88"
                      height="60"
                      alt=""
                    />
                  ) : (
                    <FileText size={27} />
                  )}
                </span>
                <span className="result-copy">
                  <strong>{r.title}</strong>
                  <span>{r.summary}</span>
                </span>
                <span className="stamp">
                  <span className="sr-only">{r.type} </span>
                  {r.position}
                </span>
                <ChevronDown size={17} />
              </button>
            </h4>
            <div
              className="excerpt"
              id={`source-${r.position.replace(" ", "-")}`}
              hidden={open !== r.title}
            >
              <strong>
                {r.thumbnail ? "Sample transcript" : "Document excerpt"} · {r.position}
              </strong>
              <p>{r.excerpt}</p>
            </div>
          </article>
        ))}
        {!results.length && (
          <div className="no-results">
            <strong>No matching samples</strong>
            <p>Try “onboarding”, “audio” or “safety”.</p>
            <button type="button" className="text-link" onClick={reset}>
              Show all samples
            </button>
          </div>
        )}
      </div>
      <p className="note" id="demo-note">
        This demo searches three sample entries on your device. It uses no live AI service.
      </p>
    </div>
  );
}
export function Library({ plan }: { plan: (service: string) => void }) {
  return (
    <section className="library section dark" id="library" aria-labelledby="library-title">
      <div className="wrap split">
        <div className="copy" data-reveal="">
          <Kicker>Proposed pilot</Kicker>
          <h2 id="library-title">
            AI Event &amp; <br />
            Training Library.
          </h2>
          <p>
            Find the minute a presenter explained a process or the page that lists the steps. The
            proposed library would bring approved recordings, transcripts, manuals and FAQs into one
            search.
          </p>
          <ul className="ticks">
            <li>Jump from a topic to a video timestamp or document page.</li>
            <li>Give members and editors different levels of access.</li>
            <li>Let editors review AI summaries and captions before publication.</li>
          </ul>
          <SectionLink to="contact" prepare={() => plan(libraryName)} className="button primary">
            Plan a library pilot <ArrowUpRight />
          </SectionLink>
        </div>
        <div data-reveal="">
          <Demo />
        </div>
      </div>
    </section>
  );
}
