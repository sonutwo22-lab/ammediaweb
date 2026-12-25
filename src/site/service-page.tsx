import { Link } from "@tanstack/react-router";

import { projects, services, type Service } from "@/site/content";

type Props = {
  service: Service;
};

const GLYPHS: Record<string, string[]> = {
  "graphic-design": ["glyph-01", "glyph-02", "glyph-04", "glyph-08"],
  "web-design": ["glyph-05", "glyph-02", "glyph-07"],
  "video-content": ["glyph-03", "glyph-06", "glyph-08"],
};

export function ServicePage({ service }: Props) {
  const others = services.filter((item) => item.slug !== service.slug);
  const related = projects.filter(
    (project) =>
      (service.slug === "graphic-design" && project.discipline === "Graphic design") ||
      (service.slug === "web-design" && project.discipline === "Web design") ||
      (service.slug === "video-content" && project.discipline === "Video and content"),
  );

  return (
    <main>
      <section className="svc-hero">
        <div className="wrap">
          <div className="svc-hero__grid">
            <div>
              <p className="svc-hero__meta">
                <span>{service.num}</span>
                <span>Discipline</span>
              </p>
              <h1 className="display-xl reveal" style={{ fontSize: "clamp(2.4rem, 6vw, 5.4rem)" }}>
                {service.headline}
              </h1>
            </div>
            <div>
              <p className="lede reveal reveal-delay-1">{service.description}</p>
              <p style={{ marginTop: "1.6rem" }}>
                <Link className="cta-fold" to="/contact">
                  <span>Start a project</span>
                  <svg aria-hidden="true" fill="none" height="10" viewBox="0 0 10 10" width="10">
                    <path d="M1 9 9 1M9 1H3M9 1v6" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="wrap">
          <h2 className="display-m" style={{ maxWidth: "22ch" }}>
            What this covers
          </h2>
          <div className="svc-cats">
            {service.categories.map((category, index) => (
              <div className="cat" key={category.name}>
                <img
                  alt=""
                  className="cat__icon"
                  height={34}
                  src={`/assets/icons/${GLYPHS[service.slug]?.[index] ?? "glyph-08"}.png`}
                  width={34}
                />
                <h3>{category.name}</h3>
                <ul>
                  {category.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="svc-gallery">
            <div className="frame">
              <img
                alt={service.imageAlt}
                height={900}
                loading="lazy"
                src={service.image}
                width={1200}
              />
            </div>
            {related.map((project) => (
              <div className="frame" key={project.slug}>
                <img
                  alt={project.imageAlt}
                  height={900}
                  loading="lazy"
                  src={project.image}
                  width={1200}
                />
              </div>
            ))}
          </div>
          <p className="mono" style={{ marginTop: "1.2rem", opacity: 0.6 }}>
            Studio demonstrations. Client projects and references are shared on request.
          </p>
        </div>
      </section>

      <section className="section section--blue">
        <div className="wrap">
          <h2 className="display-l" style={{ maxWidth: "20ch" }}>
            Where it fits
          </h2>
          <div style={{ marginTop: "clamp(1.6rem, 3vw, 2.6rem)" }}>
            {others.map((item) => (
              <Link className="door" key={item.slug} to={item.path}>
                <span className="door__num">{item.num}</span>
                <span>
                  <span className="door__title">{item.name}</span>
                  <span className="door__short" style={{ display: "block" }}>
                    {item.short}
                  </span>
                </span>
                <span className="door__frame" style={{ borderColor: "var(--yellow)" }}>
                  <img
                    alt={item.imageAlt}
                    height={900}
                    loading="lazy"
                    src={item.image}
                    width={1200}
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
