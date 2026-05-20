# TransparencIA — Design System

> A single-file design spec. Read by humans, LLMs, and design tools.
> Keep this short, opinionated, and copyable. Inspired by [design.md](https://getdesign.md).

---

## 1. Identity

**TransparencIA** is a civic-tech publication. Tone: *editorial newspaper meets architectural blueprint*. Substantive, restrained, Mexican. Treats data as journalism — the page should feel like something a serious reader would respect, not a SaaS dashboard.

**One-line voice:** clear, measured, factual, never breathless. Headlines in serif italic for emphasis, body copy plain. Never use emoji in product surfaces.

**Don't ever:**
- Use stock-photo people, "isometric SaaS" illustrations, or 3D blobs.
- Use neon gradients, glassmorphism, or drop shadows beyond a soft ambient elevation.
- Center-align long body text.
- Use the word "platform" where "publication" or "tool" fits.

---

## 2. Color

The palette is intentionally narrow: one cream paper background, near-black ink, one cobalt accent, one terracotta secondary accent. Greys do the work.

| Token              | Hex        | Use                                                     |
|--------------------|------------|---------------------------------------------------------|
| `paper`            | `#f4f1ec`  | Page background. The "newsprint cream" — non-negotiable.|
| `paper-tint`       | `#efebe3`  | UI chrome (browser frames, cards on paper).             |
| `ink`              | `#0f172a`  | Headings, primary text on paper.                        |
| `ink-soft`         | `#1a202c`  | Body text default.                                      |
| `ink-mute`         | `#475569`  | Secondary body text.                                    |
| `ink-faint`        | `#64748b`  | Captions, meta.                                         |
| `ink-ghost`        | `#94a3b8`  | Tick marks, monospace labels, deep secondary.           |
| `rule`             | `#cbd5e1`  | Borders, dividers.                                      |
| `cobalt`           | `#0f3bd6`  | Brand accent. Links, kickers, the "01 — Section" tag.   |
| `cobalt-soft`      | `#3b82f6`  | Interactive states, slider thumbs.                      |
| `cobalt-haze`      | `#dbe4f7`  | Hero halos, large soft fills.                           |
| `terracotta`       | `#e07a3c`  | *Sparingly.* Second accent in compositions only.        |
| `paper-canvas`     | `#0F172A`  | Dark mode / map / graph canvas background.              |

**Rules of use**
- One cobalt accent per viewport. If you're tempted to add a second, it should be the kicker tag and that's it.
- Terracotta appears as a small square / dot in compositions next to cobalt. Never as a fill on text or buttons.
- Never put `cobalt` on `paper-tint` — too close in chroma. Use `paper` instead.
- Dark surfaces (graph/map canvases) use `#0F172A` — never pure black.

---

## 3. Typography

Two faces. One serif for editorial weight, one sans for everything else. A mono is used for tick labels and section numbers.

| Role          | Family                | Notes                                                      |
|---------------|-----------------------|------------------------------------------------------------|
| Serif display | **Playfair Display**  | H1/H2 only. Use *italic* for the emphasised word in a title. |
| Sans          | **Inter**             | Body, UI, captions, navigation. `-webkit-font-smoothing: antialiased`. |
| Mono          | system mono (`ui-monospace`) | Section numbers, tick labels, timeline rulers, URL chrome. |

**Scale (paper context)**
- Display H1: `font-serif text-5xl md:text-7xl leading-[1.05] tracking-tight`
- Section H2: `font-serif text-4xl md:text-5xl leading-[1.05] tracking-tight`
- Body lede: `text-lg leading-relaxed text-[ink-mute]`
- Body: `text-base leading-relaxed`
- Kicker / eyebrow: `font-mono text-[10px] tracking-[0.3em] uppercase text-cobalt`
- Caption: `text-xs text-ink-faint`
- Tick label: `font-mono text-[10px] tracking-widest text-ink-ghost`

**Editorial idioms**
- Section headers are numbered: `01 — Proyectos`. Number is mono. Em-dash. Title in serif.
- Within a serif title, one word may be italicised AND set in `cobalt`: *Tu mapa de* **actores** *y temas.*
- Sans-serif uppercase tracking-wide for tags and labels (`tracking-[0.25em]`).
- Vertical text in sidebars: `writing-mode: vertical-rl; transform: rotate(180deg);` — mono, ghost-grey.

---

## 4. Layout & spacing

- **Grid:** 12-col, `max-w-7xl`, `px-6 lg:px-12`. Generous gutters (`gap-10 lg:gap-16`).
- **Section rhythm:** `py-24 lg:py-32`, separated by a single hairline border `border-t border-black/5`.
- **Feature pattern:** copy in `lg:col-span-5`, visual in `lg:col-span-7`. Alternates with `reverse` to set columns to `lg:order-1` / `lg:order-2`.
- **Vertical rhythm inside copy:** kicker → 5px → H2 → 24px → body → 32px → CTA.
- **Hero:** copy on left (5/12), composition on right (7/12 or 5/6 aspect on mobile, square on lg).
- **Cards on paper:** white fill, `border border-black/10`, subtle shadow `shadow-[0_24px_48px_-24px_rgba(15,23,42,0.18)]`. **No rounded corners on the outer frame** (we lean editorial, not consumer).
- **Inside-frame UI** (e.g. inside a browser-frame visual): rounded corners are fine, dark background `#0F172A`, controls floating top-right.

---

## 5. Visual motifs

These are the recurring graphic devices. Use sparingly — one or two per composition.

- **Architectural grid.** Faint 44px square grid lines at `rgba(15,23,42,0.04)` over hero / feature backgrounds. Like graph paper.
- **Plus marks.** Small SVG crosses (10×10) at `rgba(15,23,42,0.25)`, scattered as registration marks. Animate with a slow staggered blink (`opacity 0.25 → 0.9`, 4s).
- **Dot patterns.** Radial-gradient dots, 10px spacing, used as small fills in corners. Slow opacity pulse.
- **Accent squares.** Solid `cobalt` and `terracotta` squares, 22–26px, drifting on a 9–11s loop (translate ±10px). Always paired (one cobalt, one terracotta). Never animated together — different durations.
- **Tick numbers.** Two-digit mono labels (`01`, `02`) at the edge of a composition, ghost-grey, marking points of interest.
- **Month timeline.** A horizontal mono ruler along the bottom of hero compositions: `ENE FEB MAR …` with a single cobalt dot above the current month.
- **Vertical sidebar tags.** Rotated mono text running up the left edge of feature sections.
- **Radial mask.** Hero photos faded into the page via `mask-image: radial-gradient(ellipse 45% 65% at 70% 60%, black 60%, transparent 100%)`. Never hard-cropped.
- **Browser frame.** Mock browser chrome around screenshots / live embeds: `paper-tint` bar with three dots (`bg-black/10`), centered mono URL (`tracking-widest text-ink-ghost`), no rounded outer corners.

Animations all respect `prefers-reduced-motion: reduce`.

---

## 6. Components

### 6.1 Section header

```
01 — Proyectos                    ← font-mono, tracking-[0.3em], uppercase, cobalt
Tu mapa de actores y temas.       ← font-serif, italicise "actores", cobalt on italic
Crea proyectos para seguir…       ← text-lg, text-ink-mute, max-w-xl
CREAR PROYECTO  →                 ← uppercase, tracking-[0.25em], underlined, cobalt
```

### 6.2 Feature visual frame

Browser-chrome frame around a live embed or screenshot. Three dot icons, centered URL bar, 16:10 inner aspect, `#0F172A` canvas, optional white overlay card pinned top-left for live stats.

### 6.3 Stat column

Used in hero metric strips. Cobalt icon → serif number (`text-4xl`) → mono uppercase label (`text-[11px] tracking-[0.2em] cobalt`) → small caption (`text-xs text-ink-faint`). Optional live-indicator: pulsing cobalt dot + tiny uppercase rate.

### 6.4 Live indicator

`inline-flex items-center gap-1.5` → `w-1.5 h-1.5 rounded-full bg-cobalt animate-pulse` → uppercase mono text.

### 6.5 Buttons

- **Primary link/CTA:** text + arrow, uppercase, `tracking-[0.25em]`, cobalt, with a 1px cobalt underline. On hover the arrow gap widens (`gap-2 → gap-3`).
- **Real buttons** are rare. When needed: cobalt fill, white text, no rounded corners, uppercase tracking-wide.

### 6.6 Cards

White fill on `paper-tint` borders. Editorial — no gradient, no glow. Optional hairline divider inside (`bg-cobalt h-px w-8`) under a title.

---

## 7. Image style

We use **two distinct illustration registers**. Don't mix them.

### 7.1 Register A — *Graphite landmarks*

Used for hero photos and feature beds (Palacio Nacional, Ángel de la Independencia, Chichén Itzá).

- Hand-drawn pencil / graphite renderings of real Mexican civic landmarks.
- Tight architectural linework, light cross-hatching, restrained shading.
- Monochromatic grey-on-white, sometimes warm sepia overlay.
- **Transparent or near-white background.** Subject sits as if on tracing paper.
- Small scattered accent marks (tiny cobalt or terracotta squares) in the negative space — registration marks, not decoration.
- The subject occupies roughly 60–70% of the frame; lots of breathing room.
- Faded radial mask applied in layout (not baked into the asset) so the image blends into `paper`.

**Prompt template for LLM image generation (Register A):**

```
A detailed hand-drawn graphite pencil sketch of {SUBJECT — a Mexican civic landmark,
e.g. "the Monumento a la Revolución, Mexico City"}. Architectural precision, light
cross-hatching, restrained tonal shading, monochromatic grey on white background.
Transparent / pure white background. Subject centered with generous negative space.
Subtle warm sepia tint. Small registration marks (cobalt blue and terracotta orange
squares, ~8px) scattered sparsely in the negative space. Editorial, civic, serious
— like a 19th-century engraving redrawn for a newspaper. No color in the subject
itself. No people. No text. Approx 1600×1200, transparent PNG.
```

**Subjects we treat as canon:** Palacio Nacional, Ángel de la Independencia, El Castillo (Chichén Itzá), Palacio de Bellas Artes, Monumento a la Revolución, Catedral Metropolitana, Templo Mayor, Cámara de Diputados (San Lázaro), Cámara de Senadores, Suprema Corte de Justicia.

### 7.2 Register B — *Editorial ink*

Used for the atproto / lexicons / federation pages — anywhere we're talking about open standards, protocols, decentralisation.

- Bold ink line illustration, high contrast black on white.
- Whimsical/mythical character (the "goose pilgrim" is our canonical example — a goose dressed as a cartographer-pilgrim carrying an `@`-symbol jug).
- Heavy hatching, ink-pen energy, woodcut-adjacent.
- Allegorical: characters represent something (open protocols, federation, civic memory).

**Prompt template for LLM image generation (Register B):**

```
A bold black-ink editorial illustration in the style of a New Yorker spot drawing
or a 17th-century woodcut. A {CHARACTER — animal or figure} dressed as a {ROLE
— pilgrim, cartographer, archivist, town crier} carrying {SYMBOL — e.g. a jug
labelled with @, a scroll, a quill}. High contrast, heavy cross-hatching, expressive
line weight, no greyscale fills — pure black on white. Allegorical, slightly absurd,
serious in execution. White background. No color. No text inside the image.
```

### 7.3 What we never use

- Photography of real people in product surfaces.
- Stock illustrations, isometric office scenes, 3D blobs.
- AI-generated photoreal landmarks (they should look hand-drawn).
- Color illustrations with more than two accent colors.
- Anything with a watermark, signature, or stock-site provenance.

---

## 8. Voice

- **Spanish first**, English second. Both with the same restraint.
- Use *italics* in serif headlines for the emphasised word — usually the noun.
- "TransparencIA" is spelled with the "IA" capitalised — it's a pun (transparencia + IA). Don't break it across lines.
- Verbs are active. "Visualiza", "Crea", "Sigue". Not "puedes visualizar".
- Numbers are formatted with locale separators (`es-MX` / `en-US`).
- Section CTAs are 2–4 words, uppercase: `CREAR PROYECTO`, `EXPLORAR MAPA`.
- Avoid: "powered by", "platform", "solution", "experience", "journey".

---

## 9. Live data idiom

When a visual is live (network graph, globe, DOF heatmap, congress composition):
- Wrap it in a browser frame so the reader knows it's *the actual product*.
- Pin a small white overlay card top-left or top-right with one live KPI.
- Show a pulsing cobalt dot + "TIEMPO REAL" / "LIVE" mono label.
- Don't hide controls behind hover — surface zoom/scrub controls floating on the canvas.

---

## 10. Adapting this for your project

The structure of this file (`identity → color → type → layout → motifs → components → imagery → voice`) is the part to copy. The *values* are TransparencIA's; swap them.

A LLM consuming this file should:
1. Treat §2 as the **only legal colors** unless told otherwise.
2. Treat §3 as the **only typefaces** unless told otherwise.
3. Use §5 motifs liberally in compositions, sparingly inside content.
4. When asked to generate or describe an image, use the §7 prompts as the seed.
5. When in doubt, choose the *quieter* option.

---

*Last reviewed: 2026-05-19.*
