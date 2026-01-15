# Animation Notes (GSAP + ScrollTrigger + Lenis)

This project recreates the interaction patterns from the Webflow reference using **Vue 2 (Options API)**, **SASS**, and **GSAP**.

## Section 1 — Scroll Toggle (plan / design / build)

- **Pinned** section: while the user scrolls, the section stays fixed in view.
- Scroll progress is divided into **3 steps**:
  1. plan
  2. design
  3. build
- On step change:
  - left copy updates (title + description)
  - right image/icon crossfades
  - header tabs update active underline
- Header tabs are intentionally scoped to Section 1 only.

Implementation: `src/components/section-1.vue`

## Section 2 — Zoom / Reveal

- **Pinned** section with 3 steps.
- For each step:
  - the **reveal box** resizes from **small → large** (width/height animation)
  - the active image crossfades inside the box
  - big word switches with a vertical **swipe up** (translate track)
  - counter format: `1—3`, positioned above the big word

Implementation: `src/components/section-2.vue`

## Smooth Scroll (Bonus) — Lenis integration

Lenis is optional but included for smoother scrolling.

- `lenis.on("scroll", ScrollTrigger.update)` keeps ScrollTrigger in sync.
- `gsap.ticker.add(...)` drives Lenis' RAF with GSAP's ticker.
- `gsap.ticker.lagSmoothing(0)` avoids timeline drift.

Implementation: `src/main.js`

> If you remove Lenis, also remove it from `package.json` and the setup in `src/main.js`.
