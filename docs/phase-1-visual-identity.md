# Meridio — Phase 1 (Batch 1.1): Visual Identity & Design System Specification

**Status:** Phase 1 Design Deliverable — Awaiting Visual Approval (Zero application code written)  
**Authoritative Brief:** [Meridio-Website-Content-and-Design-Brief.md](./Meridio-Website-Content-and-Design-Brief.md)  
**Companion Deliverable:** Batch 1.2 — Desktop/Mobile Wireframes & AI Concierge UX (`phase-1-wireframes-and-concierge-ux.md`)

---

## 1. Visual Identity Exploration: Direction A vs. Direction B

To evaluate Meridio’s visual identity with concrete imagery rather than abstract color swatches, both approved palette directions were explored on the exact same homepage hero, sticky header, capability strip, and Section 03 transition—using authentic fashion development artifacts (silhouette sketches, textile swatches, garment technical flats, and studio pattern/fitting imagery) and a temporary editorial `MERIDIO` wordmark.

> [!NOTE]
> All fashion imagery shown in these Phase 1 design explorations is illustrative concept artwork demonstrating art direction, layout proportions, and color harmony. In production, Meridio will use genuine studio photography/artifacts or explicitly labelled `"Studio concept — independently developed by Meridio."` material.

### Interactive Visual Comparison (Slide 1: Direction A · Slide 2: Direction B)

````carousel
![Direction A — Atelier Ecru / Deep Ink Charcoal / Editorial Terracotta](./assets/meridio_homepage_mockup_a_1795890065131.jpg)
<!-- slide -->
![Direction B — Raw Selvedge Navy / Atelier Ecru / Editorial Terracotta](./assets/meridio_color_b_navy_ecru_terracotta_1795890067868.jpg)
````

### Side-by-Side Creative Evaluation

| Criterion | Direction A: Atelier Ecru / Deep Ink / Terracotta | Direction B: Raw Selvedge Navy / Ecru / Terracotta |
| :--- | :--- | :--- |
| **Emotional Register** | Tactile, warm, contemporary atelier; feels like a Parisian/London creative studio working with raw linen, muslin, wool, and technical paper. | Crisp, tailored, structured; evokes bespoke menswear/womenswear tailoring, raw Japanese selvedge denim, and commercial precision. |
| **Dark Surface Character** | **Deep Ink Charcoal (`#161413`)** — rich espresso undertone that harmonizes naturally with warm skin tones, cream sketches, and neutral textiles. | **Raw Selvedge Navy (`#121824`)** — cool midnight-indigo depth that creates sharper contrast against warm terracotta and brass/camel textures. |
| **Interaction with Terracotta Accent** | Earthy, organic, cohesive (`#B84229` feels like kiln clay against espresso and linen). | High-energy editorial pop (`#C44B30` sits nearly complementary to midnight navy, making primary CTAs stand out slightly more sharply). |
| **Fashion Photography Versatility** | **Highest versatility:** Neutral deep charcoal never clashes with colorful seasonal collections (reds, greens, pastels, bright prints) when real studio work is added later. | **High versatility, slightly opinionated:** Looks exceptional with neutral, denim, earth, and tailoring palettes; slightly more chromatic with cool greens/purples. |
| **Distinction from Superside** | 100% distinct (zero forest green, zero electric lime, zero SaaS glow). | 100% distinct (zero forest green, zero electric lime, zero SaaS glow). |

> [!TIP]
> **Design Lead Recommendation:** **Direction A (Atelier Ecru / Deep Ink / Terracotta)** offers slightly stronger long-term versatility because Deep Ink Charcoal is color-neutral behind future multi-season fashion collections of any hue, while preserving tactile warmth. **Direction B (Raw Selvedge Navy / Ecru / Terracotta)** is a compelling alternative if you want a slightly crisper, more tailored contrast on dark bands. Because our token architecture abstracts `--surface-dark` and `--surface-dark-elevated`, you can select either Direction A or Direction B now with zero architectural impact.

---

## 2. Temporary Wordmark & Brand Mark Guidelines

