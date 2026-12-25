import { useState } from "react";

import { submitEnquiry } from "@/lib/enquiry.functions";
import { services, site } from "@/site/content";

type Step = "service" | "details" | "done";

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const budgets = [
  "Not sure yet",
  "Under £2,000",
  "£2,000 to £5,000",
  "£5,000 to £10,000",
  "£10,000 and up",
];

const timelines = ["Flexible", "Within a month", "One to three months", "Three months or more"];

export function EnquiryForm() {
  const [step, setStep] = useState<Step>("service");
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [brand, setBrand] = useState("");
  const [brief, setBrief] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState("");

  const choose = (label: string) => {
    setService(label);
    setStep("details");
  };

  const reset = () => {
    setStep("service");
    setService("");
    setName("");
    setEmail("");
    setBrand("");
    setBrief("");
    setBudget("");
    setTimeline("");
    setErrors({});
    setFailure("");
  };

  const send = async () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = "Please add your name.";
    }
    if (!emailPattern.test(email.trim())) {
      next.email = "Please add an email address we can reply to.";
    }
    if (brief.trim().length < 10) {
      next.brief = "A sentence or two about the project helps.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) {
      return;
    }

    setBusy(true);
    setFailure("");
    try {
      const result = await submitEnquiry({
        data: {
          service,
          name,
          email,
          brand,
          brief,
          budget,
          timeline,
        },
      });
      if (result.ok) {
        setStep("done");
      } else {
        setFailure(
          `We could not send that from the browser. Please email ${site.email} and we will pick it up.`,
        );
      }
    } catch {
      setFailure(
        `We could not send that from the browser. Please email ${site.email} and we will pick it up.`,
      );
    } finally {
      setBusy(false);
    }
  };

  if (step === "service") {
    return (
      <div className="enquiry">
        <h3 className="enquiry__question">What can we help you with?</h3>
        <div className="choices">
          {services.map((item) => (
            <button
              className="choice"
              key={item.slug}
              onClick={() => choose(item.name)}
              type="button"
            >
              <span>{item.name}</span>
              <span aria-hidden="true">&#8599;</span>
            </button>
          ))}
        </div>
        <p className="mono" style={{ marginTop: "1.2rem", opacity: 0.55 }}>
          One choice, then six short fields. Nothing else.
        </p>
      </div>
    );
  }

  if (step === "done") {
    return (
      <div className="enquiry">
        <div className="success" role="status">
          <span className="success__mark" aria-hidden="true">
            <svg fill="none" height="16" viewBox="0 0 16 16" width="16">
              <path d="M2 8.5 6.2 12.5 14 4" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
          <h3 className="display-m">Enquiry received.</h3>
          <p className="lede">
            Thank you, {name.trim().split(" ")[0] || "there"}. We will reply about your{" "}
            {service.toLowerCase()} project from {site.email}.
          </p>
          <p>
            <button
              className="rule-link"
              onClick={reset}
              style={{ background: "none", border: 0, cursor: "pointer", color: "inherit" }}
              type="button"
            >
              Send another enquiry
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="enquiry">
      <h3 className="enquiry__question">Tell us about the project</h3>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void send();
        }}
      >
        <div className="field-row">
          <label className="field">
            <span className="field__label">Name</span>
            <input
              autoComplete="name"
              name="name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              value={name}
            />
            {errors.name ? <span className="field__error">{errors.name}</span> : null}
          </label>
          <label className="field">
            <span className="field__label">Email</span>
            <input
              autoComplete="email"
              inputMode="email"
              name="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@company.com"
              type="email"
              value={email}
            />
            {errors.email ? <span className="field__error">{errors.email}</span> : null}
          </label>
        </div>

        <label className="field">
          <span className="field__label">Business or brand (optional)</span>
          <input
            autoComplete="organization"
            name="brand"
            onChange={(event) => setBrand(event.target.value)}
            placeholder="Studio, shop, channel, anything"
            value={brand}
          />
        </label>

        <label className="field">
          <span className="field__label">What are you looking to make?</span>
          <textarea
            name="brief"
            onChange={(event) => setBrief(event.target.value)}
            placeholder="A new identity, a website, a channel refresh. A few lines is plenty."
            value={brief}
          />
          {errors.brief ? <span className="field__error">{errors.brief}</span> : null}
        </label>

        <div className="field-row">
          <label className="field">
            <span className="field__label">Budget (optional)</span>
            <select
              name="budget"
              onChange={(event) => setBudget(event.target.value)}
              value={budget}
            >
              <option value="">Choose a range</option>
              {budgets.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span className="field__label">Timeline (optional)</span>
            <select
              name="timeline"
              onChange={(event) => setTimeline(event.target.value)}
              value={timeline}
            >
              <option value="">Choose a timeline</option>
              {timelines.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

        {failure ? (
          <p className="field__error" role="alert" style={{ marginBottom: "1rem" }}>
            {failure}
          </p>
        ) : null}

        <button className="submit-bar" data-busy={busy} disabled={busy} type="submit">
          <span>{busy ? "Sending" : `Send enquiry about ${service}`}</span>
          <span aria-hidden="true">{busy ? "..." : "\u2192"}</span>
        </button>
      </form>

      <button className="enquiry__back" onClick={() => setStep("service")} type="button">
        Back to services
      </button>
    </div>
  );
}
