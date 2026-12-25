import { Link } from "@tanstack/react-router";

import { scrollScrubScenes } from "@/scroll-scrub-scenes";
import { ServiceIndex } from "@/site/service-index";

function ChapterCta() {
  return (
    <Link className="cta-fold" to="/contact">
      <span>Start a project</span>
      <svg aria-hidden="true" fill="none" height="10" viewBox="0 0 10 10" width="10">
        <path d="M1 9 9 1M9 1H3M9 1v6" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </Link>
  );
}

/**
 * The journey's chapter CTAs. Composed once at module scope so the scenes array
 * keeps a stable identity and the media controller never rebuilds.
 */
export const journeyScenes = scrollScrubScenes.map((scene) => {
  if (scene.id === "chapter-one") {
    return { ...scene, actions: <ServiceIndex /> };
  }
  if (scene.id === "chapter-six") {
    return { ...scene, actions: <ChapterCta /> };
  }
  return scene;
});
