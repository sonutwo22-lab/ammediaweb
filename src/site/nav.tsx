import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { services } from "@/site/content";

const links = [
  { label: "Our work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteNav() {
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setSheetOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSheetOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const servicesActive = services.some((service) => service.path === pathname);

  return (
    <>
      <header className={solid ? "nav is-solid" : "nav"}>
        <div className="nav__inner">
          <Link
            aria-label="AM Media and Web, home"
            className="brand"
            onClick={() => setSheetOpen(false)}
            to="/"
          >
            <img
              alt=""
              className="brand__mark"
              height={30}
              src="/assets/brand/am-mark.png"
              width={58}
            />
            <img
              alt="Media and Web"
              className="brand__word"
              height={11}
              src="/assets/brand/am-wordmark.png"
              width={108}
            />
          </Link>

          <nav aria-label="Primary" className="nav__links">
            <div className="relative">
              <button
                aria-expanded={menuOpen}
                className="nav__link"
                data-active={servicesActive}
                onClick={() => setMenuOpen((open) => !open)}
                type="button"
              >
                Services
              </button>
              <div
                className="nav__services"
                data-open={menuOpen}
                onMouseLeave={() => setMenuOpen(false)}
              >
                {services.map((service) => (
                  <Link
                    aria-label={`${service.name}, ${service.short}`}
                    key={service.slug}
                    onClick={() => setMenuOpen(false)}
                    to={service.path}
                  >
                    <span className="mono">{service.num}</span>
                    <span>
                      <strong>{service.name}</strong>
                      <span>{service.short}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            {links.map((link) => (
              <Link
                className="nav__link"
                data-active={pathname.startsWith(link.to)}
                key={link.to}
                to={link.to}
              >
                {link.label}
              </Link>
            ))}
            <Link className="cta-fold" to="/contact">
              <span>Start a project</span>
              <Arrow />
            </Link>
          </nav>

          <button
            aria-controls="site-sheet"
            aria-expanded={sheetOpen}
            aria-label={sheetOpen ? "Close menu" : "Open menu"}
            className="nav__burger"
            data-open={sheetOpen}
            onClick={() => setSheetOpen((open) => !open)}
            type="button"
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        aria-hidden={!sheetOpen}
        aria-label="Menu"
        className="sheet"
        data-open={sheetOpen}
        id="site-sheet"
        role="dialog"
      >
        {services.map((service) => (
          <Link key={service.slug} onClick={() => setSheetOpen(false)} to={service.path}>
            {service.name}
          </Link>
        ))}
        {links.map((link) => (
          <Link key={link.to} onClick={() => setSheetOpen(false)} to={link.to}>
            {link.label}
          </Link>
        ))}
        <p className="sheet__sub">
          <a href="mailto:hello@ammediaandweb.com">hello@ammediaandweb.com</a>
        </p>
      </div>
    </>
  );
}

export function Arrow() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="10"
      viewBox="0 0 10 10"
      width="10"
    >
      <path d="M1 9 9 1M9 1H3M9 1v6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
