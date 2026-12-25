import { Link } from "@tanstack/react-router";

import { site } from "@/site/content";

export function ContactLines() {
  return (
    <div className="contact-lines" style={{ justifyContent: "center" }}>
      <a className="email-link" href={`mailto:${site.email}`}>
        {site.email}
      </a>
      <a className="email-link" href={site.phoneHref}>
        {site.phone}
      </a>
      <a className="wa-link" href={site.whatsapp} rel="noreferrer noopener" target="_blank">
        <span className="wa-link__dot" aria-hidden="true" />
        WhatsApp
      </a>
      <Link className="rule-link" to="/about" style={{ alignSelf: "center" }}>
        How we work
      </Link>
    </div>
  );
}
