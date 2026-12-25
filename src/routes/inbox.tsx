import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { listEnquiries } from "@/lib/enquiry.functions";

export const Route = createFileRoute("/inbox")({
  head: () => ({
    meta: [
      { title: "Enquiries inbox | AM Media and Web" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: InboxPage,
});

type Row = {
  service: string;
  name: string;
  email: string;
  brand: string | null;
  brief: string;
  budget: string | null;
  timeline: string | null;
  created_at: string;
};

function InboxPage() {
  const [passcode, setPasscode] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const open = async () => {
    setBusy(true);
    setMessage("");
    try {
      const result = await listEnquiries({ data: { passcode } });
      if (result.ok) {
        setRows(result.rows as Row[]);
        if (result.rows.length === 0) {
          setMessage("No enquiries yet.");
        }
      } else if (result.reason === "denied") {
        setRows(null);
        setMessage("That passcode does not match.");
      } else {
        setRows(null);
        setMessage("The inbox is not configured on this deployment yet.");
      }
    } catch {
      setMessage("Could not reach the studio database.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main>
      <section className="section section--blue" style={{ paddingTop: "clamp(7rem, 11vw, 10rem)" }}>
        <div className="wrap">
          <h1 className="display-l">Enquiries</h1>
          <p className="lede" style={{ marginTop: "0.8rem" }}>
            Every project enquiry sent through the site is stored here. Private page, noindex.
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void open();
            }}
            style={{ marginTop: "2rem", maxWidth: "26rem" }}
          >
            <label className="field">
              <span className="field__label">Studio passcode</span>
              <input
                autoComplete="off"
                onChange={(event) => setPasscode(event.target.value)}
                type="password"
                value={passcode}
              />
            </label>
            <button className="submit-bar" data-busy={busy} disabled={busy} type="submit">
              <span>{busy ? "Opening" : "Open inbox"}</span>
              <span aria-hidden="true">{busy ? "..." : "\u2192"}</span>
            </button>
          </form>

          {message ? (
            <p className="mono" style={{ marginTop: "1.2rem", opacity: 0.7 }}>
              {message}
            </p>
          ) : null}

          {rows && rows.length > 0 ? (
            <div style={{ marginTop: "2.4rem", display: "grid", gap: "1rem" }}>
              {rows.map((row) => (
                <article className="inbox-item" key={`${row.email}-${row.created_at}`}>
                  <p className="mono" style={{ opacity: 0.6 }}>
                    {new Date(row.created_at).toLocaleString()} / {row.service}
                  </p>
                  <h2 className="display-s" style={{ marginTop: "0.4rem" }}>
                    {row.name}
                    {row.brand ? `, ${row.brand}` : ""}
                  </h2>
                  <p className="mono" style={{ marginTop: "0.2rem" }}>
                    <a href={`mailto:${row.email}`} className="email-link">
                      {row.email}
                    </a>
                  </p>
                  <p className="body-copy" style={{ marginTop: "0.7rem" }}>
                    {row.brief}
                  </p>
                  <p className="mono" style={{ marginTop: "0.6rem", opacity: 0.6 }}>
                    {[row.budget, row.timeline].filter(Boolean).join(" / ")}
                  </p>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
