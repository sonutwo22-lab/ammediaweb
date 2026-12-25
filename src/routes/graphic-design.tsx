import { createFileRoute } from "@tanstack/react-router";

import { services } from "@/site/content";
import { ServicePage } from "@/site/service-page";

const service = services[0]!;

export const Route = createFileRoute("/graphic-design")({
  head: () => ({
    meta: [
      { title: service.seoTitle },
      { name: "description", content: service.seoDescription },
      { property: "og:title", content: service.seoTitle },
      { property: "og:description", content: service.seoDescription },
    ],
  }),
  component: () => <ServicePage service={service} />,
});
