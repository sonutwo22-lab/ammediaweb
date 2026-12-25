import { createFileRoute, Link } from "@tanstack/react-router";

import { ContactLines } from "@/site/contact-lines";
import { processSteps, services } from "@/site/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the studio | AM Media and Web" },
      {
        name: "description",
        content:
          "One creative studio covering graphic design, web design and development, and video and content. How we work, from first idea to final delivery.",
      },
      { property: "og:title", content: "About the studio | AM Media and Web" },
      {
        property: "og:description",
        content:
          "One creative studio covering graphic design, web design and video content. How the work gets made.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main>
      <section className="svc-hero">
        <div className="wrap">
          <div className="svc-hero__grid">
            <div>
              <p className="svc-hero__meta">
                <span>About</span>
                <span>Creative studio</span>
              </p>
              <h1
                className="display-xl reveal"
                style={{ fontSize: "clamp(2.4rem, 6vw, 5.4rem)" }}
              >
                One studio. Three disciplines. No handoffs.
              </h1>
            </div>
            <div>
              <p className="lede reveal reveal-delay-1">
                We are a creative service studio. Brand, web and content sit with the same
                people, so a business can bring three problems to one place and get answers that
                belong together.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--ivory">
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
                Most businesses meet their identity through one supplier, their website through
                another and their video through a third. The result usually looks like three
                companies. We work the other way round: one studio, one visual language, applied
                across every surface you own.
              </p>
              <p className="body-copy">
                That does not mean every project is big. It means the smallest piece of work
                still knows what the brand sounds like, what typeface it uses, which yellow it
                is, and why.
              </p>
              <p className="body-copy">
                We keep the studio deliberately small. The person who designs your identity is
                the person who answers your email about it a year later.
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
        </div>
      </section>

      <section className="section section--ivory" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="pullquote" style={{ maxWidth: "26ch" }}>
            Good design is not decoration. It is the shortest route between what you make and
            who needs to notice it.
          </p>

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

      <section className="section section--blue">
        <div className="wrap">
          <h2 className="display-l" style={{ maxWidth: "18ch" }}>
            Three disciplines, one point of contact
          </h2>
          <div style={{ marginTop: "clamp(1.6rem, 3vw, 2.6rem)" }}>
            {services.map((service) => (
              <Link className="svc-row" key={service.slug} to={service.path}>
                <span className="svc-row__num">{service.num}</span>
                <span className="svc-row__label">
                  {service.name}. <span style={{ opacity: 0.6 }}>{service.short}</span>
                </span>
                <span aria-hidden="true" className="svc-row__arrow">
                  {"\u2197"}
                </span>
              </Link>
            ))}
          </div>
          <ContactLines />
        </div>
      </section>
    </main>
  );
}
