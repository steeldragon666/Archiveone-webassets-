# ArchiveOne Design System

A sovereign R&DTI evidence platform built for the one-strike era of Australian tax examination. The system supports a **broadcast-grade visual language** — closer to a newsroom or a Bloomberg terminal than to a typical SaaS dashboard. It is meant to *feel like a system of record*: timestamped, registered, immutable.

ArchiveOne is a product of **Omniscient AI Pty Ltd** (Mornington Peninsula). The brand sits at the intersection of forensic infrastructure and legal-grade evidence — confident, declarative, sparing with colour.

---

## Index

| File | Purpose |
|------|---------|
| `README.md` | This file — high-level brand, voice, visual foundations |
| `colors_and_type.css` | Design tokens (CSS custom properties) for colour, type, spacing, rules |
| `SKILL.md` | Cross-compatible Agent Skill spec for re-use |
| `preview/*.html` | Individual cards rendered in the Design System tab |
| `chrome.jsx` | Live broadcast chrome — brand mark, timestamp, scene markers, chain readout, Diamond bullet |
| `animations.jsx` | Stage / Sprite / easing primitives used by every video |
| `index.html` | **Video 1** — The ArchiveOne product flow (Capture → Stamp → Seal) |
| `Platform Explainer.html` | **Video 2** — Sovereignty, encryption, ownership, economics, founder offer |
| `Wizard Explainer.html` | **Video 3** — Workflow journey: FY25/26 ingest → FY26/27 mobile → compound |

---

## Brand Posture

ArchiveOne is for the era when *one missing record disallows the entire claim*. The visual identity has to read as **forensic, sovereign and durable** — not aspirational, not playful, not technology-fetishistic. Think:

- **Newsroom chrome:** persistent timestamps, scene markers, registration marks at the corners of every frame
- **Cryptographic seals:** chain blocks, hashes, sealed-by-design language
- **Confident understatement:** large serif declarations, sparing colour, no marketing froth

The tone is **declarative, sober, slightly literary** — a senior partner speaking, not a startup pitching.

---

## Content Fundamentals

### Voice

Declarative, sober, slightly literary. Short sentences. Earned drama. The writing acts like a system of record — it announces, it does not persuade.

- **"One missing record. An entire claim, *gone*."** — the cold open of Video 1
- **"Your client's file. Your client's *keys*."** — the cold open of Video 2
- **"Year one is the *deposit*. Year two pays *interest*."** — the cold open of Video 3
- **"Do you want to be the consultancy *without* the immutable evidence?"** — Video 3 rhetorical close

### Casing

- **Headlines** → sentence case in Fraunces serif. One thought per line; the *emphasis word* italicised in amber.
- **Mono labels** → ALL CAPS, wide tracking (`letter-spacing: 0.16em–0.22em`). E.g. `STAGE 02 · STAMP`, `CHAIN BLOCK`, `LIVE · 14:23:07 AEST`.
- **Body** → sentence case, Geist sans, fairly tight (`line-height: 1.5`).

### Tense and pronouns

Second-person ("your client", "your team", "your book"). Present tense. No hedging modal verbs. Where a future is promised, it is dated: *"From July 1, your team gets the app."*

### Drama

The brand earns one italic-amber word per headline. That word does the lifting — *gone*, *keys*, *compounds*, *without*, *coming*. Never two.

### Anti-patterns

- No emoji (except inside a phone-frame mock, as user content)
- No exclamation marks
- No "innovative", "powerful", "intelligent", "next-gen", "revolutionary"
- No bullet lists in cold opens or end cards — only in operational scenes
- No gradients used as decoration — gradients only carry meaning (e.g. depth-of-context curve)

---

## Visual Foundations

### Stage

Every output is composed inside a **1920 × 1080 stage** (16:9). The starter `animations.jsx` provides `<Stage>`, `<Sprite>`, easing, and a scrubber so any video can be authored as a timeline of sprites.

### Backdrop

A single dark ink wash with three quiet layers:

1. **Dotted graph grid** at 96px pitch, masked by a soft vignette, breathing in opacity at ~0.6Hz
2. **Amber wash** at the bottom edge — `radial-gradient(ellipse 50% 35% at 50% 100%, rgba(225,162,58,0.07), transparent 70%)`
3. **Registration marks** at all four corners (`CSRegistrationMarks` in `chrome.jsx`) — eight short bone-coloured strokes

Never replace the backdrop with imagery. The system reads through composition, not photography.

### Persistent chrome

Every scene carries (unless explicitly suppressed):

- **Top-left:** ArchiveOne word-mark + diamond glyph
- **Top-right:** rolling timestamp pill (`LIVE · 14:23:07.42 AEST · 2026.05.21`)
- **Bottom-left:** scene marker (`◆ STAGE 02 — STAMP`)
- **Bottom-right:** chain readout (`CHAIN BLOCK #00184_2A` + `EVIDENCE HASH 0x7f3a…c4e1▍`)

The chrome is the brand. It signals: this is a system of record, not a slide.

### Composition rules

