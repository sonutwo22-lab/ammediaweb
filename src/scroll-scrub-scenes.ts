/**
 * Scene data for the scroll-scrub journey.
 *
 * One continuous 15 second film, generated in a single call, cut into six
 * frame exact chapters. Every chapter plays its own slice of the same take, so
 * a boundary frame is identical on both sides and the scrub reads as one move.
 *
 * Keep this array a module constant: changing its identity rebuilds the media
 * controller.
 */
import type { ScrollScrubScene, ScrollScrubTheme } from "@/components/scroll-scrub/scroll-scrub";

export const scrollScrubTheme: ScrollScrubTheme = {
  accent: "#fcd203",
  background: "#111b65",
  ink: "#f4f0e7",
  muted: "#c9c6bd",
};

export const scrollScrubScenes: ScrollScrubScene[] = [
  {
    id: "chapter-one",
    label: "Claim",
    kicker: undefined,
    title: "We make ideas unignorable.",
    body: "We bring brands, websites and content to life through thoughtful design and careful execution.",
    poster: "/assets/world/chapter-01-poster.jpg",
    clip: "/assets/world/chapter-01.mp4",
    mobilePoster: "/assets/world/chapter-01-mobile-poster.jpg",
    mobileClip: "/assets/world/chapter-01-mobile.mp4",
    scroll: 1.5,
    linger: 0.18,
    objectPosition: "62% 50%",
    mobileObjectPosition: "58% 45%",
  },
  {
    id: "chapter-two",
    label: "Idea",
    title: "Everything starts with an idea.",
    body: "A blank sheet, a good thought, and someone willing to take it seriously.",
    poster: "/assets/world/chapter-02-poster.jpg",
    clip: "/assets/world/chapter-02.mp4",
    mobilePoster: "/assets/world/chapter-02-mobile-poster.jpg",
    mobileClip: "/assets/world/chapter-02-mobile.mp4",
    tags: ["Idea"],
    scroll: 1,
    objectPosition: "50% 50%",
    mobileObjectPosition: "50% 45%",
  },
  {
    id: "chapter-three",
    label: "Identity",
    title: "We give that idea a visual identity.",
    body: "Marks, type, colour and every printed piece that carries them into the world.",
    poster: "/assets/world/chapter-03-poster.jpg",
    clip: "/assets/world/chapter-03.mp4",
    mobilePoster: "/assets/world/chapter-03-mobile-poster.jpg",
    mobileClip: "/assets/world/chapter-03-mobile.mp4",
    tags: ["Identity", "Print", "Packaging"],
    align: "right",
    scroll: 1,
    objectPosition: "45% 50%",
    mobileObjectPosition: "50% 45%",
  },
  {
    id: "chapter-four",
    label: "Web",
    title: "We build experiences people remember.",
    body: "Websites designed around how people actually read, choose and buy.",
    poster: "/assets/world/chapter-04-poster.jpg",
    clip: "/assets/world/chapter-04.mp4",
    mobilePoster: "/assets/world/chapter-04-mobile-poster.jpg",
    mobileClip: "/assets/world/chapter-04-mobile.mp4",
    tags: ["Web design", "Development"],
    scroll: 1,
    objectPosition: "50% 50%",
    mobileObjectPosition: "50% 45%",
  },
  {
    id: "chapter-five",
    label: "Story",
    title: "And bring stories to life.",
    body: "Editing, post production and channel ready content that holds attention.",
    poster: "/assets/world/chapter-05-poster.jpg",
    clip: "/assets/world/chapter-05.mp4",
    mobilePoster: "/assets/world/chapter-05-mobile-poster.jpg",
    mobileClip: "/assets/world/chapter-05-mobile.mp4",
    tags: ["Editing", "Post production", "YouTube"],
    align: "right",
    scroll: 1,
    objectPosition: "55% 50%",
    mobileObjectPosition: "50% 45%",
  },
  {
    id: "chapter-six",
    label: "Partner",
    title: "One creative partner. Endless possibilities.",
    body: "Three disciplines, one studio, one point of contact from brief to delivery.",
    poster: "/assets/world/chapter-06-poster.jpg",
    clip: "/assets/world/chapter-06.mp4",
    mobilePoster: "/assets/world/chapter-06-mobile-poster.jpg",
    mobileClip: "/assets/world/chapter-06-mobile.mp4",
    scroll: 1.3,
    linger: 0.12,
    objectPosition: "50% 50%",
    mobileObjectPosition: "50% 45%",
  },
];
