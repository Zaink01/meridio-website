# Meridio — Phase 0: Product Analysis, Creative Direction & Technical Architecture Blueprint

**Status:** Planning-only blueprint (Phase 0 complete — awaiting approval before Phase 1)  
**Authoritative Source:** [Meridio-Website-Content-and-Design-Brief.md](./Meridio-Website-Content-and-Design-Brief.md) (28 November 2026)  
**Visual Reference Inspected:** `https://www.superside.com/` (live desktop `1440×900` and mobile `390×844` audit)

> [!IMPORTANT]
> **Classification Legend Used Throughout This Blueprint**
> - **[Brief-Backed]** — Explicitly mandated or defined by the supplied Meridio brief.
> - **[Recommendation]** — Architectural, UX, or visual direction proposed by the engineering/design lead.
> - **[Assumption]** — Working assumption made in the absence of finalized business inputs; must be validated before launch.
> - **[Business Decision Required]** — Unresolved commercial, operational, or legal confirmation required from Meridio stakeholders.

---

## 1. Executive Summary

Meridio is a greenfield web platform for a fashion collection development and creative consultancy positioned as **"a dedicated team to develop your collection, whether we’re your first team or working alongside the one you have."** [Brief-Backed]

This Phase 0 blueprint establishes the complete product, design, content-governance, and technical foundation before a single line of application code is written:

1. **Content & Editorial Fidelity First:** Every approved headline, 16-section homepage sequence, Launch/Grow/Scale service structure, locked 10×4 comparison table, 10-question FAQ, and 5-field enquiry flow from the brief is preserved intact, with strict safeguards against fabricated proof, unverified claims, or silent copy drift. [Brief-Backed]
2. **Superside-Quality Editorial Execution, Distinctly Meridio Identity:** We translate Superside’s strongest UX principles—bold dark/light band rhythm, asymmetric storytelling, expressive display serif + crisp sans typography, artifact-forward proof, and adaptive CTAs—into an original **fashion-atelier visual identity** grounded in tactile ecru/linen surfaces, deep ink charcoal, and editorial terracotta, never copying Superside’s forest-green/lime brand identity or SaaS metaphors. [Recommendation]
3. **Embedded LLM-Style AI Concierge (Zero Floating Bubbles):** Designed as a full-width, scroll-native editorial studio desk section placed at the exact midpoint of the homepage (**between Section 08 and Section 09**, preserving all 16 approved sections) and mirrored contextually on Launch, Grow, and Scale pages. Built behind a provider-agnostic adapter with controlled mock conversations through Phase 6 and live server-side streaming integration deferred to Phase 7. [Recommendation]
4. **Right-Sized, Zero-Bloat Greenfield Architecture:** **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Motion + Radix UI headless primitives + Lucide Icons**, managed with **Bun**, using typed TypeScript modules for locked marketing copy and **MDX** for Journal/Work/Resources. **No database and no Supabase at launch.** [Recommendation]
5. **Strict Integration Boundaries:** Live LLM integration is strictly deferred to **Phase 7**; **Zoho CRM / Zoho Forms** integration is strictly deferred to **Phase 8** behind a clean server-side submission interface. [Brief-Backed / Project Mandate]

---

## 2. Full Brief Analysis

Analysis of all 827 lines of [Meridio-Website-Content-and-Design-Brief.md](./Meridio-Website-Content-and-Design-Brief.md):

### 2.1 Brand Positioning & Voice [Brief-Backed]
- **Core Statement:** *"A dedicated team to develop your collection, whether we’re your first team or working alongside the one you have."*
- **Collective Identity:** Always speak as **Meridio, we, and our team**; address the visitor as **you and your brand**. No founder spotlight, no individual-name headline, no personal portfolio framing.
- **Tone:** Warm, direct, specific, and practical. Short headlines with useful explanations rooted in actual fashion work (sample feedback, fit reviews, quote comparisons, approvals, supplier follow-up). Zero software/SaaS jargon and zero empty corporate superlatives.
- **Commercial Boundaries:**
  - Keep product categories broad (appear only in project tags/examples, never as hard business limits).
  - Keep production geography open—**never** ask for a preferred production country in the first enquiry.
  - Pricing is scoped after understanding the brief; never publish unapproved fee bands, package limits, or "best value" tiers.
  - **Launch, Grow, and Scale** represent different brand stages/needs with equal care, clarity, and accountability—never a feature-gated pricing ladder.

### 2.2 Target Audiences & Dual Entry Model [Brief-Backed]
| Segment | Brand Situation | Primary Needs | Destination |
| :--- | :--- | :--- | :--- |
| **Launch** | First-time founders or new labels starting from references/ideas | Direction, range planning, design, tech packs, sampling, sourcing, production prep | `/launch` |
| **Grow** | Established brands whose internal team is stretched thin | Extra creative/technical hands, seasonal market intelligence, fit reviews, supplier follow-up | `/grow` |
| **Scale** | Multi-collection brands juggling overlapping styles, suppliers, and deadlines | Calendar mapping, cross-collection coordination, quality follow-up, delivery visibility | `/scale` |
| **Suppliers (Separate)** | Factories and manufacturing partners wanting to join Meridio's network | Separate partner application, kept completely distinct from buyer enquiry | `/become-a-partner` |

### 2.3 Primary Conversion Journey [Brief-Backed]
`Understand the dedicated team model` → `See real work, proof & standards` → `Understand process & stage fit (Launch / Grow / Scale)` → `Clarify questions (AI Concierge / FAQ)` → `Submit 5-field Collection Enquiry` → `Scope & fee conversation via email`

- All primary buyer CTAs route to the same working enquiry experience (inline Section 15 on Home or `/contact`), automatically carrying over selected `Launch`, `Grow`, or `Scale` context into `"Where are you right now?"` while remaining editable. [Brief-Backed]
- Optional WhatsApp follow-up may only appear if explicitly configured; a redirect alone never counts as a saved enquiry. [Brief-Backed / Business Decision Required]

### 2.4 Core Capabilities & Services [Brief-Backed]
1. **Market Intelligence & Creative Strategy:** Market data, buying patterns, competitor analysis, trend analysis, and forecasting translated into range, silhouette, color, and price-point decisions (never implying forecasts guarantee sales).
2. **Collection Design:** Cohesive shapes, colors, fabrics, trims, and details ready to review and refine.
3. **Technical Development & Sampling:** Tech packs, pattern development, graphics, **virtual sampling / CLO 3D** *(strictly gated until operational capability & real examples are confirmed)*, and physical fit reviews.
4. **Sourcing:** Comparing supplier capability, quotes, MOQs/quantities, lead times, and compliance/sustainability evidence.
5. **Production Coordination & Operations:** Tracking approvals, coordinating quality checks against approved samples, and monitoring delivery to flag delays early.

### 2.5 Key Differentiators & "Proof Without Testimonials" [Brief-Backed]
Because Meridio must **not** fabricate client logos, testimonials, ratings, or outcome statistics, credibility is carried entirely through **tangible studio artifacts**:
- A market insight linked directly to a range/design decision.
- A readable tech-pack excerpt showing actionable construction details.
- A sample review showing the issue, fit feedback, and next revision.
- A redacted sourcing/quote comparison.
- A documented partner assessment showing what evidence was checked (and what gaps were flagged).

### 2.6 Critical Brief Directives & Nuances Captured
- **Section 9 Copy Options (Lines 780–827):** The brief provides 1 recommended headline/subheading pair (*"A creative point of view. A commercial reason behind it."*) plus 4 alternatives to expand the market-intelligence service inside **Section 05 — Services** (explicitly **not** five consecutive homepage sections). It also provides an *"Introducing the wider team"* block + 6 capability bullets to place inside **Section 03** *or* **Section 11** without duplicating in both. [Brief-Backed / Business Decision Required on final copy selection]
- **Locked Comparison Table (Lines 217–232 & 754):** Exact 10 rows × 4 columns, ticks/crosses, scores (`10/10`, `4/10`, `6/10`, `4/10`), and `What to weigh` caveats are **locked**. Must be rendered verbatim (never transposed) and flagged for pre-launch commercial substantiation (specifically including review of the Meridio caveat referencing *"a standalone task may only need one specialist"*). [Brief-Backed / Business Decision Required]
- **Conditional Content Rules:**
  - **Virtual sampling:** Include in Capability Strip (Section 02) and present as operational *only* once real examples and capability are confirmed.
  - **Studio video (Section 11):** Show a real team photograph until the captioned video is recorded—**never** display an inactive play button.
  - **Resources preview (Section 13):** Omit on the homepage if no finished Journal articles or downloadable templates exist at launch.
  - **Self-initiated projects:** Must carry the exact label: **"Studio concept — independently developed by Meridio."**

---

## 3. Sitemap and Page Inventory

### 3.1 Top Navigation Architecture [Brief-Backed]
Compact sticky header with Meridio wordmark on left, 5 navigation items in center/right, and 1 visually distinct enquiry CTA button (`Let’s talk`). **No login button. No public pricing link.**

