# E-Summit 2027 preloader

The first visit in a tab runs a 3.8-second GSAP timeline over the real homepage. The hero remains mounted behind the overlay. The car is drawn in grouped strokes, accelerates across the frame, reveals the event title, and hands off through a rising racing line as the existing hero enters.

## Setup and source

Run `npm install` and `npm run dev`. The original unbranded car is authored in `components/preloader-car.tsx`; `public/assets/preloader/f1-car.svg` is its standalone, replaceable SVG counterpart. The supplied `drawing.svg` is a storyboard with an embedded image, not a usable path-separated vehicle. No third-party car art or licensed fonts were used. The composition uses the site's existing display and body fonts and Petronas color.

To replace the car, provide an inline SVG with the same group class names (`construction-lines`, `chassis`, `rear-wing`, `sidepods`, `wheels`, `suspension`, `cockpit`, `halo`, `nose`, `front-wing`, `aerodynamic-details`, `highlights`) and update the JSX in `preloader-car.tsx`. Keep actual filled shapes filled; animate separate contour strokes or a mask. The public SVG is useful for art direction and handoff but the JSX is what the timeline animates.

## Timing and readiness

`components/preloader.config.ts` centralizes session and handoff settings. The master timeline in `components/preloader.tsx` labels initialization at 0, assembly at .55s, ignition at 1.8s, acceleration at 2.03s, title reveal at 2.22s, hero handoff at 2.9s, and completion at 3.8s. The hero font and inline hero art are the readiness gate. If they are still pending at the handoff, the timeline holds briefly; the hard ceiling is six seconds from initialization. The skip button and reduced-motion preference reveal the usable homepage immediately.

The full intro runs on every page reload. In development, add `?previewPreloader=1` to expose `window.__preloaderTimeline` in the console for `pause()` and `time(1.75)` inspection. This control is absent in production.

The visual direction follows the supplied storyboard and the project's motorsport palette. Design restraint draws on [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0). The scoped GSAP React lifecycle and labeled timeline follow the [official GSAP skills](https://github.com/greensock/gsap-skills) (MIT).
