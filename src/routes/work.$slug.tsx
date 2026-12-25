import { createFileRoute, Link } from "@tanstack/react-router";

import { projects } from "@/site/content";

export const Route = createFileRoute("/work/$slug")({
  head: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    const title = project
      ? `${project.title}, ${project.kind} | AM Media and Web`
      : "Project | AM Media and Web";
    const description = project
      ? project.summary
      : "Studio demonstration projects across brand, web and video.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const project = projects.find((item) => item.slug === slug);
  const others = projects.filter((item) => item.slug !== slug);

  if (!project) {
    return (
      <main>
        <section className="section section--blue" style={{ paddingTop: "9rem" }}>
          <div className="wrap">
            <h1 className="display-l">That project is not here.</h1>
            <p className="lede" style={{ marginTop: "1rem" }}>
              The link may be old. Everything we show lives on the work page.
            </p>
            <p style={{ marginTop: "1.6rem" }}>
              <Link className="cta-fold" to="/work">
                <span>Back to the work</span>
              </Link>
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main>
      <section className="project-hero">
        <div className="wrap">
          <p className="project-hero__meta">
            <span>{project.discipline}</span>
            <span>{project.kind}</span>
            <span>Studio demonstration</span>
          </p>
          <h1 className="display-xl reveal" style={{ fontSize: "clamp(2.6rem, 7vw, 6.4rem)" }}>
            {project.title}
          </h1>
          <p className="lede reveal reveal-delay-1" style={{ marginTop: "1.4rem" }}>
            {project.summary}
          </p>
          <div className="project-hero__image">
            <img
              alt={project.imageAlt}
              height={900}
              loading="eager"
              src={project.image}
              width={1500}
            />
          </div>
        </div>
      </section>

      <section className="section section--ivory">
        <div className="wrap">
          <div className="project-body">
            <div>
              <h2 className="display-m" style={{ fontSize: "1.1rem" }}>
                Delivered
              </h2>
              <ul className="deliverables">
                {project.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p style={{ marginTop: "2rem" }}>
                <Link className="cta-fold" to="/contact">
                  <span>Start a similar project</span>
                </Link>
              </p>
            </div>

            <div>
              <div className="project-block">
                <h2>The challenge</h2>
                <p className="body-copy">{project.challenge}</p>
              </div>
              <div className="project-block">
                <h2>The approach</h2>
                <p className="body-copy">{project.approach}</p>
              </div>
              <div className="project-block">
                <p className="pullquote">
                  Everything here was designed, built and finished by the same small studio.
                </p>
              </div>
              <div className="project-block">
                <h2>The outcome</h2>
                <p className="body-copy">{project.outcome}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--blue">
        <div className="wrap">
          <p className="mono" style={{ opacity: 0.6, marginBottom: "1rem" }}>
            Next in the set
          </p>
          <div>
            {others.slice(0, 2).map((item) => (
              <Link className="door" key={item.slug} to="/work/$slug" params={{ slug: item.slug }}>
                <span className="door__num">{item.discipline === "Graphic design" ? "01" : item.discipline === "Web design" ? "02" : "03"}</span>
                <span>
                  <span className="door__title">{item.title}</span>
                  <span className="door__short" style={{ display: "block" }}>
                    {item.kind}
                  </span>
                </span>
                <span className="door__frame" style={{ borderColor: "var(--yellow)" }}>
                  <img
                    alt={item.imageAlt}
                    height={800}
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