| Nav Label | Type | Destinations |
| :--- | :--- | :--- |
| **Services** | Dropdown | Market intelligence (`/#service-intelligence`), Collection design (`/#service-design`), Technical development & sampling (`/#service-sampling`), Sourcing & production support (`/#service-sourcing`) |
| **Ways to work** | Dropdown | Launch (`/launch`), Grow (`/grow`), Scale (`/scale`) |
| **Our work** | Direct link | Studio work index (`/work`) |
| **Why Meridio** | Dropdown | How we work (`/#how-it-works`), Meet the team (`/about`), Working standards (`/#working-standards`) |
| **Resources** | Dropdown | Journal (`/journal`), Free resources & tools (`/resources`) |
| **Let’s talk** | Primary CTA button | Collection enquiry (`/contact`, or smooth-scroll to `#enquiry` when already on Home) |

### 3.2 Complete Route Inventory [Brief-Backed + Recommendation]
| # | Page | Route | Launch Priority | Content Source | AI Concierge? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Home** | `/` | Launch Core | Typed TS copy modules | **Yes** (Midpoint: between 08 & 09) |
| 2 | **Launch** | `/launch` | Launch Core | Typed TS copy modules | **Yes** (Launch-context) |
| 3 | **Grow** | `/grow` | Launch Core | Typed TS copy modules | **Yes** (Grow-context) |
| 4 | **Scale** | `/scale` | Launch Core | Typed TS copy modules | **Yes** (Scale-context) |
| 5 | **Our Work** | `/work` | Launch Core | MDX project entries | Optional (Evaluate Phase 1) |
| 6 | **Project Story** | `/work/[slug]` | Launch Core *(when genuine assets exist)* | MDX (`Brief / Direction / Design decisions / Development / What we learned`) | No (keep story uninterrupted) |
| 7 | **About Us** | `/about` | Launch Core | Typed TS copy modules | No |
| 8 | **Manufacturing Network** | `/manufacturing-network` | Launch Core | Typed TS copy modules | Optional (Sourcing-context, evaluate Phase 1) |
| 9 | **Journal Index & Article** | `/journal`, `/journal/[slug]` | Conditional *(publish only with finished articles)* | MDX (`Market notes`, `Design & development`, `Sourcing & production`) | No |
| 10 | **Free Resources** | `/resources` | Conditional *(publish only with finished assets)* | MDX + downloadable files | No |
| 11 | **Contact / Enquiry** | `/contact` | Launch Core | Typed TS + Enquiry Form | No (avoid competing with form) |
| 12 | **Become a Partner** | `/become-a-partner` | Launch Core (Footer-only link) | Separate Supplier Form | No (buyer concierge only) |
| 13 | **Privacy Policy** | `/privacy` | Launch Mandatory (Legal) | Approved Legal MDX | No |
| 14 | **Terms** | `/terms` | Launch Mandatory (Legal) | Approved Legal MDX | No |

> [!NOTE]
> **Thin-Page Prevention [Brief-Backed]:** `Services` and `How it works` route to homepage anchors at launch rather than creating thin standalone pages. Footer organizes links into four groups: **Work with us** (Launch, Grow, Scale, Contact), **Explore** (Our work, About us, Manufacturing network), **Resources** (Journal, Free resources), and **Company** (Become a partner, Privacy, Terms).

---

## 4. Homepage Section Analysis (Exact 16-Section Sequence + Concierge)

All 16 sections from the brief are preserved in exact sequence. The embedded AI Concierge is proposed as **Section 08b** without removing, merging, or displacing any approved section.

| Seq | Section | Approved Eyebrow / Heading | Recommended Surface & Layout Composition | Key Content & Governance Constraints |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **Hero & Visual Showcase** | `YOUR COLLECTION. OUR TEAM.` / *"You have a collection in mind. Let’s make it happen."* | **Dark Ink surface.** Asymmetric 2-column desktop split: oversized editorial H1, concise body, primary CTA (`Tell us what you’re working on`), secondary link (`See how we work`), and small supporting line on left; curated multi-column vertical/staggered editorial artifact showcase on right, extending into a full-bleed horizontal artifact reel below the fold. | Real studio artifacts or clearly labelled concepts only. Never substitute logo walls or stock portraits. |
| **02** | **Capability Strip** | *(No heading — single quiet horizontal bar)* | **Light Ecru band** with hairline top/bottom borders. Clean centered typographic strip (optional slow marquee on small viewports with pause & reduced-motion support). | Exact labels: `Market intelligence · Collection design · [Virtual sampling*] · Technical development · Sourcing · Production coordination`. *Gate Virtual sampling behind operational confirmation flag.* |
| **03** | **Dedicated Team Proposition** | `MEET YOUR EXTENDED TEAM` / *"More hands. Fewer handovers."* | **Light Ecru surface.** Editorial 60/40 split: large typographic statement + dual-mode callout (`Starting from scratch` vs `Already have a team`) + CTA (`Find your way to work with us`) paired with a refined studio pod role composition (Designers · Merchandising Support · Design Lead). | Collective voice only. Equally clear for first-team and extended-team buyers. |
| **04** | **Working Benefits** | `AROUND YOUR COLLECTION` / *"A team that knows what’s happening next."* | **Warm Pattern Paper (`#EFEAE1`) surface.** Asymmetric intro column + editorial 2×2 hairline-divided grid (not generic shadowed SaaS cards) for the 4 benefits + closing scope line. | Preserve all 4 titles verbatim. Do not frame as pricing inclusions. |
| **05** | **Services** | `WHAT WE WORK ON` / *"Good ideas need a lot of good decisions."* | **Light Ecru surface.** Interactive editorial selector/tabs on desktop (clean stacked accordion/cards on mobile) pairing each of the 5 service blocks with a real accompanying fashion artifact preview. Lead with an expanded Market Intelligence spotlight incorporating the approved Section 9 copy option (*"A creative point of view. A commercial reason behind it."*). | Give Market Intelligence meaningful visual space. Show virtual sampling only via an actual development example once confirmed. Include `See the process` anchor link. |
| **06** | **Studio Work** | `INSIDE THE WORK` / *"See what goes into a collection."* | **Dark Ink surface.** Asymmetric editorial bento grid (large hero artifact + two varied-proportion tiles) highlighting the 3 captions (*The thinking behind the range*, *The details that make it workable*, *What changed after the fitting*) + `Explore our studio work` CTA. | Show artifacts at readable scale. Apply mandatory `"Studio concept — independently developed by Meridio."` label where applicable. |
| **07** | **Compare Your Options** | *(No eyebrow)* / *"See how the support adds up."* | **Light Ecru or Deep Slate band** with strong **Meridio column highlight** (e.g., Warm Terracotta-tinted or Deep Ink elevated column with crisp contrast), neutral sibling columns, crisp `✓` / `✕` icons, bold coverage row (`10/10`, `4/10`, `6/10`, `4/10`), and `What to weigh` row. | **LOCKED TABLE.** Exact 10 rows × 4 columns. Never transpose. Mobile: sticky first column + horizontal scroll + visual swipe cue. Flag commercial substantiation before launch. |
| **08** | **Working Standards** | `THE DETAILS MATTER` / *"You should know what you’re saying yes to."* | **Contrasting Dark Ink surface.** 4 equal-weight editorial pillars with hairline top dividers (`Clear costs`, `Your ideas, protected`, `Supplier claims, checked`, `Quality, followed through`) + `How we assess production partners` link to `/manufacturing-network`. | Explain evidence reviewed; never use blanket sustainability or certification badges. |
| **08b** | **Embedded AI Concierge** *(Integrated Addition)* | e.g. `ASK THE STUDIO DESK` / *"Have a specific question about your collection?"* *(copy to approve in Phase 1)* | **Warm Atelier Sandstone / Subtle Framed Editorial Band.** Full-width scroll-native LLM chat canvas integrated cleanly into the page flow with starter prompts, streaming message thread, composer, and contextual deep links to Launch/Grow/Scale or Enquiry. | **No floating bubble, no avatar, no scroll hijacking.** Uses approved Meridio knowledge only; mock conversation in Phases 3–6, live LLM in Phase 7. |
| **09** | **How It Works** | `HOW IT WORKS` / *"From “here’s the idea” to “here’s the collection.”"* | **Light Ecru surface.** Editorial 4-step vertical/split progression (`01`–`04`) pairing each step with a corresponding studio artifact (brief worksheet → trend/range board → tech pack/fit sheet → production schedule) + `Talk us through your collection` CTA. | Clearly convey that brands can enter at any stage without restarting from research. |
| **10** | **Connected Working Experience** | `SOUND FAMILIAR?` → *"The collection is yours. So is everyone’s follow-up."* / `KEEP THE WORK CONNECTED` → *"Less chasing. More progress."* | **Warm Pattern Paper surface.** Compact frustration intro with 5 tactile tag chips (`Scattered feedback`…`Shifting dates`), transitioning into a crisp side-by-side 2-panel contrast (`When you’re joining every dot` vs `With your Meridio team`). | Compact framing; illustrates coordination workflow, not measured client ROI. No fabricated software tracker screenshots. |
| **11** | **Team & Studio Introduction** | `THE PEOPLE IN YOUR CORNER` / *"Meet the team behind the work."* + `COME INTO THE STUDIO` / *"Here’s what working together looks like."* | **Editorial Light/Split band.** Combines team collective intro, the 6 wider-team capabilities grouped around the collection journey (from Brief Section 9), `Get to know us` CTA, and the studio video/photograph feature (`A hello from Meridio`). | Real team portraits & hands-at-work only. **Until video is recorded, render a real team photograph with NO inactive play button.** Include captions + transcript once video exists. |
| **12** | **Ways to Work (Launch / Grow / Scale)** | `START WHERE YOU ARE` / *"First collection? Next collection? More collections?"* | **Dark Ink or High-Contrast Editorial Grid.** Three **strictly equal-size, equal-weight** cards (`Launch`, `Grow`, `Scale`) with focus bullets and individual CTAs (`Explore Launch`, `Explore Grow`, `Explore Scale`), followed by the shared line, pricing line, and *"Not sure where you fit? Tell us what’s on your plate."* prompt. | Zero best-value badges, zero pricing ladders, zero crossed-out features. |
| **13** | **Resources Preview** | `FROM THE STUDIO` / *"What’s happening in fashion. What it means for your brand."* | **Light Ecru surface.** Clean 3-column editorial preview of published Journal notes & Free Resources with dates, category tags, and links (`Explore the journal` · `Browse free resources`). | **Conditionally rendered:** completely omitted from homepage if zero finished articles/resources exist at launch. |
| **14** | **FAQ** | `A FEW THINGS YOU MIGHT BE WONDERING` / *"Let’s clear those up."* | **Warm Pattern Paper surface.** Asymmetric 35/65 split: sticky section header on left, 10 accessible ARIA accordions with hairline rules and crisp `+`/`−` transitions on right. | Preserve all 10 Q&As verbatim. Keep text DOM-searchable. Pricing variables remain here. |
| **15** | **Enquiry** | `LET’S TALK ABOUT YOUR COLLECTION` / *"What are you working on?"* | **Light Ecru surface (high-focus conversion frame).** 40/60 split: warm invitation copy on left, clean 5-field form on right (`Your name`, `Email address`, `Brand name or website (Optional)`, `Where are you right now?` 3 options, `What would you like help with?`). | Exact labels, placeholder, button/loading/success/error/privacy copy. **No production-country field.** Preserve inputs on error. Mock handler until Phase 8 Zoho integration. |
| **16** | **Footer** | *"Let’s give your collection a team."* | **Dark Ink closing surface.** Generous editorial pre-footer CTA (`Start the conversation`), hairline divider, 4 structured link columns (`Work with us`, `Explore`, `Resources`, `Company`), active social links only, and dynamic `© {year} Meridio Global.` copyright. | Separate `Become a partner` supplier link in Company group. Mobile collapses columns into clean accordions. |

