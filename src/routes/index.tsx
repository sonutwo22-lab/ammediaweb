import { createFileRoute, Link } from "@tanstack/react-router";

import { ScrollScrub } from "@/components/scroll-scrub/scroll-scrub";
import { scrollScrubTheme } from "@/scroll-scrub-scenes";
import { services, processSteps } from "@/site/content";
import { ContactLines } from "@/site/contact-lines";
import { EnquiryForm } from "@/site/enquiry";
import { journeyScenes } from "@/site/journey-scenes";
import { WorkLedger } from "@/site/work-ledger";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main>
      <ScrollScrub scenes={journeyScenes} theme={scrollScrubTheme} />

      <section className="section section--ivory" id="services">
        <div className="wrap">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              gap: "2rem",
              marginBottom: "clamp(1.6rem, 3vw, 2.8rem)",
              flexWrap: "wrap",
            }}
          >
            <h2 className="display-l reveal" style={{ maxWidth: "18ch" }}>
              Three ways in
            </h2>
            <p className="body-copy reveal reveal-delay-1" style={{ maxWidth: "38ch" }}>
              Pick the discipline you came for. Each one is a full studio inside the studio.
            </p>
          </div>

          <div>
            {services.map((service) => (
              <Link
                aria-label={`${service.name}: ${service.short}`}
                className="door"
                key={service.slug}
                to={service.path}
              >
                <span className="door__num">{service.num}</span>
                <span>
                  <span className="door__title">{service.name}</span>
                  <span className="door__short" style={{ display: "block" }}>
                    {service.short}
                  </span>
                </span>
                <span className="door__frame">
                  <img
                    alt={service.imageAlt}
                    height={900}
                    loading="lazy"
                    src={service.image}
                    width={1200}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink" id="work">
        <div className="wrap">
          <WorkLedger />
          <div style={{ marginTop: "clamp(1.6rem, 3vw, 2.4rem)" }}>
            <Link className="rule-link" to="/work">
              All work
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--ivory" id="about">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-copy">
              <span aria-hidden="true" className="about-numeral">
                05
              </span>
              <h2 className="display-l reveal" style={{ maxWidth: "14ch" }}>
                Thoughtful creation. Exceptional execution.
              </h2>
              <p className="body-copy reveal reveal-delay-1" style={{ marginTop: "1.4rem" }}>
                We are one studio covering brand, web and content. That means a business can
                bring three problems to one place and get three answers that belong together,
                instead of three suppliers pulling the identity in three directions.
              </p>
              <p className="body-copy">
                Every project runs the same way: understand the idea, explore the direction,
                create with intention, refine every detail, deliver the finished work. Nothing
                is designed without a reason, and nothing ships half finished.
              </p>
              <p style={{ marginTop: "1.8rem" }}>
                <Link className="rule-link" to="/about">
                  About the studio
                </Link>
              </p>
            </div>

            <div className="about-media">
              <img
                alt="Folded yellow paper sculpture standing beside printed samples on a royal blue table"
                height={1250}
                loading="lazy"
                src="/assets/about/still-life.jpg"
                width={1000}
              />
            </div>
          </div>

          <div className="process">
            {processSteps.map((step) => (
              <div className="process__step" key={step.num}>
                <span className="process__num">{step.num}</span>
                <h3 className="process__title">{step.title}</h3>
                <p className="process__body">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--blue" id="contact">
        <div className="wrap">
          <div style={{ textAlign: "center", marginBottom: "clamp(2rem, 4vw, 3.4rem)" }}>
            <h2
              className="display-xl reveal"
              style={{ fontSize: "clamp(2.4rem, 6vw, 5.6rem)" }}
            >
              Have something in mind?
            </h2>
            <p
              className="lede reveal reveal-delay-1"
              style={{ margin: "1.2rem auto 0", maxWidth: "40ch" }}
            >
              Tell us what you are looking to create. Three short steps, no long forms, no
              obligation.
            </p>
          </div>

          <EnquiryForm />
          <ContactLines />
        </div>
      </section>
    </main>
  );
}
