# KGC eSummit — Apex of Audacity

Next.js App Router concept for King George's College's entrepreneurship summit. It pairs an automatic race-line preloader with a sample hero, then carries the line into scroll progress, reveal motion and event-format cards.

## Run locally

Requires Node.js 20.9 or newer.

1. Install dependencies with `npm install`.
2. Start the app with `npm run dev`.
3. Open `http://localhost:3000`.

The project uses Next.js, React, TypeScript, Tailwind CSS 4 and Lenis. No external images or branded racing assets are required for the current concept.

Setup references: [Next.js App Router installation](https://nextjs.org/docs/app/getting-started/installation) and [Tailwind CSS with Next.js](https://tailwindcss.com/docs/installation/framework-guides/nextjs).

## Current prototype

- **Preloader:** Petronas-green route draws across an AMG-black screen; a generic formula-style car follows it to a checkpoint; the white spark lands at that checkpoint; a diagonal wipe opens the hero.
- **Hero:** “Apex of Audacity” theme, sample summit copy, route illustration and calls to action.
- **Scroll:** Lenis provides smooth wheel scrolling; the route-progress rail follows scroll position; the summit statement and format cards reveal as they enter view.
- **Hover:** registration actions lift/change surface, and format cards respond with a small lift, edge reveal and rule extension.
- **Accessibility:** reduced-motion preferences skip the automatic sequence and disable smooth scrolling; interactive links show keyboard focus.
- **Illustrative content:** format cards are examples only. Confirmed events, date, venue, registration destination and speaker details still need to be supplied.

## Design direction

- **Character:** fast, audacious, focused.
- **World:** a night circuit that resolves into a summit route.
- **Palette:** Petronas Green `#00D2BE`, AMG Black `#231F20`, AMG White `#FFFFFF` reserved for the checkpoint spark.
- **Signature detail:** one route line and checkpoint connect the entry sequence to the event journey.
- **Motion principle:** one orchestrated automatic opening; later movement is tied to scroll or user input.

## Planned website sections

1. **Preloader and hero** — route trace, car arrival, checkpoint spark, light wipe, theme, date/venue and registration action.
2. **Theme and summit overview** — what “Apex of Audacity” means and who the summit is for.
3. **Events and competitions** — formats, eligibility, deadlines, prizes and registration links.
4. **Speakers and guests** — confirmed speakers, roles and session details.
5. **Schedule** — day-by-day agenda with times and venues.
6. **Why attend / summit facts** — verified attendance, participating colleges, event counts and other useful facts.
7. **Past edition / gallery** — real photos, highlights and testimonials, if available.
8. **Sponsors and partners** — logos grouped by sponsorship tier.
9. **Venue and travel** — campus location, directions, accommodation and logistics.
10. **FAQs, contact and final registration** — common questions and a clear call to action.

## Research notes

The research suggests borrowing useful content structure and motion ideas while keeping KGC's own identity and assets:

- [E-Cell IIT Bombay](https://www.ecell.in/esummit/index.html) connects an edition-specific theme to the summit purpose.
- [E-Cell IIT Kanpur](https://www.ecelliitk.org/esummit/) combines a theme narrative with an overview and named initiatives.
- [E-Summit IIT Roorkee](https://www.esummit.in/) offers direct paths to events, speakers, sponsors, testimonials and FAQs.
- [E-Summit IIT Indore](https://esummit.iiti.ac.in/) uses a distinct edition concept, event cards and summit metrics.
- [E-Cell NIT Trichy](https://e-cellnitt.org/) describes the summit through competitions, workshops and guest sessions.
- [Lando Norris's official site](https://landonorris.com/) is the motion reference for a racing-led entry, section journey, layered imagery and kinetic text. Borrow its pacing and interaction ideas, not branded assets.

### Motion and component references

- [Lenis React integration](https://github.com/darkroomengineering/lenis/tree/main/packages/react) for smooth scrolling in React.
- [GSAP DrawSVG](https://gsap.com/docs/v3/Plugins/DrawSVGPlugin/) and [MotionPath](https://gsap.com/docs/v3/Plugins/MotionPathPlugin/) for future route and object animations.
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) and [SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) for scroll scenes and typography.
- [React Bits Animated Content](https://www.reactbits.dev/animations/animated-content) for scroll reveal inspiration; the current reveal uses a small local Intersection Observer component.
- [Spline for Web](https://spline.design/web) for optional interactive 3D assets.
- [Aceternity UI](https://ui.aceternity.com/) for component inspiration; adapt any selected component to the KGC palette.

## Design guidance credits

This prototype follows the [Frontend Design skill by Anthropic](https://github.com/anthropics/skills/tree/main/skills/frontend-design) and the design-review approach in [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop), used under CC BY 4.0. The visual direction and implementation here are specific to KGC eSummit.