---

## 5. Superside-Inspired Creative Direction

Based on direct visual inspection of `https://www.superside.com/` across desktop (`1440×900`) and mobile (`390×844`):

### 5.1 What Makes Superside Visually Effective (Observed)
1. **Disciplined Light/Dark Section Rhythm:** Alternating deep dark bands with warm light surfaces gives a long ~15-section homepage strong chapter breaks and eliminates scroll fatigue.
2. **Expressive Typographic Contrast:** Mixing a tight, modern geometric sans-serif with selective italic serif phrases creates immediate editorial authority without needing decorative graphics.
3. **Artifact-First Hero & Portfolio:** Rather than abstract illustrations or generic stock photos, the hero and portfolio showcase real deliverables in tactile, asymmetric rounded frames with clean external metadata underneath (zero badge clutter on top of artwork).
4. **Layout Diversity Across Consecutive Sections:** Every band shifts geometry—asymmetric hero split → quiet strip → editorial split → dark triptych → hairline grid → bento portfolio → dark comparison matrix → full-bleed photo splits—avoiding repetitive SaaS card grids.
5. **Adaptive Conversion Moments:** The primary CTA adapts its surface treatment cleanly across dark and light sections so conversion remains effortless without feeling aggressive.
6. **Crisp Structural Dividers:** Relies on full-width color cuts, 50/50 edge-to-edge seams, and `1px` hairlines instead of decorative waves or heavy drop shadows.
7. **Intentional Mobile Adaptation:** Complex desktop layouts (3-column hero marquee, 4-column footer, comparison table) simplify cleanly into horizontal strips, footer accordions, and horizontally scrollable tables with edge fade cues.

### 5.2 Principles to Adopt vs. Elements NOT to Copy

| Adopt & Translate for Meridio [Recommendation] | Strictly Do NOT Copy from Superside |
| :--- | :--- |
| Alternation of dark, warm-light, and secondary muted editorial bands | Deep forest green (`#0A211F`) + electric lime (`#DDF981`) + mint (`#9CE8A6`) palette |
| Selective editorial serif emphasis paired with crisp modern sans-serif | Exact `Inter` + `Instrument Serif` font pairing and Trademark (`™`) phrasing style |
| Oversized, confident headlines with wide-tracked micro-eyebrows + hairline rules | SaaS marketing metrics odometer (`300+`, `12k+`, `73%`) and client logo walls |
| Asymmetric artifact bento grids with clean external titles & compact tags | Transposed comparison matrix (Meridio’s table **must** keep parameters as rows, providers as columns) |
| Sticky compact header with full-width clean dropdown menus & mobile drawer | `Sign in` / `Pricing` navigation buttons or hub-and-spoke SaaS integration diagrams |
| High-contrast brand highlight column in the comparison matrix | Glowing neon UI badges, customer video-testimonial carousels, or AI-agent flowcharts |
| Adaptive, restrained hover and scroll-entry motion with reduced-motion fallback | Subscription-product framing (`Flexible subscription model`) |

---

## 6. Meridio Visual Design Proposal [Recommendation — To Refine & Approve in Phase 1]

> [!NOTE]
> This palette and typographic direction is a **Phase 0 proposal** designed to evoke a contemporary fashion atelier, lookbook editorial, and technical design studio. Final tokens will be calibrated in **Phase 1** once Meridio’s approved logo and brand identity assets are supplied.

### 6.1 Proposed Color System ("Atelier & Textile")
All text/surface pairings are designed to meet or exceed **WCAG 2.1 AA** (`>= 4.5:1` normal text, `>= 3:1` large display text).

| Role | Token Name | Proposed Hex | Editorial Reference & Usage |
| :--- | :--- | :--- | :--- |
| **Primary Light Surface** | `--surface-ecru` | `#F6F3EE` | Unbleached linen / pattern paper — primary calm editorial canvas |
| **Secondary Light Surface** | `--surface-sand` | `#EDE7DD` | Raw cotton / muslin — alternating bands (Benefits, Connected Work, FAQ) |
| **Primary Dark Surface** | `--surface-ink` | `#161413` | Deep espresso charcoal — Hero, Studio Work, Working Standards, Footer |
| **Secondary Dark Surface** | `--surface-umber` | `#23201E` | Warm dark atelier surface — cards/elevated panels on dark bands |
| **Primary Text (Light)** | `--ink-primary` | `#161413` | High-contrast editorial ink (`~16:1` on Ecru) |
| **Secondary Text (Light)** | `--ink-muted` | `#57514B` | Warm stone grey for supporting copy & metadata (`~6.8:1` on Ecru) |
| **Primary Text (Dark)** | `--ecru-primary` | `#F6F3EE` | Crisp warm off-white on dark surfaces |
| **Secondary Text (Dark)** | `--ecru-muted` | `#B8B0A6` | Warm muted taupe on dark surfaces (`~8.1:1` on Ink) |
| **Primary Accent (Actions & Highlight)** | `--accent-terracotta` | `#B84229` (on light) / `#DF6A4F` (on dark) | Kiln clay / fashion-editorial terracotta — primary CTAs, active tabs, Meridio comparison column accent, AI Concierge send action |
| **Soft Accent Tint** | `--accent-blush` | `#F4E4DE` | Subtle highlight surface for Meridio comparison column or active concierge pills |
| **Hairline Border** | `--border-light` / `--border-dark` | `#DDD5C9` / `#2E2A27` | `1px` crisp structural lines (tables, accordions, section dividers) |
| **Semantic Status** | `--status-success` / `--status-error` | `#2D6A4F` / `#B42318` | Form confirmation, comparison checkmarks, inline validation |

*Alternative Dark Palette Option for Phase 1 Exploration:* **Raw Selvedge Navy (`#121824`)** as the dark surface paired with **Atelier Ecru (`#F6F3EE`)** and **Terracotta (`#B84229`)** or **Burnished Ochre (`#C58B34`)**.

### 6.2 Proposed Typography System
- **Display / Editorial Accent:** **`Newsreader`** (Google Fonts optical-size editorial serif; regular `400` and italic `400i` for selective headline contrast and large section numbers) — high-fashion editorial authority without copying Superside’s `Instrument Serif`.
- **UI & Primary Headings / Body:** **`Plus Jakarta Sans`** (clean, warm geometric-humanist sans-serif; `400`, `500`, `600`) — crisp legibility for headlines, long-form explanations, tables, and the LLM concierge chat interface.
- **Technical Metadata / Spec Labels:** **`IBM Plex Mono`** (`400`, `500`) — used sparingly for uppercase eyebrows, step indices (`01`–`04`), comparison scores (`10/10`), and garment/tech-pack artifact annotations.
- **Fluid Scale (`clamp()`):**
  - Hero H1: `clamp(2.5rem, 5.2vw, 4.75rem)`, line-height `1.04`, tracking `-0.025em`
  - Section H2: `clamp(2rem, 3.8vw, 3.5rem)`, line-height `1.08`, tracking `-0.02em`
  - Body Lead: `1.125rem`–`1.25rem`, line-height `1.6`
  - Body Standard: `1rem` (`16px`), line-height `1.65`, max measure `62ch`
  - Eyebrow: `0.75rem` (`12px`), uppercase, tracking `0.12em`