- **Headline left, visual right.** Body-heavy compositions place the SceneHeader (eyebrow + serif title + lede) on the left at ~880px max width; the visualisation lives in the right ~760px column.
- **Full-bleed declarations.** Cold opens and end cards use 140–168px Fraunces at `letterSpacing: -0.035em`, two or three stacked lines.
- **Horizontal rules** are 1px amber at `opacity: 0.7`, 64px long; used as an eyebrow rule before mono labels.

### Borders, cards, shadow

- **Card border** — 1px at `rgba(240,235,226,0.22)` (token: `--rule-strong`)
- **Card surface** — `#131316` (token: `--ink-2`) on the `#0b0b0d` base
- **Card radius** — `4px`. Tight, document-like. Avoid pill-shaped cards entirely.
- **Card padding** — typically `24–36px`. Generous.
- **Shadow** — used sparingly, only on elevated cards (claim brief, seal). `0 30–40px 80–100px rgba(0,0,0,0.5–0.6)`. Never a coloured shadow except an **amber glow** on the seal (`box-shadow: 0 0 20px rgba(225,162,58,0.2)`) — meaning *just sealed*.

### Motion

- **Entry:** 14px upward translate + fade, `easeOutCubic`, ~0.5s. Staggered by index where a list appears.
- **Exit:** −10px translate + fade, `easeInCubic`, ~0.5s.
- **Always animate from a sub-50% confidence state** — never bouncy or springy except the title-card diamond burst (`easeOutBack`).
- **Hash settle:** values that imply cryptographic settlement animate through a 1.2s scrambled-hex stream before locking. (`settleHash` helper in scenes files.)
- **Chain blocks** scale in from `0.7` with `easeOutBack`, then dim from amber glow to flat amber over ~1.2s.
- **Timestamp digits** advance once per second; centisecond reads update every frame to convey "live".

### Hover / press

These are video-first compositions, so interactivity is minimal. Where prototype tweaks exist (Tweaks panel, etc.) follow this rule:

- **Hover** — bg shifts from `--ink-2` to `--ink-3`; border lifts to `--rule-strong`
- **Press** — scale `0.98`, no colour change

### Transparency / blur

Used only for **overlay strips** (e.g. capture-card stream on top of a photo phone). `background: rgba(19,19,22,0.85); backdrop-filter: blur(4px)`. Never for primary cards.

### Imagery

There is no stock photography in the system. When a "photo" is needed, it is rendered as a **whiteboard-pattern swatch** (`repeating-linear-gradient(135deg, #232026 0 8px, #1a181d 8px 16px)`) — a deliberate non-image. If real imagery is ever added it must be desaturated, warm-grained, and shot in landscape document framing.

### Layout density

Information-dense by default. The visual reference points are *broadcast bug strips*, *court exhibits*, *terminal HUDs*. Air comes from precise typography and consistent gutters (200px outer margins on the 1920px stage) — not from emptiness.

---

## Iconography

The system uses **almost no icons.** Where iconography appears, it is one of three types:

1. **The Diamond glyph** (`<Diamond>` in `chrome.jsx`) — a 45°-rotated square in amber, either filled or outline. This is the *only* recurring brand glyph. It functions as a bullet, a state indicator, and a registration mark. Sizes: 5–12px.
2. **Hand-drawn line glyphs** rendered inline in SVG, 1.4–1.6px stroke, no fill — used for the encryption envelope key, the seal lock, the ownership loupe. Each is hand-tuned per scene; there is no shared icon set.
3. **Registration crosshairs** at the four stage corners — pure typographic device.

**No icon font, no Lucide/Heroicons/Feather.** If a new icon is needed, draw it with a 1.4px stroke in SVG and store it next to the scene that uses it. If you reach for an icon library, you are probably reaching for the wrong solution — try a Diamond, a hairline rule, or a mono label first.

**No emoji** in product chrome. The camera emoji (`📷`) appears once, inside the mobile-app chat mock in Video 3, as *user-generated content*. Treat that as the rule: emoji is only ever a quoted artefact of the user, never of the system.

---

## Fonts

Three families, all variable, all from Google Fonts:

| Role | Family | Weights used | Notes |
|------|--------|--------------|-------|
| Display + headline | **Fraunces** | 300, 400, 500 | Variable; italic carries `"opsz" 144, "SOFT" 100` for the amber emphasis word |
| UI + body | **Geist** | 300, 400, 500, 600 | Tight, neutral, modern grotesque |
| Mono labels + hashes + timestamps | **JetBrains Mono** | 300, 400, 500 | Wide tracking for ALL-CAPS labels |

All three are open-source and load from Google Fonts at the head of every HTML file. No font files are bundled — if you need them offline, download the Fraunces variable, Geist variable, and JetBrains Mono variable distributions from Google Fonts.

---

## Caveats

- **Sovereignty / security claims** ("Cloud Act-immune", "IRAP-aligned", "FIPS 140-2 Level 3") are marketing-fidelity placeholders in the videos. Have your legal / infosec lead review before showing externally.
- **Pricing scenarios** in Video 2 are illustrative — confirm any worked example before quoting.
- **No real product UI** exists yet in this design system — the videos imply UI surfaces (mobile capture, claim wizard, advisor brief) but those are visual storyboards, not pixel-perfect production screens. A proper UI Kit pass is the natural next step.
