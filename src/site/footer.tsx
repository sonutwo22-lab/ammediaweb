import { Link } from "@tanstack/react-router";

import { services, site } from "@/site/content";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__grid">
          <div>
            <img
              alt="AM Media and Web"
              className="footer__mark"
              height={44}
              src="/assets/brand/am-lockup.png"
              width={240}
            />
            <p className="footer__note">
              A creative partner for brand, web and content work. One studio, one point of
              contact, from first idea to final delivery.
            </p>
          </div>

          <div className="footer__col">
            <p className="label" style={{ opacity: 0.5, marginBottom: "0.6rem" }}>
              Services
            </p>
            {services.map((service) => (
              <Link key={service.slug} to={service.path}>
                {service.name}
              </Link>
            ))}
          </div>

          <div className="footer__col">
            <p className="label" style={{ opacity: 0.5, marginBottom: "0.6rem" }}>
              Studio
            </p>
            <Link to="/work">Our work</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer__col">
            <p className="label" style={{ opacity: 0.5, marginBottom: "0.6rem" }}>
              Say hello
            </p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
            <a href={site.whatsapp} rel="noreferrer noopener" target="_blank">
              WhatsApp
            </a>
          </div>
        </div>

        <div className="footer__base">
          <span>
            AM Media and Web. Graphic design, web design and video content.
          </span>
          <span>{site.tagline}</span>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  return (
    <button
      className="backtop"
      onClick={() => window.scrollTo({ behavior: "smooth", top: 0 })}
      type="button"
    >
      Back to top
      <span className="backtop__disc" aria-hidden="true">
        <svg fill="none" height="10" viewBox="0 0 10 10" width="10">
          <path d="M5 9V1M1 5l4-4 4 4" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </span>
    </button>
  );
}