### 6.3 Layout, Imagery & Motion Direction
- **Grid & Spacing:** Max content container `1360px` with generous horizontal padding (`clamp(1.25rem, 4vw, 3.5rem)`) and substantial vertical band rhythm (`clamp(4.5rem, 8vw, 8.5rem)`).
- **Artifact Visual Framing:** Sharp-to-subtle corners (`8px–12px` radius, cleaner and more editorial than bubbly SaaS cards), natural photographic aspect ratios (`4:5`, `3:2`, `16:10`), clean captions below artwork, and distinct `"Studio concept — independently developed by Meridio."` attribution pill where required.
- **Desktop vs. Mobile Experience:**
  - Desktop leverages asymmetric 12-column editorial splits, sticky side headers (FAQ, Process), and wide-format artifact comparison.
  - Mobile simplifies into a clean single-column vertical flow with minimum `44×44px` touch targets, expandable mobile nav drawer, horizontally scrollable comparison table with sticky parameter column and swipe indicator, and a native-feeling touch-friendly AI concierge composer.
- **Restrained Motion Rules:** Subtle opacity/translate reveal (`16px`, `0.5s`, `easeOut`) triggered once on scroll; smooth CSS hover image scale (`1.03`); accessible accordion height transitions. Global `prefers-reduced-motion` disables movement while preserving full visibility. **Zero scroll hijacking. Zero animation-gated readability.**

---

## 7. Embedded LLM-Style AI Concierge Concept & Architecture

### 7.1 Visual & Interaction Concept ("The Meridio Studio Desk")
- **Strictly Embedded, Never Floating [Brief/Mandate]:** Zero bottom-right chat bubbles, zero floating launcher icons, zero pop-up drawers, and zero human receptionist avatars.
- **Design Language:** Framed like a quiet, high-craft editorial chat studio (familiar Claude/ChatGPT message clarity styled in Meridio’s Ecru/Ink/Terracotta tokens):
  - **Header Area:** Eyebrow (`ASK MERIDIO` / `STUDIO CONCIERGE`), brief warm headline, and a quiet groundedness note (*e.g., "Ask about how we work, collection stages, or what goes into development."*).
  - **Starter Prompt Chips:** 3–4 clickable, context-aware prompts tailored to the current page (e.g., on Home: *"I’m planning my first collection — where do we start?"*, *"We already have a design team — how do you fit in?"*, *"What does your market intelligence work cover?"*, *"How does Meridio compare to using a sourcing agent?"*).
  - **Message Thread Container:** Clean scrollable message viewport (bounded max-height on desktop ~`440px–520px`, auto-expanding smoothly on first message so the section starts compact and never traps page scroll).
    - **User Messages:** Right-aligned warm sand pill/block in crisp sans-serif.
    - **Assistant Messages:** Left-aligned editorial prose with Meridio monogram marker (typographic `M`, never a human face), rich markdown rendering (short paragraphs, bullet lists), streaming token reveal, and **1–2 contextual follow-up chips** + optional inline link cards (e.g., `Explore Launch →` or `Start a collection enquiry →`).
  - **Message Composer:** Prominent, accessible multi-line input (`Enter` to send, `Shift+Enter` for newline), terracotta send button, stop-generation control during streaming, clear loading/typing state, inline retry banner on error, and subtle `"Clear conversation"` action once active.
  - **Scroll Hygiene:** The message pane scrolls internally only when overflowed; wheel/touch scrolling outside the thread never hijacks the page scroll.

### 7.2 Placement Strategy [Recommendation]
- **Homepage — Section 08b (Between 08 Working Standards and 09 How It Works):**
  - *Why here:* Exact 50% vertical midpoint of the 16-section homepage. Visitors have just absorbed Meridio’s model, services, studio proof, comparison table, and working standards—the peak moment for brand-specific questions. It acts as an engaging interactive pivot before Process (09), Team (11), and Ways to Work (12), and avoids crowding FAQ (14) and Enquiry (15) at the bottom.
  - *(Alternative option for Phase 1 review: Placing it directly below Section 12’s `"Not sure where you fit?"` prompt.)*
- **Service Pages (`/launch`, `/grow`, `/scale`):** Placed between Step 5 (*What this means for you*) and Step 6 (*Relevant studio artefact & FAQ*), pre-seeded with stage-specific starter prompts and page context.
- **Excluded Pages:** Contact (`/contact`), Become a Partner (`/become-a-partner`), Privacy, Terms, and individual Project/Journal long-reads.

### 7.3 Modular Architecture (Phases 3–6 Mock → Phase 7 Live LLM)

```mermaid
flowchart LR
    UI["ConciergeSection UI (React)"] --> State["useConciergeState Hook (Session State)"]
    Ctx["PageContext (route, stage, starterPrompts)"] --> UI
    State --> Adapter["ConciergeClient Interface"]
    Adapter -->|"Phases 3-6 (Dev/Preview)"| Mock["MockConciergeClient (Labeled Simulation)"]
    Adapter -->|"Phase 7 (Live)"| API["POST /api/concierge (Next.js Route Handler)"]
    API --> Guard["Validation + Rate Limit + Prompt Guardrails"]
    Guard --> KB["Approved Meridio Knowledge Bundle (Static JSON/MD)"]
    Guard --> Provider["LLMProvider Adapter (Provider-Agnostic)"]
    Provider -->|"SSE Text Stream"| State
```

- **Knowledge Source Governance:** Built strictly from an explicitly approved, version-controlled `src/content/concierge-knowledge.ts` bundle derived **only** from published visitor-facing copy (services, Launch/Grow/Scale, FAQ, working standards, process, verified operational scope). Internal notes, unverified pricing, client guesses, and unconfirmed capabilities (such as virtual sampling prior to sign-off) are excluded by construction.
- **Strict Grounding & Safety Rules:**
  - System prompt enforces Meridio’s warm, direct voice, prohibits inventing prices/timelines/clients/certifications, prohibits claiming an enquiry was submitted, and directs visitors transparently to the enquiry form when scope-specific questions arise.
  - **Mock Implementation (Phases 3–6):** Uses deterministic, keyword-matched simulated responses with realistic streaming delay and a visible dev/preview indicator (`Simulated studio preview — live AI connected in Phase 7`) so stakeholders never confuse the mock with a live LLM.
  - **Security & Privacy (Phase 7):** Zero provider keys in client code; server-side request validation (`zod`), max input/turn length caps, IP/session rate limiting, prompt-injection hardening, zero persistent storage of visitor chat transcripts by default (or explicit disclosure in Privacy Policy if anonymized analytics are approved). [Business Decision Required on transcript logging/privacy policy]

---

## 8. Recommended Technology Stack [Recommendation]

