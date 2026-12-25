import { Link } from "@tanstack/react-router";

import { services } from "@/site/content";

/** The three ways in, rendered over the opening chapter of the film. */
export function ServiceIndex() {
  return (
    <div>
      {services.map((service) => (
        <Link className="svc-row" key={service.slug} to={service.path}>
          <span className="svc-row__num">{service.num}</span>
          <span className="svc-row__label">{service.name}</span>
          <span aria-hidden="true" className="svc-row__arrow">
            &#8599;
          </span>
        </Link>
      ))}
    </div>
  );
}
