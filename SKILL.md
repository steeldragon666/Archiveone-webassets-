---
name: archiveone-design
description: Use this skill to generate well-branded interfaces, slides, animated videos and assets for ArchiveOne — a sovereign R&DTI evidence platform built for the Australian one-strike examination era. Contains the colour, type, motion and voice system, plus reusable broadcast chrome and animation primitives.
user-invocable: true
---

Read `README.md` first — it covers brand posture, content fundamentals, visual foundations and iconography. Then `colors_and_type.css` for the design tokens.

The system is video-first. The three reference outputs are:

- `index.html` — Video 1, the product flow (Capture → Stamp → Seal)
- `Platform Explainer.html` — Video 2, technical & commercial detail
- `Wizard Explainer.html` — Video 3, the FY25/26 → FY26/27 workflow journey

All three share two shared files you should reuse rather than rebuild:

- `chrome.jsx` — `<CSBackdrop>`, `<CSChrome>`, `<Diamond>`, plus the `cs*` colour constants and `f*` font constants. Anything visual at the "broadcast" layer lives here.
- `animations.jsx` — `<Stage>`, `<Sprite>`, `useTime`, `useSprite`, `Easing`, `clamp`, `interpolate`. Authoring primitives for any timeline-based output.

When working on production code, lift the tokens directly from `colors_and_type.css` and the chrome components from `chrome.jsx`. When working on throwaway prototypes, slides or one-off HTML artifacts, copy what you need and follow the system rules:

- One italic-amber emphasis word per headline. Never two.
- Mono labels are ALL CAPS with `letterSpacing: 0.18em–0.22em`.
- Persistent broadcast chrome on every scene (brand, timestamp, scene marker, chain readout).
- Backdrop is dotted-grid ink with an amber wash at the bottom and registration crosshairs in all four corners.
- The Diamond glyph is the only recurring icon.
- No emoji, no gradients used as decoration, no rounded-pill cards.

If the user invokes this skill without further guidance, ask what they want to build (slide deck? animated explainer? screen mock? one-pager?), then output well-branded HTML artifacts that conform to the system above.
