import { createFileRoute } from "@tanstack/react-router";

import { projects } from "@/site/content";

const pages = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/graphic-design", priority: "0.9", changefreq: "monthly" },
  { path: "/web-design", priority: "0.9", changefreq: "monthly" },
  { path: "/video-content", priority: "0.9", changefreq: "monthly" },
  { path: "/work", priority: "0.8", changefreq: "monthly" },
  { path: "/about", priority: "0.7", changefreq: "yearly" },
  { path: "/contact", priority: "0.9", changefreq: "yearly" },
  ...projects.map((project) => ({
    path: `/work/${project.slug}`,
    priority: "0.6",
    changefreq: "yearly",
  })),
];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const today = new Date().toISOString().split("T")[0];
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...pages.map((page) =>
            [
              "  <url>",
              `    <loc>${origin}${page.path}</loc>`,
              `    <lastmod>${today}</lastmod>`,
              `    <changefreq>${page.changefreq}</changefreq>`,
              `    <priority>${page.priority}</priority>`,
              "  </url>",
            ].join("\n"),
          ),
          "</urlset>",
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
