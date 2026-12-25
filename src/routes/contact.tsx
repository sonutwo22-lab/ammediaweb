import { createFileRoute } from "@tanstack/react-router";

import { ContactLines } from "@/site/contact-lines";
import { site } from "@/site/content";
import { EnquiryForm } from "@/site/enquiry";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Start a project | AM Media and Web" },
      {
        name: "description",
        content:
          "Tell us what you are looking to create. Three short steps: choose a discipline, describe the project, send it. Graphic design, web design and video content.",
      },
      { property: "og:title", content: "Start a project | AM Media and Web" },
      {
        property: "og:description",
        content:
          "Choose a discipline, describe the project, send it. Three short steps, no long forms.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main>
      <section className="section section--blue" style={{ paddingTop: "clamp(7rem, 11vw, 10rem)" }}>
        <div className="wrap">
          <div style={{ textAlign: "center", marginBottom: "clamp(2rem, 4vw, 3.2rem)" }}>
            <h1 className="display-xl reveal" style={{ fontSize: "clamp(2.4rem, 6vw, 5.6rem)" }}>
              Have something in mind?
            </h1>
            <p
              className="lede reveal reveal-delay-1"
              style={{ margin: "1.2rem auto 0", maxWidth: "42ch" }}
            >
              Tell us what you are looking to create. Let us make something worth remembering.
            </p>
          </div>

          <EnquiryForm />
          <ContactLines />
        </div>
      </section>

      <section className="section section--ivory">
        <div className="wrap">
          <h2 className="display-l" style={{ maxWidth: "20ch" }}>
            What happens next
          </h2>
          <div className="svc-cats">
            <div className="cat">
              <h3>01. We read it properly</h3>
              <ul>
                <li>Your enquiry reaches the studio directly</li>
                <li>We reply from {site.email}</li>
                <li>Usually within two working days</li>
              </ul>
            </div>
            <div className="cat">
              <h3>02. A short conversation</h3>
              <ul>
                <li>Twenty minutes, no pitch deck</li>
                <li>What you need, when you need it</li>
                <li>An honest view on scope and timing</li>
              </ul>
            </div>
            <div className="cat">
              <h3>03. A clear proposal</h3>
              <ul>
                <li>What we would make</li>
                <li>What it costs</li>
                <li>When it lands</li>
              </ul>
            </div>
            <div className="cat">
              <h3>Prefer to talk?</h3>
              <ul>
                <li>
                  Call <a href={site.phoneHref}>{site.phone}</a>
                </li>
                <li>
                  Message us on{" "}
                  <a href={site.whatsapp} rel="noreferrer noopener" target="_blank">
                    WhatsApp
                  </a>
                </li>
                <li>
                  Or email <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
