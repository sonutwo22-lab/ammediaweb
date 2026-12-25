# AM Media and Web, design brief

## Design read
A multidisciplinary creative studio selling three concrete disciplines (graphic design, web
design and development, video and content) to businesses who want work that gets noticed.
Register: confident and editorial, closer to an art-directed print campaign than to a
software product. The visitor must recognise their own discipline within seconds, then be
seduced by craft.

## Concept spine
**One sheet, many forms.** A single sheet of yellow paper is the whole story: it folds into
a mark, a menu, a page, a frame. Every section is that sheet at a different stage of being
made. The studio is not three departments, it is one sheet folded three ways, which is
exactly what the business sells (one partner, three disciplines).

## Delivery tier
`cinema`. Animated website with the scroll-scrub film as the Tier-1 mechanic, plus a
horizontal work ledger and masked reveals. No WebGL, no custom cursor.

## Locked palette
User brand colours, overriding the default palette bans.

- Royal blue `#111B65`: the brand environment and the film's void.
- Brand yellow `#FCD203`: the sheet, the accent, interactive states, rules and highlights. One accent only.
- Warm ivory `#F4F0E7`: editorial grounds for the sections that must feel like paper.
- Near-black `#202020`: dramatic ground and body ink on ivory.
- Soft white `#FFFFFF`: ink on blue and on near-black.

**Ground rhythm (written rule, deliberate exception to the single-theme default because the
brief requires rhythm).** Grounds move blue, ivory, near-black, blue, in that order, once
each per page. Every ground carries only palette ink (blue and near-black grounds take
ivory and white ink, ivory ground takes blue and near-black ink). Yellow never sits on
ivory as text, only as rules and fills. No section may repeat the previous ground.

## Locked type
- Display: **Bricolage Grotesque** 700/800, tracking -0.03em, sentence case for statements, uppercase only for the two hero lines.
- Body and UI: **Archivo** 400/500/600, `max-w-[62ch]`, 1.6 leading.
- Labels, index numerals, tags: **JetBrains Mono** 400/500, uppercase, +0.16em.
- Editorial accent: **Newsreader** italic, used exactly twice on the site (one pull quote in About, one line in a project page). Justification: the studio's print work is editorial, and the serif is confined to quoted material, never inside a sans headline.
- Serif is never mixed into a display headline.

## Animation mode
Animation mode: animated-website

## Journey
- **Journey shape: single-shot.** ONE continuous 15s film, one generation call, one scrub
  timeline. The film is cut into six frame-exact chapters of the same continuous take so
  each statement lands at its own moment of the move. Seams are identical boundary frames,
  so the scrub stays continuous; nothing else is generated.
- **World grammar (byte identical in every prompt):** deep royal blue void `#111B65`
  darkening at the corners, one sculptural matte yellow paper form `#FCD203` with a visible
  fibrous surface, single warm key light from upper left raking the folds, cool blue rim
  separating form from ground, soft contact shadow, fine film grain, no horizon, no props,
  no text, no logos, no people.
- **Camera:** one unbroken slow dolly-out with a gentle orbit right, macro at the start,
  medium at the end, constant speed, locked exposure.
- **Journey chapters** (each also a semantic `<article>` in reading order):
  1. "We make ideas unignorable." Focal: the folded knot, close. Actions: the three service
     index rows. Tags: none.
  2. "Everything starts with an idea." Focal: the first fold opening. Tag: Idea.
  3. "We give that idea a visual identity." Focal: flat planes separating. Tags: Identity, Print, Packaging.
  4. "We build experiences people remember." Focal: planes standing into a structure. Tags: Web design, Development.
  5. "And bring stories to life." Focal: the form fanning into ribs. Tags: Editing, Post, YouTube.
  6. "One creative partner. Endless possibilities." Focal: the wide settled sculpture. Action: start a project.
- **Mobile framing:** focal form kept inside the centre safe area, 720p mobile encode,
  shorter chapter bands, copy bottom aligned, desktop composition never required.
- **Delivery budget:** desktop clips <= 32 MiB, mobile clips <= 16 MiB.

## Section plan (home)
1. Journey, six chapters over the film. Family: full-bleed pinned film with typographic overlay. Ground: blue. Anchor: type behemoth, copy left, index rows bottom.
2. Three doorways. Family: full-width stacked rows with framed preview and hover reveal. Ground: ivory. Anchor: top-left lead, image right, one row bleeding past the right edge.
3. Work ledger. Family: horizontal-scroll exhibition with oversized frames and a fixed caption rail. Ground: near-black. Anchor: image-as-canvas.
4. About and process. Family: asymmetric editorial split, numeral as structure, still-life bleeding off the right edge. Ground: ivory. Anchor: off-grid offset. This is the second-read moment.
5. Contact. Family: single-column enquiry, one question at a time. Ground: blue. Anchor: centered statement, oversized.
6. Footer. Blue, thin rules, mono sitemap.

Eyebrow budget: seven sections, so two mono-uppercase labels maximum (work ledger, contact).
Chapter kickers are sentence-case mono, not eyebrows. Tags carry no uppercase tracking.

## Asset plan
- Film: one 15s continuous take, 1080p desktop and 720p mobile encodes, six chapter cuts plus exact-frame posters. Chapter 1 poster doubles as the social card source.
- Service previews (3): printed matter on blue, a browser composition, a film-frame composition. All tactile, no screenshots of fake dashboards, no stock people.
- Project images (4): demonstration pieces, art directed, clearly labelled studio demonstrations.
- About still life (1): folded paper and printed samples on a blue ground.
- Section plates (2): a paper grain plate and a blue depth plate.
- Custom icon set (1 sheet): 8 glyphs, 2px stroke, yellow on blue.
- Logo: the supplied AM mark, extracted from the supplied file, never redrawn.
- OG card and favicon: from the launch branding run.
- Every generated asset is referenced; rejects live in `refs/`.

## CTA inventory (each its own component and interaction identity)
1. `StartProjectFold`: yellow block whose corner lifts and folds away on hover, arrow slides; used in nav and last chapter.
2. `ServiceIndexRow`: oversized row, mono number, yellow rule that sweeps, arrow that appears from behind the type.
3. `DoorwayRow`: full-width row with image reveal and count; hover lifts the frame and skews the number.
4. `WorkOpenBadge`: circular badge that fills yellow and rotates its arrow on hover.
5. `InlineRuleLink`: mono caps with an animated underline that outruns the cursor.
6. `EnquiryStepButton`: large selectable block, press state scales to 0.98 with a yellow fill wipe.
7. `SubmitBar`: wide yellow bar, fill progresses while submitting, resolves to a tick.
8. `EmailLink`: mono with a baseline that lifts to yellow.
9. `WhatsAppLink`: outlined ghost with a sliding dot, no third-party colour.
10. `BackToTop`: rotating arrow disc in the footer.

## Copy rules for this build
No em dashes. No client names, testimonials, results, awards, founding dates or team sizes.
Work is labelled as in-house demonstration pieces. Contact details are the supplied email
and phone only.