| Layer | Recommended Choice | Alternatives Evaluated | Why Recommended for Meridio |
| :--- | :--- | :--- | :--- |
| **Framework** | **Next.js (App Router, React 19)** | Astro, Remix / React Router v7 | Combines static/SSG speed for editorial marketing pages with first-class built-in Route Handlers (`/api/concierge`, `/api/enquiry`) for Phase 7 streaming AI and Phase 8 secure Zoho server-side OAuth—eliminating a separate backend service. |
| **Language** | **TypeScript (strict)** | JavaScript | Enforces content schema integrity (locked comparison table rows, exact form enums, concierge page context) and prevents regressions across 9 phases. |
| **Styling** | **Tailwind CSS v4** | CSS Modules, Styled Components | Native CSS custom-property `@theme` tokens map 1:1 to Meridio’s design system; zero runtime CSS-in-JS overhead; crisp responsive typography & layout utilities. |
| **UI Primitives** | **Custom Meridio components + selective Radix UI primitives** | MUI, Ant Design, raw HTML only | Custom visual layer ensures bespoke editorial fashion aesthetics (not generic SaaS); Radix (`@radix-ui/react-accordion`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-dialog`) guarantees rock-solid WAI-ARIA keyboard/screen-reader accessibility. |
| **Animation** | **Motion (`motion/react`) + CSS transitions** | GSAP, pure CSS | Lightweight declarative reveal animations with `<MotionConfig reducedMotion="user">` built in; CSS handles hover transitions and optional slow marquees cleanly. |
| **Icons** | **Lucide React** | Heroicons, Phosphor | Clean, consistent stroke iconography (`strokeWidth={1.5}`) suited to an editorial studio aesthetic; tree-shakeable. |
| **Content Management** | **Typed TS modules (locked copy) + Local MDX (Work, Journal, Resources)** | Sanity, Contentful, Strapi, Database | Zero CMS infrastructure cost or bloat at launch; Git PR review enforces strict copy-preservation rules; MDX easily migrates to Sanity/Keystatic post-launch if Journal velocity grows. |
| **Database** | **None at launch (No Supabase)** | Supabase, Postgres | **Not needed.** Lead capture belongs to Zoho (Phase 8); marketing content is static; concierge is session-scoped. Avoids unnecessary maintenance, cost, and compliance surface. |
| **Backend / API** | **Next.js Route Handlers** | Standalone Node/Express/FastAPI | Sufficient for stateless streaming LLM proxy (Phase 7) and Zoho CRM/Forms submission proxy (Phase 8). Evaluate Upstash Redis *only* in Phase 7 if distributed rate-limiting is needed beyond edge limits. |
| **Package Manager** | **Bun** *(with Node.js-compatible Next.js production runtime)* | pnpm, npm | Matches user preference; ultra-fast installs and built-in tooling while keeping standard `package.json` compatibility for hosting platforms. |
| **Hosting** | **Vercel** *(primary recommendation)* | Netlify, Cloudflare Pages | Native Next.js App Router, streaming Route Handlers, `next/image` optimization, automatic per-batch preview URLs for visual sign-off, and straightforward domain/env management. |
| **Testing & QA** | **Vitest + RTL + Playwright + `@axe-core/playwright` + ESLint/Prettier** | Jest, Cypress | Fast unit/component tests (Vitest), real desktop/mobile visual & overflow verification (Playwright), and automated WCAG AA accessibility gates (axe-core). |

---

## 9. Proposed Application Architecture

### 9.1 System Boundary & Independent Evolution Diagram

```mermaid
flowchart TD
    Visitor["Visitor Browser (Desktop / Tablet / Mobile)"] --> NextApp["Next.js App Router Frontend"]
    NextApp --> ContentLayer["Content & Copy Layer (Typed TS + MDX)"]
    NextApp --> ConciergeUI["Modular Concierge UI (Section 08b / Service Pages)"]
    NextApp --> EnquiryUI["Enquiry Form UI (Section 15 / Contact)"]
    NextApp --> PartnerUI["Supplier Partner Form (/become-a-partner)"]

    ConciergeUI --> ConciergeAPI["/api/concierge (Phase 7 Live / Mock in P3-P6)"]
    ConciergeAPI --> LLM["Selected LLM Provider (Phase 7)"]

    EnquiryUI --> EnquiryAPI["/api/enquiry (Phase 8 Zoho / Mock in P3-P7)"]
    EnquiryAPI --> Zoho["Zoho CRM / Zoho Forms (Phase 8)"]

    PartnerUI --> PartnerAPI["/api/partner-enquiry (Separate Workflow)"]
```

### 9.2 Proposed Directory Structure
```text
meridio-web/
├── public/
│   ├── brand/                 # Approved Meridio logo SVG/assets
│   ├── images/                # Verified studio photography & development artifacts
│   └── downloads/             # Finished Free Resources PDFs/templates (when ready)
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout, fonts, MotionConfig, Header & Footer
│   │   ├── page.tsx           # Homepage (16 ordered sections + Section 08b Concierge)
│   │   ├── launch/page.tsx
│   │   ├── grow/page.tsx
│   │   ├── scale/page.tsx
│   │   ├── work/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── about/page.tsx
│   │   ├── manufacturing-network/page.tsx
│   │   ├── journal/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── resources/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── become-a-partner/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── terms/page.tsx
│   │   └── api/
│   │       ├── enquiry/route.ts         # Mock in P3-P7; Zoho in P8
│   │       ├── concierge/route.ts       # Mock/stub in P3-P6; Live LLM in P7
│   │       └── partner-enquiry/route.ts # Separate supplier workflow
│   ├── components/
│   │   ├── ui/                # Primitives: Button, Eyebrow, Container, Accordion, Badge, Input
│   │   ├── layout/            # StickyHeader, MobileNavDrawer, Footer, SectionBand
│   │   ├── sections/          # Homepage 01-16 modular section components
│   │   ├── service-page/      # Shared ServicePageTemplate (Launch / Grow / Scale)
│   │   ├── comparison/        # LockedComparisonTable (responsive sticky-col table)
│   │   ├── enquiry/           # CollectionEnquiryForm + validation + stage prefill
│   │   └── concierge/         # ConciergeSection, MessageList, MessageComposer, PromptChips
│   ├── content/
│   │   ├── flags.ts           # Operational readiness flags (virtualSampling, studioVideo, etc.)
│   │   ├── navigation.ts      # Approved nav & footer link trees
│   │   ├── home.ts            # Exact approved copy for all 16 homepage sections
│   │   ├── comparison.ts      # Locked 10x4 comparison dataset (unit-tested against drift)
│   │   ├── services.ts        # Exact approved copy for Launch, Grow, Scale
│   │   ├── faq.ts             # Exact 10 FAQs
│   │   ├── supporting.ts      # About, Manufacturing Network, Contact, Partner copy
│   │   ├── concierge-knowledge.ts # Curated visitor-facing knowledge bundle
│   │   └── mdx/               # work/, journal/, resources/, legal/
│   ├── lib/
│   │   ├── enquiry/           # EnquiryAdapter interface, mockAdapter, zohoAdapter (Phase 8)
│   │   ├── concierge/         # ConciergeAdapter interface, mockAdapter, llmAdapter (Phase 7)
│   │   ├── validation/        # Zod schemas for buyer enquiry, partner enquiry, concierge
│   │   └── mdx.ts             # Typed MDX loader
│   └── styles/
│       ├── globals.css        # Tailwind v4 imports & base typography rules
│       └── tokens.css         # Meridio color, spacing, radius, motion tokens
├── tests/
│   ├── unit/                  # Copy integrity, validation schemas, adapters
│   └── e2e/                   # Playwright desktop/mobile, axe-core, form & concierge flows
└── next.config.ts
```

### 9.3 Key Architectural Safeguards
- **Operational Feature Flags (`src/content/flags.ts`):** Explicit booleans (`VIRTUAL_SAMPLING_CONFIRMED`, `STUDIO_VIDEO_READY`, `RESOURCES_READY`, `CONCIERGE_LIVE_ENABLED`, `ZOHO_LIVE_ENABLED`) guarantee unconfirmed services, unrecorded videos, or empty resources are never prematurely exposed.
- **Stage Context Propagation:** Clicking a CTA on `/launch`, `/grow`, or `/scale` passes `?stage=launch|grow|scale` to `/contact` (or sets local state on inline service-page forms), pre-selecting the matching `"Where are you right now?"` radio option while allowing user edits.
- **Environment Configuration:** Strict separation between public config (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONCIERGE_MODE`) and server-only secrets (`LLM_API_KEY`, `ZOHO_CLIENT_ID`, `ZOHO_CLIENT_SECRET`, `ZOHO_REFRESH_TOKEN` — added **only** in Phases 7 and 8, validated at server startup via Zod).
- **Error Handling:** Typed API error contracts (`{ ok: false, code, userMessage }`), graceful React Error Boundaries around interactive modules (AI Concierge, Forms) so a failure in one component never degrades the page, and strict preservation of all form inputs on network/server failure.

---

## 10. Zoho Integration Strategy (Strictly Deferred to Phase 8)

### 10.1 Development Boundary (Phases 2–7)
- Build the complete Meridio Collection Enquiry UI with exact brief copy, client + server Zod validation, preserved inputs on error, accessible states (`Send my enquiry` → `Sending…` → `Your enquiry is in.` / `Your enquiry couldn’t be sent. Please try again.`), and a clearly isolated `MockEnquiryAdapter`.
- **Zero Zoho accounts, credentials, API calls, webhooks, or CRM changes before Phase 8.** Mock submissions log a dev notice and are never represented as real saved leads.

### 10.2 Phase 8 Evaluation & Recommended Approach [Recommendation]
When Phase 8 begins, evaluate the two viable production patterns (explicitly rejecting raw Zoho Forms iframe embeds, which break Meridio’s visual design, typography, stage-context prefill, and custom error/confirmation states):

| Approach | How It Works | Pros | Cons / Trade-offs |
| :--- | :--- | :--- | :--- |
| **Option A: Direct Server-Side Zoho CRM API (Recommended)** | `/api/enquiry` validates payload, refreshes server-side OAuth2 token, and creates/upserts a Lead in Zoho CRM via REST API (`/crm/v6/Leads`). | Full control over Meridio UX, clean field mapping, native duplicate detection (`Email`), synchronous confirmation only after Zoho returns `201/200`, zero iframe bloat. | Requires Zoho OAuth Self-Client setup + refresh token management and confirmation of CRM custom field API names. |
| **Option B: Zoho Forms Server-Side Proxy / Webhook** | `/api/enquiry` forwards validated submission to a configured Zoho Forms endpoint/API that already pipes into Zoho CRM. | Reuses existing Zoho Forms notification/routing rules if Meridio ops already relies on them. | Less transparent duplicate handling and error granularity compared to direct CRM API; depends on Zoho Forms API tier limits. |

