import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";

import { projects } from "@/site/content";
import { Arrow } from "@/site/nav";

const filters = ["All", "Graphic design", "Web design", "Video and content"] as const;

type Props = {
  showFilters?: boolean;
  heading?: string;
};

export function WorkLedger({ showFilters = false, heading }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const items =
    filter === "All" ? projects : projects.filter((project) => project.discipline === filter);

  const nudge = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) {
      return;
    }
    const amount = Math.min(track.clientWidth * 0.8, 460);
    track.scrollBy({ behavior: "smooth", left: amount * direction });
  };

  return (
    <div>
      <div className="work-head">
        <h2 className="display-l" style={{ maxWidth: "16ch" }}>
          {heading ?? "Good work speaks for itself"}
          <span style={{ color: "var(--yellow)" }}>.</span>
        </h2>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span className="mono" style={{ opacity: 0.55 }}>
            Drag or use the arrows
          </span>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              aria-label="Previous work"
              className="work-badge"
              onClick={() => nudge(-1)}
              type="button"
            >
              <svg fill="none" height="12" viewBox="0 0 12 12" width="12">
                <path d="M11 6H1M5 2 1 6l4 4" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
            <button
              aria-label="Next work"
              className="work-badge"
              onClick={() => nudge(1)}
              type="button"
            >
              <svg fill="none" height="12" viewBox="0 0 12 12" width="12">
                <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {showFilters ? (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            marginBottom: "clamp(1.6rem, 3vw, 2.4rem)",
          }}
        >
          {filters.map((item) => (
            <button
              aria-pressed={filter === item}
              className="choice"
              data-selected={filter === item}
              key={item}
              onClick={() => setFilter(item)}
              style={{ width: "auto", padding: "0.7rem 1rem" }}
              type="button"
            >
              <span>{item}</span>
            </button>
          ))}
        </div>
      ) : null}

      <div className="ledger" ref={trackRef}>
        {items.map((project) => (
          <div className="ledger__item" key={project.slug}>
            <Link
              aria-label={`${project.title}, ${project.kind}`}
              className="ledger__frame"
              params={{ slug: project.slug }}
              to="/work/$slug"
            >
              <img
                alt={project.imageAlt}
                height={800}
                loading="lazy"
                src={project.image}
                width={1200}
              />
              <span aria-hidden="true" className="ledger__badge work-badge">
                <Arrow />
              </span>
            </Link>
            <p className="ledger__meta">
              <span>{project.discipline}</span>
              <span>{project.kind}</span>
            </p>
            <Link className="ledger__title" params={{ slug: project.slug }} to="/work/$slug">
              {project.title}
            </Link>
          </div>
        ))}
      </div>

      <p className="demo-note">
        Studio demonstrations made in house. Client projects and references are shared on
        request.
      </p>
    </div>
  );
}
