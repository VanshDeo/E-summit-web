# KGC eSummit project memory

## Current direction

- Project: KGC college entrepreneurship summit website.
- Theme: **Apex of Audacity**.
- Visual character: fast, audacious, focused; night circuit resolving into a summit route.
- Palette provided by the user: Petronas Green `#00D2BE`, AMG Black `#231F20`, AMG White `#FFFFFF`. The white is reserved for the checkpoint spark in this prototype.
- User wants an automatic preloader: the track line traces to a checkpoint, a sample formula-style car speeds along it, and a white spark/light opens the hero.
- Keep car generic and unbranded; use the racing motif as a KGC design device.
- Signature detail is the same route/checkpoint language continuing from the preloader into later page sections.

## Current implementation

- Next.js App Router with React, TypeScript, Tailwind CSS 4 and Lenis.
- `components/preloader.tsx` animates an SVG route trace → formula-style car follows path → checkpoint impact spark → diagonal wipe → hero reveal.
- `components/lenis-provider.tsx` enables Lenis smooth scroll and skips it when reduced motion is preferred.
- `components/scroll-reveal.tsx` adds in-view variants; `components/route-progress.tsx` maps scroll position to the recurring route rail.
- `app/page.tsx` includes the theme hero, a summit statement and illustrative event-format cards with hover feedback.
- The format cards are examples. Event facts, date, venue and registration destination are not confirmed yet.

## Planned content structure

Preloader/hero → theme overview → events and competitions → speakers → schedule → verified summit facts → past edition/gallery and testimonials → sponsors/partners → venue/travel → FAQs/contact/final registration.

## Research already completed

- College summit references: [IIT Bombay](https://www.ecell.in/esummit/index.html), [IIT Kanpur](https://www.ecelliitk.org/esummit/), [IIT Roorkee](https://www.esummit.in/), [IIT Indore](https://esummit.iiti.ac.in/), [NIT Trichy](https://e-cellnitt.org/).
- Motion reference: [Lando Norris official website](https://landonorris.com/). Take inspiration from its racing-led entry, section journey and image/typography interactions; do not reuse its identity or assets.
- Implementation references: [GSAP DrawSVG](https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/), [MotionPath](https://gsap.com/docs/v3/Plugins/MotionPathPlugin/), [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), [SplitText](https://gsap.com/docs/v3/Plugins/SplitText/), [Spline](https://spline.design/web), [Aceternity UI](https://ui.aceternity.com/), [React Bits](https://www.reactbits.dev/get-started/introduction), and [Lenis](https://github.com/darkroomengineering/lenis).

## Stack and run

- Node.js 20.9+, Next.js App Router, React, TypeScript, Tailwind CSS 4 and Lenis.
- Install with `npm install`; start with `npm run dev`.
- Dependency installation stalled in this environment; no lockfile or usable `node_modules` was left behind.
- `README.md` contains the current site flow, research summary and component links.

## Design workflow notes

- Apply the linked Frontend Design guidance: make choices from the actual summit brief, use a distinct type/layout direction, respect reduced motion and visible keyboard focus, and self-critique the rendered result.
- Apply the linked Unslop guidance: keep the interface chrome quiet, put detail into the meaningful race/route moment, avoid generic glow/card decoration, and preserve the requested features and content order.
- Current prototype uses a restrained teal-on-black composition and one bright checkpoint moment. Later work should keep the route marker as the single recurring signature rather than scattering unrelated animation motifs.
- Attribution for the Unslop design-review approach: Damir Sokolovsky, [heydamir/unslop](https://github.com/heydamir/unslop), CC BY 4.0.
