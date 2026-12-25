import { createFileRoute } from "@tanstack/react-router";

import { services } from "@/site/content";
import { ServicePage } from "@/site/service-page";

const service = services[2]!;

export const Route = createFileRoute("/video-content")({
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