### 10.3 Approved Field Mapping (Draft for Phase 8 Verification)
| Website Field (Exact Brief Label) | Required | Target Zoho CRM Field (To Confirm in Phase 8) |
| :--- | :--- | :--- |
| `Your name` | Yes | `Last_Name` (or split `First_Name` / `Last_Name` per CRM convention) |
| `Email address` | Yes | `Email` (primary deduplication key) |
| `Brand name or website` | Optional | `Company` / `Website` |
| `Where are you right now?` (`Planning my first collection` / `Growing an existing brand` / `Managing more collections or production`) | Yes | Custom Picklist (e.g., `Collection_Stage`) |
| `What would you like help with?` | Yes | `Description` |
| *(Hidden system metadata)* | Auto | `Lead_Source = "Meridio Website"`, `Source_Page` (e.g., `/`, `/launch`, `/contact`), submission timestamp |

*Note: **No production-country field** is collected. Supplier enquiries (`/become-a-partner`) will use a completely separate endpoint and Zoho module/routing workflow confirmed in Phase 8.*

---

## 11. Complete Phased Implementation Roadmap

```mermaid
flowchart LR
    P0["Phase 0: Blueprint (Current)"] --> G0{"Approval Gate"}
    G0 --> P1["Phase 1: Creative Direction & Wireframes"]
    P1 --> G1{"Visual Approval"}
    G1 --> P2["Phase 2: Foundation & Design System"]
    P2 --> P3["Phase 3: Homepage (16 Sections + Mock Concierge)"]
    P3 --> P4["Phase 4: Launch / Grow / Scale Pages"]
    P4 --> P5["Phase 5: Supporting Pages"]
    P5 --> P6["Phase 6: Experience, A11y & Perf Polish"]
    P6 --> G6{"Frontend Sign-off"}
    G6 --> P7["Phase 7: Live LLM Concierge Integration"]
    P7 --> P8["Phase 8: Live Zoho CRM/Forms Integration"]
    P8 --> P9["Phase 9: QA, Readiness & Launch Gate"]
```

| Phase | Core Goal | Mandatory Approval Gate Before Proceeding |
| :--- | :--- | :--- |
| **Phase 0** | Product analysis, Superside study, architecture & batch plan *(Current)* | User approves blueprint & authorizes Phase 1 |
| **Phase 1** | Creative direction, palette, typography, wireframes, AI concierge design | User approves visual system, homepage wireframe & concierge placement |
| **Phase 2** | Repo init, Next.js/TS/Tailwind/Bun setup, design tokens, UI primitives, Header/Footer | Verified foundation build + header/footer responsive review |
| **Phase 3** | Complete 16-section Homepage + embedded Mock AI Concierge (4 batches) | Visual & copy-fidelity verification across desktop & mobile |
| **Phase 4** | Launch, Grow, Scale detail pages on shared template + contextual concierge (4 batches) | Cross-page visual consistency & stage-prefill verification |
| **Phase 5** | Our Work, Project Story, About, Manufacturing Network, Journal, Resources, Contact, Partner, Legal (4 batches) | Content & asset readiness verification (no thin/fake pages) |
| **Phase 6** | Visual polish, responsive QA, reduced-motion, WCAG AA accessibility, Lighthouse perf | Frontend experience sign-off prior to external integrations |
| **Phase 7** | Provider selection, server-side streaming LLM concierge, grounding, rate limiting, red-team QA | Live concierge behavioral & security sign-off |
| **Phase 8** | Zoho evaluation (CRM API vs Forms), secure auth, mapping, dedupe, end-to-end CRM verification | Real enquiry verified inside live Zoho CRM |
| **Phase 9** | Full regression, E2E, SEO, security, performance, launch checklist & deployment prep | Explicit user approval to deploy to production |

---

## 12. Detailed Batch Breakdown (Phases 1 to 9)

