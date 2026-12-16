import { CheckCircle2, Download } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";
import { type Brief, type Errors, formatBrief, validate } from "../brief";
import { libraryName, options, services } from "../services";
import { Kicker } from "./Brand";
import { Location } from "./Company";

function saveBrief(brief: Brief) {
  const blob = new Blob([formatBrief(brief)], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "zion-media-project-brief.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

const labels = {
  organization: "Organization name",
  contactName: "Contact name",
  email: "Business email",
  phone: "Phone number",
  service: "Service of interest",
  method: "Preferred contact method",
  details: "Project details",
};
type Props = { brief: Brief; update: (values: Brief) => void };
export function Contact({ brief, update }: Props) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [submitted, setSubmitted] = useState(false);
  const [lastDraft, setLastDraft] = useState<Brief | null>(null);
  const [failed, setFailed] = useState(false);
  const errors: Errors = submitted ? validate(brief) : {};
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFailed(false);
    setSubmitted(true);
    const issues = validate(brief);
    const first = Object.keys(issues)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    try {
      saveBrief(brief);
      setLastDraft(brief);
    } catch {
      setFailed(true);
      setLastDraft(null);
    }
  }
  function field(
    key: keyof Brief,
    control: "text" | "tel" | "email" | "select" | "textarea",
    autocomplete?: string,
  ) {
    const optional = key === "method" || (key === "phone" && brief.method !== "Phone");
    const attrs = {
      disabled: !ready,
      id: key,
      name: key,
      required: !optional,
      autoComplete: autocomplete,
      value: brief[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFailed(false);
        update({ ...brief, [key]: e.currentTarget.value });
      },
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? `${key}-error` : undefined,
    };
    return (
      <div className={`field ${key}`}>
        <label htmlFor={key}>
          {labels[key]}
          {optional && <span> (optional)</span>}
        </label>
        {control === "select" ? (
          <select {...attrs}>
            <option value="">{key === "service" ? "Select a service" : "No preference"}</option>
            {(key === "service" ? options : ["Email", "Phone"]).map((option) => (
              <option key={option} value={option}>
                {option === libraryName
                  ? "AI Training Library"
                  : (services.find((service) => service.title === option)?.label ?? option)}
              </option>
            ))}
          </select>
        ) : control === "textarea" ? (
          <textarea
            {...attrs}
            rows={4}
            maxLength={3000}
            placeholder="What are you planning? Include your goals and key dates."
          />
        ) : (
          <input
            {...attrs}
            type={control}
            maxLength={control === "tel" ? 32 : control === "email" ? 254 : 120}
          />
        )}
        {errors[key] && (
          <p className="error" id={`${key}-error`}>
            {errors[key]}
          </p>
        )}
      </div>
    );
  }
  return (
    <section className="contact section dark" id="contact" aria-labelledby="contact-title">
      <div className="wrap split">
        <div className="copy" data-reveal="">
          <Kicker>Project enquiry</Kicker>
          <h2 id="contact-title">
            Let’s plan your <span>project.</span>
          </h2>
          <p>
            Outline the workflow you want to improve, the systems you want to connect or the event you’re
            planning. Save a brief to share with your team.
          </p>
          <Location />
        </div>
        <form
          method="post"
          onSubmit={submit}
          noValidate={true}
          aria-label="Prepare a project brief"
          data-reveal=""
        >
          <noscript>Enable JavaScript to prepare and download your brief.</noscript>
          {field("organization", "text", "organization")}
          {field("contactName", "text", "name")}
          {field("email", "email", "email")}
          {field("phone", "tel", "tel")}
          {field("service", "select")}
          {field("method", "select")}
          {field("details", "textarea")}
          <div className="form-actions">
            <p id="local">
              Save your brief to this device. Online enquiries aren’t available yet, so nothing will be
              sent.
            </p>
            <button className="button primary" aria-describedby="local" type="submit" disabled={!ready}>
              Download project brief <Download />
            </button>
            <div role="status" className="status">
              {lastDraft === brief && (
                <p>
                  <CheckCircle2 size={18} />
                  Your brief is ready. Check your downloads for zion-media-project-brief.txt.
                </p>
              )}
              {failed && (
                <p className="error">
                  Your device couldn’t start the download. Enable downloads or copy your details before
                  leaving.
                </p>
              )}
              {Object.keys(errors).length > 0 && (
                <p className="error">Check the highlighted fields to finish your brief.</p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