Until Meridio’s approved final logo assets are supplied (Asset Register Item #1):

- **Primary Header & Footer Wordmark (Temporary):**
  - Typeset as **`MERIDIO`** in `Newsreader` Regular (`400`), uppercase, optical size display, letter-spacing `+0.14em`, `1.25rem` (`20px`) desktop / `1.125rem` (`18px`) mobile.
  - Warm Ecru (`#F6F3EE`) on dark bands; Deep Ink (`#161413`) or Raw Navy (`#121824`) on light bands.
  - Zero decorative icons or artificial swooshes so it swaps seamlessly into the official SVG wordmark when delivered.
- **Studio Monogram (AI Concierge & Favicon):**
  - Minimal circular badge (`32×32px`) with `1px` hairline border and centered serif `M` (`Newsreader 400`). Replaces any human avatar or chatbot icon inside the embedded Section 08b AI Concierge.

---

## 3. Complete Design Token System & WCAG 2.1 AA Contrast Matrix

### 3.1 Color Tokens (Shared Light Canvas + Direction A & B Dark Tokens)

| Semantic Token | Direction A (Atelier Ink) | Direction B (Selvedge Navy) | Usage |
| :--- | :--- | :--- | :--- |
| `--surface-light` | `#F6F3EE` (Atelier Ecru) | `#F6F3EE` (Atelier Ecru) | Primary light editorial canvas |
| `--surface-sand` | `#EDE7DD` (Pattern Paper) | `#ECE7DF` (Tailor Chalk) | Alternating warm light bands (Benefits, Concierge outer band, Connected Work, FAQ) |
| `--surface-elevated` | `#FAF8F5` (Pure Cotton) | `#FAF8F5` (Pure Cotton) | Concierge studio frame, Enquiry form surface, active tabs |
| `--surface-dark` | `#161413` (Deep Ink Charcoal) | `#121824` (Raw Selvedge Navy) | Primary dark bands (Hero, Studio Work, Working Standards, Ways to Work, Footer) |
| `--surface-dark-elevated` | `#221F1D` (Warm Umber) | `#1B2333` (Indigo Slate) | Elevated cards/tiles on dark surfaces |
| `--text-on-light` | `#161413` | `#121824` | Primary headings & body on light surfaces |
| `--text-on-light-muted` | `#57514B` | `#4E5564` | Secondary body copy, eyebrows, captions on light |
| `--text-on-dark` | `#F6F3EE` | `#F6F3EE` | Primary headings & body on dark surfaces |
| `--text-on-dark-muted` | `#B8B0A6` | `#B4BCC9` | Secondary copy, eyebrows, footer links on dark |
| `--accent-primary` | `#B84229` (Kiln Terracotta) | `#C44B30` (Editorial Terracotta) | Primary CTA button fill (`Let’s talk`, `Tell us what you’re working on`, `Send`), active borders |
| `--accent-primary-hover` | `#9E351F` | `#A93D25` | Hover/active state for primary CTAs |
| `--accent-on-dark-text` | `#E37B63` | `#EB836A` | Accent text/links directly on dark surfaces |
| `--accent-tint` | `#F4E4DE` (Terracotta Blush) | `#F5E5E0` (Terracotta Blush) | Highlighted **Meridio team** column background in Locked Comparison Table |
| `--border-light` | `#DDD5C9` | `#D9D4CB` | `1px` hairlines on light surfaces |
| `--border-dark` | `#2E2A27` | `#263042` | `1px` hairlines on dark surfaces |
| `--status-check` | `#2B5B44` (Deep Studio Pine) | `#2B5B44` (Deep Studio Pine) | Positive checkmarks (`✓`) and enquiry confirmation accent |
| `--status-error` | `#B42318` | `#B42318` | Form validation and failed-submission alerts |

### 3.2 WCAG 2.1 AA Contrast Verification

| Pairing | Contrast Ratio (Dir A) | Contrast Ratio (Dir B) | WCAG Grade |
| :--- | :---: | :---: | :---: |
| `--text-on-light` on `--surface-light` | **16.5 : 1** | **16.2 : 1** | AAA |
| `--text-on-light-muted` on `--surface-light` | **7.1 : 1** | **6.9 : 1** | AAA |
| `--text-on-dark` on `--surface-dark` | **16.5 : 1** | **16.2 : 1** | AAA |
| `--text-on-dark-muted` on `--surface-dark` | **8.4 : 1** | **9.1 : 1** | AAA |
| White (`#FFFFFF`) on `--accent-primary` | **5.4 : 1** | **4.8 : 1** | AA (Normal & Large) |
| `--accent-on-dark-text` on `--surface-dark` | **6.2 : 1** | **6.7 : 1** | AA (Normal & Large) |
| `--text-on-light` on `--accent-tint` (Comparison col) | **14.1 : 1** | **14.0 : 1** | AAA |

---

## 4. Typography System & Fluid Scale

### 4.1 Font Trio (Zero Licensing Friction via `next/font/google`)
1. **Editorial Display Serif — `Newsreader`** (`400`, `400 italic`, `500`): Used for selective italic phrase emphasis inside oversized headlines (e.g., *"You have a collection in mind. Let’s **make it happen.**"*), refined section numbers, and editorial quotes. Never overused on every single label or UI button.
2. **Primary UI & Body Sans — `Plus Jakarta Sans`** (`400`, `500`, `600`): Clean, warm geometric-humanist sans-serif powering primary headline stems, body copy, navigation, the locked comparison table, forms, and the LLM-style AI Concierge conversation thread.
3. **Technical Spec Mono — `IBM Plex Mono`** (`400`, `500`): Used sparingly for uppercase micro-eyebrows (`YOUR COLLECTION. OUR TEAM.`), process step numerals (`01`–`04`), coverage scores (`10/10`), and garment/tech-pack artifact annotations.

### 4.2 Fluid Typographic Scale

| Style Role | Font Family | Desktop (`1440px`) | Mobile (`390px`) | Fluid Formula | Line Height | Tracking |
| :--- | :--- | :---: | :---: | :--- | :---: | :---: |
| **Hero H1** | Plus Jakarta Sans 500 + Newsreader 400i | `72px` | `40px` | `clamp(2.5rem, 4.8vw, 4.5rem)` | `1.04` | `-0.025em` |
| **Section H2** | Plus Jakarta Sans 500 + Newsreader 400i | `52px` | `32px` | `clamp(2rem, 3.4vw, 3.25rem)` | `1.08` | `-0.02em` |
| **Card / Block H3** | Plus Jakarta Sans 600 | `24px` | `20px` | `clamp(1.25rem, 1.6vw, 1.5rem)` | `1.25` | `-0.015em` |
| **Body Lead** | Plus Jakarta Sans 400 | `20px` | `17px` | `clamp(1.0625rem, 1.3vw, 1.25rem)` | `1.55` | `-0.005em` |
| **Body Standard** | Plus Jakarta Sans 400 | `16px` | `16px` | `1rem` (max measure `62ch`) | `1.65` | `0` |
| **Micro-Eyebrow** | IBM Plex Mono 500 | `12px` | `11px` | `0.75rem` uppercase | `1.3` | `+0.14em` |
| **Artifact Caption / Meta** | IBM Plex Mono 400 | `13px` | `12px` | `0.8125rem` | `1.4` | `+0.02em` |

---

## 5. Layout Grid, Spacing, Hairlines & Surface Rhythm

- **Container & Columns:** Max content width `1360px` (`85rem`); horizontal gutter `clamp(1.25rem, 4vw, 3.5rem)`. 12-column CSS grid on desktop (`>= 1024px`, `24px` gap), 8-column tablet (`768px–1023px`), 4-column mobile (`< 768px`, `16px` gap).
- **Vertical Band Rhythm:** Standard editorial section padding `clamp(4.5rem, 8vw, 8.5rem)` top/bottom; compact strips (Capability Strip, Transition intro) `clamp(2rem, 3.5vw, 3rem)`.
- **Structural Separation (Zero SaaS Shadow Clutter):** Use crisp `1px solid` hairlines (`--border-light` / `--border-dark`) and deliberate dark/ecru/sand band cuts instead of heavy box-shadows or rounded card stacks.
- **Corner Radii:**
  - Fashion artifact photography & bento frames: `8px` (`--radius-artifact`)
  - Elevated panels (AI Concierge studio frame, Enquiry container): `12px` (`--radius-panel`)
  - Primary CTA buttons & prompt chips: `9999px` (`--radius-pill`) — crisp tactile contrast against `8px` architectural editorial frames
  - Form inputs: `8px` (`--radius-input`) with `2px solid --accent-primary` visible `:focus-visible` ring (`2px` offset)

---

## 6. Imagery & "Proof Without Testimonials" Art Direction

1. **Fashion Artifacts as Hero Proof:** Feature high-craft sketches, fabric/color exploration boards, readable tech-pack spec excerpts, fit-review markups, and redacted quote comparisons at generous, inspectable scale.
2. **External Caption Hygiene:** Never overlay noisy badges, gradient shadows, or marketing slogans on top of design work. Place titles and compact tags cleanly below each artifact frame.
3. **Mandatory Attribution Pill:** Every self-initiated concept project displays a quiet mono tag directly beneath its title: **`Studio concept — independently developed by Meridio.`**
4. **Honest Team Representation:** Real collective portraits, hands working on patterns/fabrics, and shared studio reviews—never individual founder hero spotlights, never stock agency smiles, and **never an inactive video play button** before `"A hello from Meridio"` is recorded.

---

## 7. Motion & Reduced-Motion Specification

| Interaction | Default Motion (`prefers-reduced-motion: no-preference`) | Reduced-Motion Alternative (`reduce`) |
| :--- | :--- | :--- |
| **Section Entry Reveal** | Subtle `opacity: 0 → 1` + `translateY(14px → 0)`, `480ms`, `cubic-bezier(0.22, 1, 0.36, 1)`, triggered once (`viewport={{ once: true, amount: 0.15 }}`). | Immediate static render (`opacity: 1`, `translateY: 0`). Content never depends on animation to be readable. |
| **Capability Strip (Section 02)** | Static centered line on desktop (`>= 1024px`); optional slow CSS marquee (`40s linear infinite`) on compact viewports with explicit Pause button. | Static wrapped/scrollable row; zero auto-movement. |
| **Artifact Hover States** | Image scales softly (`1.00 → 1.03`, `400ms ease-out`) inside overflow-hidden frame; hairline underline slides in on links. | Instant border/underline color shift; zero scale transform. |
| **FAQ Accordions & Nav Dropdowns** | Smooth `220ms` height/opacity transition via Radix + CSS. | Instant open/close state toggle. |
| **AI Concierge Streaming** | Smooth token-by-token text appearance + subtle pulsing cursor dot while generating. | Clean progressive chunk updates with static `"Generating response…"` text status. |
| **Scroll Behavior** | **Zero scroll hijacking.** Native browser scrolling everywhere; smooth anchor scrolling disabled under `reduce`. | Native instant anchor jumps. |

---

## 8. Content Management Assessment: MDX vs. Headless CMS

Per your Phase 0 decision (#5), here is the concrete evaluation of whether **Typed TS + Local MDX** is sufficient before introducing a CMS:

| Factor | Typed TS + Local MDX *(Recommended for Launch)* | Headless CMS (e.g., Sanity / Keystatic / Contentful) |
| :--- | :--- | :--- |
| **Copy Preservation & Governance** | **Superior.** Locked marketing copy (16 homepage sections, Launch/Grow/Scale, 10×4 comparison table, FAQ) lives in versioned TypeScript modules with automated Vitest drift checks—impossible to accidentally break via CMS WYSIWYG edits. | Requires strict schema locks and custom validation to prevent editors from altering locked copy or transposing the comparison table. |
| **Launch Readiness** | **Immediate (Zero extra services).** Journal articles, Our Work project stories, and Free Resources start as clean MDX files (`src/content/mdx/*`) with typed frontmatter (`title`, `date`, `category`, `isStudioConcept`, `published`). | Adds schema setup, auth/RBAC, webhook rebuilds, and external vendor dependency before Meridio even has a steady publishing cadence. |
| **Editorial Volume at Launch** | Brief confirms Journal and Free Resources are conditional on finished content and Our Work launches with curated studio stories—low initial publishing frequency (`< 2–4` posts/month). | Only pays off when non-technical editors publish weekly+ without developer involvement. |
| **Performance & Cost** | **Zero runtime API latency, \$0 monthly CMS fees**, instant static generation (`SSG`). | Additional hosting/CMS tier costs and webhook/revalidation complexity. |
| **Future Upgrade Path** | **Clean & Non-Disruptive:** Abstract all MDX reads behind a `src/lib/content-repository.ts` interface (`getWorkProjects()`, `getJournalPosts()`, `getResources()`). If non-technical team publishing grows post-launch, **Keystatic** (Git-based visual editor on top of the exact same MDX files) or **Sanity** drops in without touching a single UI component. | N/A |

**Verdict:** **MDX + Typed TS is strictly sufficient and preferable for launch.** Revisit a visual Git-backed editor (Keystatic) or Sanity only post-launch once editorial publishing exceeds ~4 articles/month by non-technical contributors.
