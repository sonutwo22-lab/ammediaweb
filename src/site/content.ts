/**
 * All site copy and catalogue data for AM Media and Web.
 * No invented clients, testimonials, results, awards, founding dates or team sizes.
 * Work is presented as in house demonstration pieces.
 */

export type ServiceCategory = {
  name: string;
  items: string[];
};

export type Service = {
  slug: "graphic-design" | "web-design" | "video-content";
  path: string;
  num: string;
  name: string;
  short: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  categories: ServiceCategory[];
  seoTitle: string;
  seoDescription: string;
};

export const palette = {
  blue: "#111b65",
  yellow: "#fcd203",
  ivory: "#f4f0e7",
  ink: "#202020",
} as const;

export const site = {
  name: "AM Media and Web",
  email: "hello@ammediaandweb.com",
  phone: "+44 20 3432 3401",
  phoneHref: "tel:+442034323401",
  whatsapp: "https://wa.me/442034323401",
  tagline: "Creativity in motion.",
} as const;

export const services: Service[] = [
  {
    slug: "graphic-design",
    path: "/graphic-design",
    num: "01",
    name: "Graphic design",
    short: "Identity, print, packaging and campaign design",
    headline: "Make your brand impossible to ignore.",
    description:
      "From brand identities to the smallest visual details, we design the assets that help a business stand out and stay consistent everywhere it appears.",
    image: "/assets/services/graphic-design.jpg",
    imageAlt:
      "Printed identity samples, business cards and a folded poster in brand yellow on a royal blue surface",
    seoTitle: "Graphic design, brand identity and print | AM Media and Web",
    seoDescription:
      "Brand identity, marketing and advertising design, print, packaging and digital graphics from AM Media and Web.",
    categories: [
      {
        name: "Brand identity",
        items: [
          "Logo design",
          "Complete brand identities",
          "Brand guidelines",
          "Visual identity systems",
          "Typography and colour systems",
        ],
      },
      {
        name: "Marketing and advertising design",
        items: [
          "Social media creatives",
          "Advertising design",
          "Campaign creatives",
          "Posters and flyers",
          "Brochures and promotional material",
        ],
      },
      {
        name: "Print and packaging",
        items: [
          "Packaging design",
          "Product labels",
          "Menus",
          "Business cards and stationery",
          "Catalogues and editorial layouts",
        ],
      },
      {
        name: "Digital graphics",
        items: [
          "Social media design",
          "YouTube thumbnails",
          "Presentation design",
          "Digital banners",
          "Website graphics and custom assets",
        ],
      },
    ],
  },
  {
    slug: "web-design",
    path: "/web-design",
    num: "02",
    name: "Web design and development",
    short: "Websites designed to turn visitors into customers",
    headline: "Your business deserves a better digital home.",
    description:
      "We design and build purposeful websites: clear enough to understand in seconds, crafted enough to be remembered, fast enough to be trusted.",
    image: "/assets/services/web-design.jpg",
    imageAlt:
      "A printed desktop layout sheet with rules and yellow blocks pinned to a royal blue tabletop",
    seoTitle: "Web design and development | AM Media and Web",
    seoDescription:
      "Custom website design and development, landing pages, portfolios, ecommerce, responsive builds and redesigns from AM Media and Web.",
    categories: [
      {
        name: "Design",
        items: [
          "Custom website design",
          "Landing pages",
          "Portfolio websites",
          "Responsive layouts",
          "Website redesigns",
        ],
      },
      {
        name: "Development",
        items: [
          "Website development",
          "Business websites",
          "Ecommerce websites",
          "Content structure and copy placement",
          "Performance and accessibility",
        ],
      },
      {
        name: "After launch",
        items: [
          "Maintenance and improvements",
          "New sections and pages",
          "Design system upkeep",
          "Search and metadata tuning",
        ],
      },
    ],
  },
  {
    slug: "video-content",
    path: "/video-content",
    num: "03",
    name: "Video and content",
    short: "Editing, post production and channel ready content",
    headline: "Make every frame count.",
    description:
      "We take footage you already have and shape it into work that holds attention: long form, short form, and everything your channel needs next. Editing and post production only, we do not shoot.",
    image: "/assets/services/video-content.jpg",
    imageAlt:
      "A curved strip of 35mm film negative with warm cinematic frames on a royal blue surface",
    seoTitle: "Video editing, post production and YouTube services | AM Media and Web",
    seoDescription:
      "Long form and short form video editing, reels and shorts, motion graphics, colour grading, subtitles and YouTube channel services from AM Media and Web.",
    categories: [
      {
        name: "Video editing",
        items: [
          "Long form video editing",
          "Short form video editing",
          "Reels and Shorts",
          "Promotional videos",
          "Social media videos",
          "Motion graphics and video enhancement",
        ],
      },
      {
        name: "YouTube services",
        items: [
          "YouTube video editing",
          "Thumbnail design",
          "Channel branding",
          "Content optimisation",
          "Channel growth strategy",
          "Content planning and improvement",
        ],
      },
      {
        name: "Post production",
        items: [
          "Visual transitions",
          "Colour correction and grading",
          "Audio enhancement",
          "Subtitles and captions",
          "Final polish and refinement",
        ],
      },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  discipline: "Graphic design" | "Web design" | "Video and content";
  kind: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "fold-atlas",
    title: "Fold Atlas",
    discipline: "Graphic design",
    kind: "Identity system",
    image: "/assets/work/fold-atlas.jpg",
    imageAlt:
      "A complete identity system laid out on a royal blue surface, with a geometric monogram sheet and yellow colour swatches",
    summary:
      "A demonstration identity for a paper and print studio: one geometric mark, one accent colour and a system strict enough to survive every surface.",
    challenge:
      "A paper studio needs an identity that reads at 12mm on a stamp and at three metres on a hoarding, without decorating itself.",
    approach:
      "We built the mark from a single repeating fold, then wrote the rules: one geometric monogram, one accent, four typographic levels, and a spacing grid that holds across stationery, print and screen.",
    deliverables: [
      "Primary and secondary monogram",
      "Identity guidelines",
      "Stationery system",
      "Colour and type specification",
      "Print and digital templates",
    ],
    outcome:
      "A demonstration set that shows how far one mark can travel before it needs help. The system holds at business card scale and at poster scale with no loss of tone.",
  },
  {
    slug: "northline-packaging",
    title: "Northline Pack",
    discipline: "Graphic design",
    kind: "Packaging and print",
    image: "/assets/work/northline-packaging.jpg",
    imageAlt:
      "An open kraft shipping box with a bright yellow printed interior and a die cut sticker seal",
    summary:
      "A demonstration packaging project where the unboxing is the campaign: a plain exterior, a bright interior, and nothing wasted on the outside.",
    challenge:
      "Shipping costs punish printed surface area, so every printed square has to earn its place.",
    approach:
      "We kept the exterior to one colour on uncoated board and put the whole identity inside: a full yellow interior, a die cut seal, and a single card that explains the product without a leaflet.",
    deliverables: [
      "Outer carton artwork",
      "Printed interior specification",
      "Die cut sticker seal",
      "Insert card",
      "Print ready production files",
    ],
    outcome:
      "A demonstration set built around one cheap, decisive idea rather than a costly printed exterior.",
  },
  {
    slug: "the-long-read",
    title: "The Long Read",
    discipline: "Web design",
    kind: "Editorial website",
    image: "/assets/work/the-long-read.jpg",
    imageAlt:
      "Two printed layout sheets showing a wide typographic editorial composition with a yellow block",
    summary:
      "A demonstration editorial website: long form reading designed on a strict grid, with type carrying the page instead of decoration.",
    challenge:
      "Long articles lose readers at the first wall of text, and most publishing layouts solve that with stock imagery rather than typography.",
    approach:
      "We designed the reading column first, then the furniture: a 66 character measure, one accent colour per section, and section breaks that reward scrolling without interrupting reading.",
    deliverables: [
      "Article template design",
      "Reading typography specification",
      "Responsive layout system",
      "Front end build",
      "Editorial component set",
    ],
    outcome:
      "A demonstration build that shows how reading rhythm, not decoration, keeps a long page moving.",
  },
  {
    slug: "field-notes",
    title: "Field Notes",
    discipline: "Video and content",
    kind: "Edit and post production",
    image: "/assets/work/field-notes.jpg",
    imageAlt:
      "Three framed cinematic stills lit by spotlights on a near black gallery wall",
    summary:
      "A demonstration post production package: existing footage re cut, graded and captioned into a channel format that holds the first three seconds.",
    challenge:
      "The footage was good, the edit was long, and the channel needed the same story in three lengths.",
    approach:
      "We rebuilt the story around a single opening beat, cut a long form version and two short cuts from the same timeline, then graded the set together so every version is recognisably from the same day.",
    deliverables: [
      "Long form edit",
      "Two short form cuts",
      "Colour grade",
      "Subtitle set",
      "Thumbnail concepts",
    ],
    outcome:
      "A demonstration package where one edit served three placements without re shooting anything.",
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Understand the idea",
    body: "We start with what you are actually trying to achieve, not with a moodboard.",
  },
  {
    num: "02",
    title: "Explore the direction",
    body: "Two or three distinct routes, each argued in plain language and shown in context.",
  },
  {
    num: "03",
    title: "Create with intention",
    body: "Everything is designed against a brief, a grid and a reason to exist.",
  },
  {
    num: "04",
    title: "Refine every detail",
    body: "Kerning, spacing, file naming, responsive behaviour, the last ten per cent.",
  },
  {
    num: "05",
    title: "Deliver the finished work",
    body: "Files you own, organised, documented and ready for whoever touches them next.",
  },
];

export const navLinks = [
  { label: "Services", href: "/#services", isMenu: true },
  { label: "Our work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
