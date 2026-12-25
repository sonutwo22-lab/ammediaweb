import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportHiggsfieldError } from "../lib/higgsfield-error-reporting";
// Page metadata (browser title, description, social card) read at BUILD time.
import appMetaJson from "../app-meta.json";
import { SiteFooter } from "../site/footer";
import { SiteNav } from "../site/nav";
import { palette, site } from "../site/content";

declare const __HF_DESIGN_INSPECTOR__: boolean;

const DEFAULT_TITLE = "AM Media and Web";
const DEFAULT_DESCRIPTION =
  "Graphic design, web design and development, and video and content. One creative studio.";

type AppMeta = {
  og_title?: string | null;
  og_description?: string | null;
  og_image_url?: string | null;
  favicon_url?: string | null;
  og_video_url?: string | null;
  marketplace_cover_url?: string | null;
};

const appMeta = appMetaJson as AppMeta;

const APP_HOST_ZONES = ["higgsfield.app", "higgsfield-dev.app"];

function toOwnAssetUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  if (value.startsWith("/")) return value;
  try {
    const u = new URL(value);
    const isAppHost = APP_HOST_ZONES.some(
      (zone) => u.hostname === zone || u.hostname.endsWith(`.${zone}`),
    );
    if (isAppHost) return u.pathname + u.search;
    return value;
  } catch {
    return value;
  }
}

const FONTS =
  "https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@1,6..72,400&display=swap";

function buildHead(meta: AppMeta) {
  const title = meta.og_title ?? DEFAULT_TITLE;
  const description = meta.og_description ?? DEFAULT_DESCRIPTION;
  const ogImage = toOwnAssetUrl(meta.og_image_url);
  const favicon = toOwnAssetUrl(meta.favicon_url);
  const ogVideo = toOwnAssetUrl(meta.og_video_url);

  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: palette.blue },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: site.name },
      { name: "twitter:card", content: ogImage ? "summary_large_image" : "summary" },
      ...(ogImage
        ? [
            { property: "og:image", content: ogImage },
            { name: "twitter:image", content: ogImage },
          ]
        : []),
      ...(ogVideo ? [{ property: "og:video", content: ogVideo }] : []),
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: FONTS },
      { rel: "apple-touch-icon", href: "/assets/brand/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "shortcut icon", href: "/assets/brand/favicon.ico" },
      { rel: "icon", href: "/assets/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { rel: "icon", href: "/assets/brand/favicon-16.png", sizes: "16x16", type: "image/png" },
      ...(favicon ? [{ rel: "icon", href: favicon }] : []),
    ],
  };
}

const schema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: DEFAULT_DESCRIPTION,
  email: site.email,
  telephone: site.phone,
  areaServed: "Worldwide",
  knowsAbout: [
    "Graphic design",
    "Brand identity",
    "Web design and development",
    "Video editing and post production",
  ],
};

function NotFoundComponent() {
  return (
    <main>
      <section className="section section--blue" style={{ minHeight: "100dvh" }}>
        <div className="wrap" style={{ paddingTop: "6rem" }}>
          <p className="mono" style={{ opacity: 0.6 }}>
            404
          </p>
          <h1 className="display-l" style={{ marginTop: "1rem" }}>
            This page is not here.
          </h1>
          <p className="lede" style={{ marginTop: "1rem" }}>
            The link may be old, or the page may have moved. The studio is still this way.
          </p>
          <p style={{ marginTop: "1.8rem" }}>
            <Link className="cta-fold" to="/">
              <span>Back to the start</span>
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportHiggsfieldError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main>
      <section className="section section--blue" style={{ minHeight: "100dvh" }}>
        <div className="wrap" style={{ paddingTop: "6rem" }}>
          <h1 className="display-l">Something broke on the way in.</h1>
          <p className="lede" style={{ marginTop: "1rem" }}>
            Try reloading, or head back to the start and we will take it from there.
          </p>
          <p style={{ marginTop: "1.8rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button
              className="cta-fold"
              onClick={() => {
                router.invalidate();
                reset();
              }}
              type="button"
            >
              <span>Try again</span>
            </button>
            <a className="rule-link" href="/" style={{ alignSelf: "center" }}>
              Go home
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => buildHead(appMeta),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" data-theme="default-dark" style={{ colorScheme: "dark" }}>
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (!__HF_DESIGN_INSPECTOR__) {
      return;
    }

    void import("../module/design-inspector/runtime")
      .then(({ installHiggsfieldDesignInspector }) => {
        installHiggsfieldDesignInspector();
      })
      .catch((error) => {
        reportHiggsfieldError(
          error instanceof Error ? error : new Error("Failed to load design inspector"),
          { boundary: "higgsfield_design_inspector_import" },
        );
      });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SiteNav />
      <Outlet />
      <SiteFooter />
    </QueryClientProvider>
  );
}