### Phase 1 — Creative Direction & Visual Identity *(Design Planning — No App Code)*
- **Batch 1.1 — Visual Identity & Design System Specification**
  - *Objective:* Finalize Meridio color palette, typography scale, spacing grid, dark/light band rhythm, and motion rules.
  - *Scope:* Integrate approved logo assets (or placeholder wordmark if pending), validate WCAG AA contrast ratios, resolve Section 9 copy option choices.
  - *Deliverables:* Visual design spec & token sheet artifact (no codebase changes).
  - *Dependencies:* Phase 0 approval; Brand assets (Register Item #1).
  - *Acceptance Criteria:* All contrast ratios >=4.5:1 (body) / >=3:1 (large); clearly distinct from Superside’s green/lime palette.
  - *Verification:* Contrast audit + stakeholder design review.
  - *Risks:* Late logo delivery forcing palette rework → *Mitigation:* Design neutral linen/ink foundation resilient to accent adjustment.
  - *Approval:* Explicit sign-off before Batch 1.2/Phase 2.
- **Batch 1.2 — Wireframes, Navigation & AI Concierge UX Spec**
  - *Objective:* Produce desktop & mobile wireframes for the 16-section homepage, Section 08b AI Concierge, Launch/Grow/Scale template, and responsive comparison table.
  - *Scope:* Section cadence map, sticky nav + mobile drawer layout, comparison table mobile sticky-column behavior, concierge states (empty, streaming, follow-up, error, mobile).
  - *Deliverables:* Annotated wireframe & interaction spec artifact.
  - *Dependencies:* Batch 1.1.
  - *Acceptance Criteria:* Every brief section (01–16) accounted for in exact order; concierge placement confirmed; zero floating chat UI.
  - *Approval:* Explicit visual direction approval gate unlocking Phase 2.

### Phase 2 — Project Foundation & Design System
- **Batch 2.1 — Repository, Toolchain & Routing Scaffold**
  - *Objective:* Initialize Git repo and Next.js App Router + TypeScript + Tailwind CSS v4 + Bun project with code-quality and test tooling.
  - *Expected Files:* `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.prettierrc`, `vitest.config.ts`, `playwright.config.ts`, `src/styles/tokens.css`, `src/styles/globals.css`, `src/content/flags.ts`, route stubs.
  - *Dependencies:* Phase 1 approval.
  - *Acceptance Criteria:* `bun run typecheck`, `bun run lint`, `bun run build`, and baseline Vitest run pass cleanly with zero warnings.
  - *Risks:* Bun vs Next.js edge incompatibilities → *Mitigation:* Verify production build under Node-compatible Next.js build immediately.
- **Batch 2.2 — Core UI Primitives, Header & Footer**
  - *Objective:* Build reusable design-system primitives (`Button`, `Container`, `SectionBand`, `Eyebrow`, `Accordion`, `TagChip`, `MotionReveal`) plus sticky `Header` (with accessible dropdowns & mobile drawer) and `Footer` (Section 16).
  - *Expected Files:* `src/components/ui/*`, `src/components/layout/Header.tsx`, `MobileNavDrawer.tsx`, `Footer.tsx`, `src/content/navigation.ts`.
  - *Dependencies:* Batch 2.1.
  - *Acceptance Criteria:* Keyboard-only navigation works through every dropdown & mobile drawer; `Let’s talk` visually distinct; no login/pricing buttons; copyright year dynamic.
  - *Verification:* Vitest unit tests + Playwright desktop/mobile render + keyboard tab audit.

### Phase 3 — Homepage Implementation (16 Sections + Mock AI Concierge)
- **Batch 3.1 — Opening Experience (Sections 01–04)**
  - *Objective:* Implement Hero & Visual Showcase (01), Capability Strip (02), Dedicated Team Proposition (03), and Working Benefits (04).
  - *Expected Files:* `src/content/home.ts` (01–04), `src/components/sections/HeroShowcase.tsx`, `CapabilityStrip.tsx`, `DedicatedTeam.tsx`, `WorkingBenefits.tsx`.
  - *Acceptance Criteria:* Verbatim copy preserved; virtual sampling gated by flag; reduced-motion disables marquee/entry animation; visual rhythm matches Phase 1 wireframe.
  - *Verification:* Typecheck, lint, build, Playwright desktop (`1440px`) + mobile (`390px`) visual inspection.
- **Batch 3.2 — Services, Proof, Comparison & Standards (Sections 05–08)**
  - *Objective:* Implement Services selector/grid with Market Intelligence spotlight (05), Studio Work bento (06), Locked 10×4 Comparison Table (07), and Working Standards (08).
  - *Expected Files:* `ServicesSection.tsx`, `StudioWorkSection.tsx`, `src/components/comparison/LockedComparisonTable.tsx`, `WorkingStandardsSection.tsx`, `src/content/comparison.ts`, `tests/unit/comparison.test.ts`.
  - *Acceptance Criteria:* Automated unit test verifies all 10 parameters, 4 columns, every `✓`/`✕`, coverage scores, and caveats match the brief verbatim; mobile table keeps parameter labels sticky with horizontal scroll & swipe cue; studio concepts clearly labeled.
  - *Verification:* Unit test + Playwright horizontal-overflow check (page has zero overflow except inside table scroll container).
- **Batch 3.3 — Embedded AI Concierge (08b) + Process, Connected Work, Team & Ways to Work (Sections 09–12)**
  - *Objective:* Build modular embedded LLM-style AI Concierge with mock streaming client (08b) and implement Process (09), Connected Working Experience (10), Meet Meridio + Studio Intro (11), and Launch/Grow/Scale equal-weight cards (12).
  - *Expected Files:* `src/components/concierge/*`, `src/lib/concierge/*`, `ProcessSection.tsx`, `ConnectedWorkSection.tsx`, `TeamStudioSection.tsx`, `WaysToWorkSection.tsx`.
  - *Acceptance Criteria:* Concierge renders inline (no floating button), supports starter prompts, mock streaming, follow-up chips, error/retry, and clear simulation label; Section 11 shows no inactive play button if video isn’t ready; Launch/Grow/Scale cards have strictly equal size & visual weight.
  - *Verification:* Vitest tests for concierge state machine + Playwright interactive mock-chat test on desktop & mobile.
- **Batch 3.4 — Resources Preview, FAQ, Enquiry Form & Homepage Assembly (Sections 13–16)**
  - *Objective:* Implement conditional Resources Preview (13), accessible 10-question FAQ (14), 5-field Collection Enquiry Form with mock adapter (15), and complete Homepage assembly with Footer (16).
  - *Expected Files:* `ResourcesPreviewSection.tsx`, `FaqSection.tsx`, `src/components/enquiry/CollectionEnquiryForm.tsx`, `src/lib/enquiry/*`, `src/app/api/enquiry/route.ts` (mock mode), `src/app/page.tsx`.
  - *Acceptance Criteria:* Resources preview cleanly hides when `RESOURCES_READY=false`; FAQ accordions keyboard-accessible & searchable; Enquiry form validates all 5 fields, preserves inputs on error, shows exact brief strings, has no production-country field, and marks mock submission clearly in dev.
  - *Verification:* Full homepage Playwright visual + functional + axe-core pass.

### Phase 4 — Service Detail Pages (Launch, Grow, Scale)
- **Batch 4.1 — Shared Service Page Framework & Launch (`/launch`)**
  - *Objective:* Create the reusable 7-part `ServicePageTemplate` and populate `/launch` with exact brief copy, Launch-contextualized AI Concierge, and pre-selected Launch enquiry context.
  - *Expected Files:* `src/components/service-page/ServicePageTemplate.tsx`, `src/content/services.ts`, `src/app/launch/page.tsx`.
  - *Acceptance Criteria:* Exact 4-step Launch process, scope categories, CTA (`Tell us about your first collection`), shared closing note, and prefilled stage context.
- **Batch 4.2 — Grow (`/grow`)**
  - *Objective:* Implement `/grow` using `ServicePageTemplate` with Grow copy, visual treatment, Grow-contextualized concierge, and Grow enquiry prefill.
  - *Expected Files:* `src/app/grow/page.tsx`, Grow visual assets/metadata.
- **Batch 4.3 — Scale (`/scale`)**
  - *Objective:* Implement `/scale` using `ServicePageTemplate` with Scale copy, visual treatment, Scale-contextualized concierge, and Scale enquiry prefill.
  - *Expected Files:* `src/app/scale/page.tsx`, Scale visual assets/metadata.
- **Batch 4.4 — Cross-Page Consistency & Contextual Routing**
  - *Objective:* Verify navigation active states, homepage-to-service links, cross-links between Launch/Grow/Scale, FAQ filtering per stage, and `?stage=` query propagation into `/contact`.
  - *Verification:* Playwright E2E journey across all 3 service pages on desktop & mobile.

### Phase 5 — Supporting Pages
- **Batch 5.1 — Our Work Index (`/work`) & Project Story Template (`/work/[slug]`)**
  - *Objective:* Build MDX-backed work index and 5-part project story layout (`Brief / Direction / Design decisions / Development / What we learned`) with mandatory `"Studio concept — independently developed by Meridio."` attribution support.
  - *Dependencies:* Verified studio projects/concepts (Register Items #4–5).
- **Batch 5.2 — About Us (`/about`) & Manufacturing Network (`/manufacturing-network`)**
  - *Objective:* Implement About Us (`Why we work this way / Meet the team / How we collaborate`) and Manufacturing Network (`Capability / Commercial fit / Compliance evidence / Quality approach / Ongoing follow-up`).
  - *Acceptance Criteria:* Zero fabricated supplier certifications or individual-founder headlines.
- **Batch 5.3 — Journal (`/journal`), Free Resources (`/resources`) & Contact (`/contact`)**
  - *Objective:* Build MDX Journal (3 categories), Free Resources catalog (gated so empty categories are never published), and dedicated `/contact` page hosting the approved Collection Enquiry Form with `?stage=` support.
- **Batch 5.4 — Become a Partner (`/become-a-partner`), Privacy (`/privacy`) & Terms (`/terms`)**
  - *Objective:* Build separate supplier onboarding/partner enquiry journey (distinct from buyer form) and legal page foundations clearly flagged as draft until legal copy is supplied.

### Phase 6 — Experience, Accessibility & Performance Refinement
- **Batch 6.1 — Visual Rhythm, Responsive Polish & Motion Audit**
  - *Objective:* Review every route at `375px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px`; refine typography wraps, image aspect ratios (`next/image` `sizes`), transitions, and `prefers-reduced-motion` fallbacks.
- **Batch 6.2 — Accessibility, SEO & Core Web Vitals Pass**
  - *Objective:* Full WCAG 2.1 AA audit (`axe-core` + manual keyboard/VoiceOver check), semantic heading hierarchy, OpenGraph/metadata, `sitemap.xml`, `robots.txt`, and Lighthouse score optimization.
  - *Approval:* Frontend experience sign-off gate before Phase 7 external integrations.

### Phase 7 — Live AI Concierge Integration
- **Batch 7.1 — LLM Provider Selection & Server-Side Streaming Backend**
  - *Objective:* Evaluate and select the production LLM provider (e.g., Gemini API vs Anthropic vs OpenAI based on latency, cost, streaming quality, and data-retention terms), implement `LiveLLMProvider` inside `/api/concierge` with SSE streaming and server-only credentials.
  - *Dependencies:* Phase 6 sign-off + user provider/billing approval.
- **Batch 7.2 — Grounded Knowledge Base, Guardrails, Rate Limiting & Red-Team QA**
  - *Objective:* Connect approved Meridio knowledge bundle, implement page-aware system prompts, add rate limiting & abuse protection, handle provider failures/timeouts gracefully, and run structured QA test suite (realistic visitor questions + adversarial pricing/client-fabrication/prompt-injection prompts).
  - *Acceptance Criteria:* Zero fabricated pricing, zero invented clients/certifications, zero exposed secrets, reliable graceful fallback to the enquiry form.

### Phase 8 — Zoho CRM / Zoho Forms Integration
- **Batch 8.1 — Zoho Architecture Confirmation & Secure Server-Side Integration**
  - *Objective:* Confirm Option A (Direct Zoho CRM API) vs Option B (Zoho Forms proxy) with stakeholder, configure server-side OAuth/credentials via environment variables, implement `ZohoEnquiryAdapter` with field mapping, duplicate handling, and error mapping.
  - *Dependencies:* Phase 6 sign-off + Zoho credentials & field schema from stakeholder.
- **Batch 8.2 — End-to-End CRM Verification & Supplier Workflow Routing**
  - *Objective:* Test real submissions across Home, Launch, Grow, Scale, and Contact; verify actual lead records, stage picklist values, source attribution, deduplication, and error-recovery behavior inside Zoho CRM; connect separate `/become-a-partner` destination.
  - *Acceptance Criteria:* Verified live records in Zoho CRM (not just `200 OK` frontend states).

### Phase 9 — Production Readiness & Launch
- **Batch 9.1 — Full Regression, Security & Pre-Launch Verification**
  - *Objective:* Execute full E2E suite (Playwright + axe-core + Vitest), verify all conditional content flags match confirmed business capabilities (virtual sampling, studio video, resources, comparison substantiation, legal copy), run security headers & secret-leak audit, verify production build.
- **Batch 9.2 — Deployment Preparation & Launch Acceptance Gate**
  - *Objective:* Configure staging/production environments, domain/DNS/SSL plan, monitoring/alerting, and deliver final Launch Checklist & Residual Risk Register.
  - *Approval:* **Explicit user approval required before production deployment.**

---

## 13. Asset and Business Input Register

Classification Key:
- **A** — Required before design approval (Phase 1 exit)
- **B** — Required before public launch (Phase 9 gate)
- **C** — Can be supplied later without blocking initial development
- **D** — Requires a business decision or operational confirmation

| # | Item | Class | Status | Impact & Interim Strategy |
| :--- | :--- | :---: | :---: | :--- |
| 1 | **Approved Meridio logo & visual identity assets** (SVG wordmark, icon mark, any existing brand colors/fonts) | **A** | Missing | Needed to lock final Phase 1 palette/header. Interim: clean typographic `Meridio` wordmark in proposed palette. |
| 2 | **Section 9 copy selection** (which Market Intelligence headline option to use in Section 05; whether wider-team block goes in Section 03 or 11) | **A / D** | Unresolved | Decide during Phase 1 wireframing (recommended: primary option in Section 05; wider-team capabilities in Section 11). |
| 3 | **Genuine team & working-process photography** (portraits, hands at work, fittings, studio reviews) | **B / C** | Missing | Required for Sections 03, 11, and About before launch. Interim: clearly marked studio photography placeholders during dev; never use stock portraits as Meridio’s team. |
| 4 | **Studio projects & cleared development artefacts** (sketches, fabric/color boards, tech packs, sample revision notes, sourcing sheet) | **B / C** | Missing | Required for Hero (01), Services (05), Studio Work (06), Process (09), and `/work`. Interim: clearly labelled `"Studio concept — independently developed by Meridio."` artifacts or structured wireframes. |
| 5 | **Real market-intelligence example & data sources** | **B / D** | Missing | Needed to substantiate Section 05 & Studio Work without software jargon or unsupported claims. |
| 6 | **Operational virtual-sampling / CLO 3D confirmation & real example** | **B / D** | Unresolved | **Gate:** Keep hidden from Capability Strip (02) and framed carefully until confirmed operational with a real example. |
| 7 | **Studio introduction video ("A hello from Meridio") + captions & transcript** | **C** | Missing | Not a launch blocker. Brief rule: display a real team photograph until recorded; **never** render an inactive play button. |
| 8 | **Evidence supporting the Locked Comparison Table + review of Meridio caveat sentence** | **B / D** | Unresolved | Mandatory pre-launch commercial/legal check on all 10 parameters, provider scopes, and the *"standalone specialist"* caveat sentence. Table remains unaltered until approved. |
| 9 | **Partner-assessment steps, compliance evidence & quality-check responsibilities** | **B / D** | Unresolved | Required to finalize body copy on `/manufacturing-network` and Working Standards (08). |
| 10 | **Design ownership, confidentiality & third-party asset/licence arrangements** | **B / D** | Unresolved | Required to confirm accuracy of Section 08, FAQ #7, and Terms before launch. |
| 11 | **Scope/pricing rules, cost-change approvals, revision allowances, freight & duties treatment** | **B / D** | Unresolved | Governs FAQ accuracy and AI Concierge answers (never publish unapproved fee bands). |
| 12 | **Zoho integration decision, credentials, CRM field API names & response SLA workflow** | **B / D** | Deferred (Phase 8) | Does not block Phases 1–7. Needed before Phase 8 kickoff. |
| 13 | **Separate supplier enquiry destination (`/become-a-partner`)** | **B / D** | Unresolved | Confirm where supplier applications route (separate Zoho CRM module/form or dedicated email workflow). |
| 14 | **Optional WhatsApp follow-up confirmation** | **C / D** | Unresolved | Brief notes WhatsApp is optional only when configured and never replaces saved enquiry. Omit unless explicitly approved. |
| 15 | **Privacy Policy, Terms of Use & legal entity details** (including AI Concierge data-handling disclosure) | **B / D** | Missing | Mandatory before public launch; cannot be invented. |
| 16 | **Finished Journal articles & Free Resources templates** (e.g., Collection brief worksheet, Sample review checklist, Factory quote sheet) | **C** | Missing | Non-blocking. Omit homepage Section 13 preview and empty resource categories at launch if not yet ready. |
| 17 | **Active social media account URLs** | **B / C** | Missing | Brief rule: display only active accounts in Footer (16). |
| 18 | **Production domain, hosting account & LLM provider billing account** | **B / D** | Deferred (Phases 7 & 9) | Needed prior to Phase 7 (LLM) and Phase 9 (Deployment). |

---

## 14. Risks and Mitigations

| Category | Risk | Severity | Practical Mitigation |
| :--- | :--- | :---: | :--- |
| **Visual Design** | Website drifts into looking like a Superside clone (green/lime) or a generic SaaS landing page. | High | Lock distinct Meridio Atelier palette (Ecru/Ink/Terracotta) and fashion-editorial typography in Phase 1; enforce artifact-first compositions and non-repeating section layouts. |
| **Content & Evidence** | Unverified claims (virtual sampling, comparison table, sustainability checks) published prematurely, creating legal/reputational exposure. | High | Govern conditional features via `src/content/flags.ts`; unit-test locked comparison table verbatim; require explicit sign-off on all Class B/D register items before Phase 9 deployment. |
| **Missing Real Assets** | Delayed studio photography or artifacts leaves the site visually hollow. | High | Design resilient editorial typography-led fallbacks and clearly labelled Meridio studio concept templates; never backfill with deceptive stock imagery. |
| **Responsive Design** | The 10×4 locked comparison table or embedded AI concierge breaks mobile layout or causes horizontal page overflow. | Medium | Implement sticky first-column horizontal scroll container with edge fade & swipe cue for the table; bound concierge height with internal scroll and test via Playwright at `375px`/`390px`. |
| **AI Concierge Reliability** | Live LLM hallucinates pricing, client names, certifications, or claims an enquiry was saved. | High | Strict curated knowledge bundle, low-temperature grounded prompting, explicit refusal/escalation rules, and mandatory red-team test suite in Phase 7 before launch. |
| **Security & Privacy** | Exposed LLM/Zoho keys, concierge API cost abuse (bot spam), or PII leaks. | High | Server-only Route Handlers for all secrets; Zod schema validation; rate limiting & payload caps on `/api/concierge` and `/api/enquiry`; honeypot/turnstile spam protection; zero chat-PII persistence without privacy notice. |
| **Zoho Integration** | OAuth token expiration, field-mapping mismatches, or silent lead drops causing lost enquiries. | High | Build resilient server-side token refresh, validate non-empty Zoho record ID before returning success to UI, preserve form inputs on error, add structured server error logging, and verify real CRM records in Phase 8. |
| **Performance** | Heavy high-resolution fashion photography and motion scripts degrade Core Web Vitals (LCP/CLS). | Medium | Use `next/image` with explicit dimensions and responsive `sizes`, `next/font` self-hosted Google Fonts, lazy-loaded below-fold media, minimal client JS (Server Components by default), and Lighthouse CI checks. |
| **Scope & Architecture** | Overengineering (adding Supabase/CMS/complex backend early) slows delivery and increases maintenance burden. | Medium | Strictly defer external integrations to Phases 7 & 8; keep zero database and zero external CMS at launch; gate every batch with clear scope boundaries. |

---

## 15. Testing and Quality Strategy

Every implementation batch (Phases 2–9) follows a mandatory verification gate before being marked complete:

1. **Static Verification (Every Batch):**
   - `bun run typecheck` (`tsc --noEmit`)
   - `bun run lint` (ESLint + Next.js core-web-vitals + jsx-a11y rules)
   - `bun run format:check` (Prettier)
   - `bun run build` (verify clean Next.js production compilation)
2. **Automated Unit & Contract Tests (`Vitest` + React Testing Library):**
   - **Copy & Table Fidelity Tests:** Assert the locked 10×4 comparison table dataset, coverage scores, and 10 FAQ items match the brief exactly.
   - **Form & Schema Tests:** Validate all 5 enquiry fields, optional brand field, absence of production-country field, error input-preservation, and stage prefill logic.
   - **Concierge State Tests:** Verify message ordering, streaming states, starter prompts, follow-up clicks, and error/retry recovery.
3. **Browser, Visual & Responsive Tests (`Playwright`):**
   - Automated checks at **Desktop (`1440×900`)**, **Tablet (`768×1024`)**, and **Mobile (`390×844`)**.
   - Assert zero unintended horizontal overflow across every route (verifying intentional scroll solely inside the comparison table wrapper).
   - Keyboard-only navigation tests across header dropdowns, mobile drawer, FAQ accordions, enquiry form, and concierge composer.
4. **Accessibility Audits (`@axe-core/playwright` + Manual Review):**
   - Zero critical/serious WCAG 2.1 AA violations on every route.
   - Verify `prefers-reduced-motion: reduce` behavior, focus ring visibility, form `<label>` associations, and `alt` text quality.
5. **Integration & Launch Verification (Phases 7–9):**
   - **Phase 7:** Prompt-evaluation script covering 20+ realistic buyer questions + 10 adversarial/unsupported questions (pricing, fake clients, prompt injection).
   - **Phase 8:** Live end-to-end submission verification confirming actual records in Zoho CRM + simulated failure-state tests.
   - **Phase 9:** Lighthouse performance/SEO/accessibility audit (`>= 90` targets across categories), broken-link scan, metadata/OG verification, and security header check.

---

## 16. Recommended Next Action

**Phase 0 is complete.** No code, repository, dependencies, or external integrations have been created.

### Immediate Decisions Needed From You to Authorize Phase 1:
1. **Blueprint & Stack Approval:** Confirm approval of the proposed architecture (**Next.js App Router + TypeScript + Tailwind CSS v4 + Motion + Radix UI + Bun + MDX, zero database/Supabase at launch**).
2. **Visual Identity Input:** Confirm whether Meridio already has an **approved logo / brand identity kit** to supply for Phase 1, and share initial feedback on the proposed **Atelier Ecru / Deep Ink Charcoal / Editorial Terracotta** direction (vs. **Raw Selvedge Navy** dark alternative).
3. **AI Concierge Homepage Placement:** Confirm preference for **Section 08b (between Working Standards and How It Works — exact 50% midpoint)** vs. the alternative placement below **Section 12 (Launch / Grow / Scale)**.
4. **Section 9 Copy Choices:** Confirm using *"A creative point of view. A commercial reason behind it."* inside Section 05 (Services) and placing the wider-team capabilities in Section 11 (Meet Meridio) rather than Section 03.

Once you approve Phase 0 (and share any available brand assets or preferences above), the exact next action is to execute **Phase 1 (Batch 1.1 & Batch 1.2): Creative Direction, Design System Specification & Desktop/Mobile Wireframes**—still with zero premature implementation until Phase 1 is signed off.
