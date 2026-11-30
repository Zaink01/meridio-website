# Meridio — Phase 1 (Batch 1.2): Desktop/Mobile Wireframes & Embedded AI Concierge UX

**Status:** Phase 1 Design Deliverable — Awaiting Visual & Wireframe Approval (Zero application code written)  
**Companion Deliverable:** [phase-1-visual-identity.md](./phase-1-visual-identity.md)  
**Authoritative Brief:** [Meridio-Website-Content-and-Design-Brief.md](./Meridio-Website-Content-and-Design-Brief.md)

---

## 1. Visual Design Boards (Mid-Page Rhythm, AI Concierge, Service Template & Mobile)

### 1.1 Mid-Page Editorial Cadence (Sections 05, 06 & 07)
![Meridio Mid-Page Editorial Rhythm — Services, Studio Work & Locked Comparison Table](./assets/meridio_editorial_ui_board_v2_1795890100730.jpg)

> [!IMPORTANT]
> **Editorial Governance Note on Visual Mockup:** This art-direction board illustrates surface alternation, typography, and highlight-column contrast. During implementation (Phase 3), **Section 06 (Studio Work)** will use asymmetric varied-proportion project tiles as specified in the wireframe below, and **Section 07 (Compare Your Options)** will strictly render all **10 verbatim locked parameters**, exact provider columns, every `✓`/`✕`, exact coverage scores (`10/10`, `4/10`, `6/10`, `4/10`), and all four `What to weigh` caveats unchanged.

### 1.2 Embedded LLM-Style AI Concierge (Section 08b — Desktop)
![Meridio Section 08b — Embedded LLM-Style Studio Concierge](./assets/meridio_section_08b_concierge_ui_1795890069078.jpg)

### 1.3 Service-Page Template (Desktop) & Mobile `390px` Experience Board
![Meridio Launch Service Page Template & Mobile 390px Navigation, Comparison Table, and Concierge](./assets/meridio_ui_presentation_board_final_1795890110363.jpg)

> [!IMPORTANT]
> **Copy Governance Note:** Small illustrative text inside the rendered mockup thumbnails (e.g., sample style counts/timelines in the mobile concierge preview or abbreviated mobile table rows) is strictly visual composition filler. Live implementation will exclusively use the verbatim approved brief copy, locked 10×4 comparison parameters, and grounded concierge responses that **never** fabricate style counts, timelines, or pricing.

---

## 2. Navigation & Header Wireframe (Desktop & Mobile)

### 2.1 Desktop Sticky Header (`1440px`, height `72px`)
```text
┌──────────────────────────────────────────────────────────────────────────────────────────┐
│  MERIDIO             Services ⌄   Ways to work ⌄   Our work   Why Meridio ⌄   Resources ⌄   [ Let's talk ] │
└──────────────────────────────────────────────────────────────────────────────────────────┘
  Left (Wordmark)             Center-Right (5 concise groups, 14px Plus Jakarta Sans)      Terracotta Pill CTA
```
- **Scroll Behavior:** Sits flush atop the dark Hero (`--surface-dark`) at `y = 0`; gains a crisp `1px` bottom hairline (`--border-dark`) and subtle backdrop blur on scroll. On light-hero pages (`/launch`, `/grow`, `/scale`, `/work`, `/about`, `/contact`), transitions cleanly with high-contrast ink/ecru header tokens.
- **Dropdown Panels (`Services`, `Ways to work`, `Why Meridio`, `Resources`):**
  - Open directly below the `72px` header as a clean, full-width warm Atelier Ecru (`#F6F3EE`) drawer with subtle page backdrop dimming (`rgba(22, 20, 19, 0.28)`).
  - Each dropdown displays 2–4 concise links with a 1-line practical description (no bloated SaaS mega-menu grids).
  - Full keyboard accessibility: `Enter`/`Space` opens, `ArrowDown`/`Tab` traverses links, `Escape` closes and returns focus to trigger.
- **Explicit Exclusions [Brief-Backed]:** Zero `Sign in` / `Login` button; zero public `Pricing` nav item.

### 2.2 Mobile Header & Navigation Drawer (`390px`, bar height `64px`)
```text
Closed Bar:
┌─────────────────────────────────────────┐
│  MERIDIO              [Let's talk]  [≡] │  ← Compact pill + 44×44px menu button
└─────────────────────────────────────────┘

Open Full-Screen Drawer (Atelier Ecru #F6F3EE):
┌─────────────────────────────────────────┐
│  MERIDIO                            [✕] │  ← Dark top bar, 44×44px close target
├─────────────────────────────────────────┤
│  Services                             ⌄ │  ← Expandable accordion (4 anchors)
├─────────────────────────────────────────┤
│  Ways to work                         ⌄ │  ← Expandable (Launch / Grow / Scale)
├─────────────────────────────────────────┤
│  Our work                             → │  ← Direct route (/work)
├─────────────────────────────────────────┤
│  Why Meridio                          ⌄ │  ← Expandable (How we work / Team / Standards)
├─────────────────────────────────────────┤
│  Resources                            ⌄ │  ← Expandable (Journal / Free resources)
├─────────────────────────────────────────┤
│                                         │
│  [          Let's talk               ]  │  ← Full-width Terracotta CTA (48px tall)
└─────────────────────────────────────────┘
```

---

## 3. Complete 16-Section Homepage + Section 08b Wireframe Architecture

### 3.1 Full-Page Surface & Layout Alternation Map
No two consecutive sections share the same layout pattern or flat card grid.

| Seq | Section | Surface | Desktop Layout Pattern (`12-col`) | Mobile Stacking (`390px`) |
| :---: | :--- | :--- | :--- | :--- |
| **01** | Hero & Visual Showcase | **Dark** | 6-col copy left + 6-col staggered 4-artifact collage right → full-bleed horizontal artifact showcase below fold | Copy + stacked CTAs → horizontal scrollable artifact strip |
| **02** | Capability Strip | **Light Ecru** | Single quiet centered hairline strip (`5` or `6*` labels) | Slow optional marquee w/ Pause button (or wrapped static pills under reduced motion) |
| **03** | Dedicated Team | **Light Ecru** | 7-col editorial statement & dual-situation callout + 5-col studio pod role diagram | Stacked statement → compact pod role card → button |
| **04** | Working Benefits | **Warm Sand** | 4-col sticky intro left + 8-col 2×2 hairline-divided editorial grid right | Stacked intro → 4 single-column hairline blocks |
| **05** | Services *(+ Sec 9 MI)* | **Light Ecru** | Full-width expanded Market Intelligence feature card + interactive split selector for remaining 4 services | Stacked Market Intelligence card → 4 expandable/readable service cards |
| **06** | Studio Work | **Dark** | Asymmetric 12-col bento (7-col wide range board + 5-col tall tech pack + full/split fit revision tile) | Single-column large inspectable artifact cards with captions below |
| **07** | Compare Your Options | **Light Ecru** | Full-width locked 10×4 matrix; **Meridio team** column in Terracotta Blush (`#F4E4DE`) + top accent bar | Sticky left parameter column (`150px`) + horizontal scroll for 4 provider columns + right-edge fade & `Swipe to compare →` cue |
| **08** | Working Standards | **Dark** | Intro header + 4-column equal-weight editorial pillars separated by top hairlines | 2×2 on tablet → 4 stacked hairline blocks on mobile |
| **08b** | **Embedded AI Concierge** | **Warm Sand** | Centered max-`920px` Atelier Ecru elevated studio chat frame (`1px` hairline) | Full-width edge-padded chat frame (`16px` input, `44px` send target) |
| **09** | How It Works | **Light Ecru** | 4 numbered (`01`–`04`) alternating 50/50 step-and-artifact rows with mono step index | Vertical numbered list (`01`–`04`) with compact artifact preview beneath each step |
| **10** | Connected Working | **Warm Sand** | Compact centered frustration intro + 5 chips → 2-column side-by-side comparison panels | Frustration intro + wrapped chips → `When you're joining every dot` stacked above `With your Meridio team` |
| **11** | Meet Meridio + Studio *(+ Sec 9 Team)* | **Light Ecru** | 6-col collective intro + 6-col grouped 6-capability matrix → full-width Studio photo/video feature | Stacked team intro → grouped capability rows → 16:9 real team photo (no fake play button) |
| **12** | Ways to Work | **Dark** | 3 **strictly equal-size, equal-weight** elevated dark columns (`Launch` / `Grow` / `Scale`) + shared footer notes | 3 equal-weight stacked cards with clear stage headings & CTAs |
| **13** | Resources Preview | **Light Ecru** | 3-column editorial article/template grid *(conditionally omitted when `RESOURCES_READY=false`)* | Single-column editorial list *(omitted if no finished content)* |
| **14** | FAQ | **Warm Sand** | 4-col sticky heading left + 8-col 10 accessible hairline accordions right | Stacked heading → 10 full-width accordions (`48px` min tap height) |
| **15** | Enquiry | **Light Ecru** | 5-col warm invitation left + 7-col clean elevated 5-field form right | Invitation copy → full-width stacked 5-field form |
| **16** | Footer | **Dark** | Generous pre-footer CTA (`Let’s give your collection a team.`) → hairline → 4 link columns → bottom bar | Pre-footer CTA (full-width button) → collapsible mobile link accordions → copyright |

### 3.2 Detailed Section-by-Section Wireframe Schematics

#### Sections 01–04: Opening Experience
```text
[01 — HERO (Dark Surface)]
┌─────────────────────────────────────────┬───────────────────────────────────────┐
│  YOUR COLLECTION. OUR TEAM.             │  ┌──────────────┐  ┌────────────────┐ │
│  You have a collection in mind.         │  │ Coat Sketch  │  │ Tech Spec Flat │ │
│  Let's *make it happen.*                │  └──────────────┘  └────────────────┘ │
│  Research, design, sampling and         │  ┌──────────────┐  ┌────────────────┐ │
│  production support, with one team...   │  │ Fabric Board │  │ Studio Fitting │ │
│  [ Tell us what you're working on ]     │  └──────────────┘  └────────────────┘ │
│  See how we work (underlined)           │                                       │
│  From the first idea to final checks.   │                                       │
└─────────────────────────────────────────┴───────────────────────────────────────┘
  ↓ Continuation: horizontal full-bleed strip of 4–5 additional real studio artefacts

[02 — CAPABILITY STRIP (Light Ecru, 1px top/bottom hairlines)]
  Market intelligence · Collection design · [Virtual sampling*] · Technical development · Sourcing · Production coordination
  (*Gated by VIRTUAL_SAMPLING_CONFIRMED flag — omitted until confirmed operational)

[03 — DEDICATED TEAM (Light Ecru)]
┌───────────────────────────────────────────────┬─────────────────────────────────┐
│  MEET YOUR EXTENDED TEAM                      │  ┌───────────────────────────┐  │
│  More hands. *Fewer handovers.*               │  │ YOUR MERIDIO POD          │  │
│  Your Meridio pod brings designers,           │  │  • Design Lead (1 contact)│  │
│  merchandising support and a design lead...   │  │  • Designers              │  │
│  ┌─────────────────────┬────────────────────┐ │  │  • Merchandising Support  │  │
│  │ Starting from       │ Already have a     │ │  │  ───────────────────────  │  │
│  │ scratch? (First)    │ team? (Extended)   │ │  │  Connected around your    │  │
│  └─────────────────────┴────────────────────┘ │  │  collection               │  │
│  [ Find your way to work with us ]            │  └───────────────────────────┘  │
└───────────────────────────────────────────────┴─────────────────────────────────┘

[04 — WORKING BENEFITS (Warm Sand)]
┌──────────────────────────┬─────────────────────────────┬────────────────────────┐
│  AROUND YOUR COLLECTION  │  01 People who know         │  02 A plan you can     │
│  A team that knows       │     your brief              │     follow             │
│  what's happening next.  ├─────────────────────────────┼────────────────────────┤
│  You shouldn't have to   │  03 Costs you can           │  04 Work you can       │
│  re-explain your brand…  │     question                │     review             │
│  Small line: We agree…   └─────────────────────────────┴────────────────────────┘
```

#### Sections 05–08: Services, Studio Proof, Locked Comparison & Standards
- **05 — Services (`#services`):**
  - Expanded lead spotlight integrates the approved Section 9 Market Intelligence pair: **`A creative point of view. A commercial reason behind it.`** + subheading (*"We bring market data, competitor analysis and trend forecasting into your collection decisions..."*) paired directly with Card 1 (*"A feel for what’s next. The data to back it."*) and a real range/trend/price-architecture artifact visual.
  - Interactive selector on desktop (4 remaining services: *Build the collection*, *Work through the sample*, *Find the right production fit*, *Keep production moving*) updates the right-hand artifact preview smoothly; stacks into clean, scannable cards on mobile. Anchor targets (`#service-intelligence`, `#service-design`, `#service-sampling`, `#service-sourcing`) serve header dropdown links directly.
- **06 — Studio Work:**
  - Asymmetric 12-column bento on Dark surface: Row 1 pairs a **7-column wide tile** (*The thinking behind the range*) with a **5-column vertical tile** (*The details that make it workable*); Row 2 displays a wide editorial feature tile (*What changed after the fitting*) alongside summary metadata and the `Explore our studio work` CTA.
  - Displays `"Studio concept — independently developed by Meridio."` cleanly beneath any self-initiated work.
- **07 — Compare Your Options (LOCKED 10×4 TABLE):**
  - Strictly preserves all 10 rows in original order, 4 provider columns (`Meridio team` | `Manufacturer` | `Sourcing & production agent` | `Freelance apparel designer`), exact `✓`/`✕` cells, `Coverage score` (`10/10`, `4/10`, `6/10`, `4/10`), and `What to weigh` row.
  - **Visual Hierarchy:** `Meridio team` column uses `--accent-tint` (`#F4E4DE`) background with a `3px` solid terracotta top bar (`--accent-primary`) and crisp bold typography; sibling columns remain neutral ecru with `1px` hairlines.
  - **Mobile (`390px`) Mechanics:** First column (`What your brand gets`) uses `position: sticky; left: 0; z-index: 2` (`148px` width with crisp right hairline & subtle scroll shadow) while the 4 provider columns scroll smoothly horizontally (`min-width: 680px` inner table), accompanied by a visible right-edge gradient fade and a quiet mono cue: `Swipe to compare providers →` (no full-page horizontal overflow!).
- **08 — Working Standards (`#working-standards`):**
  - Contrasting Dark surface with 4 equal columns (`Clear costs`, `Your ideas, protected`, `Supplier claims, checked`, `Quality, followed through`) topped by `1px` hairlines and a prominent underlined link: `How we assess production partners →` (`/manufacturing-network`).

#### Section 08b: Embedded LLM-Style AI Concierge *(Detailed Spec in Section 4 below)*

#### Sections 09–12: Process, Connected Work, Team & Ways to Work
- **09 — How It Works (`#how-it-works`):**
  - 4 horizontal split rows (`01 — Tell us what you have in mind` through `04 — Keep production on track`), each pairing crisp mono step numerals + copy on one side with a real development artifact on the other (brief worksheet → trend/range board → tech pack/fit sheet → production tracking sheet). Subtle contextual line clarifies brands can enter at any stage. Ends with `Talk us through your collection` CTA.
- **10 — Keep the Work Connected:**
  - Compact 2-beat band on Warm Sand: Beat 1 (*Sound familiar? / The collection is yours. So is everyone’s follow-up.*) + 5 hairline chips (`Scattered feedback`, `Sample revisions`, `Unclear costs`, `Supplier chasing`, `Shifting dates`) + *"That’s where we come in."* Beat 2 (*Keep the work connected / Less chasing. More progress.*) with clean side-by-side 2-panel comparison (`When you’re joining every dot` in muted tone vs. `With your Meridio team` in crisp elevated Atelier Ecru with subtle terracotta left rule).
- **11 — Meet Meridio + Studio Introduction (`#team`):**
  - **Part A (Collective Intro + Approved Section 9 Wider-Team Capabilities):** Left column holds *"Meet the team behind the work."* + approved body + `Get to know us` CTA (`/about`). Right column presents **`The thinking behind the collection. The people to bring it to life.`** and the 6 capability areas grouped cleanly along the collection journey (`Creative design & strategy` → `Market intelligence & forecasting` → `Merchandising & technical dev` → `Pattern development` → `Graphics & virtual sampling*` → `Sourcing, production & ops`), with note that pod composition is shaped around agreed scope.
  - **Part B (Come Into the Studio):** Full-width 16:9 media frame (`A hello from Meridio`). Controlled by `STUDIO_VIDEO_READY`: displays a **real studio team photograph with zero play button** until the captioned video + accessible transcript are recorded.
- **12 — Ways to Work (Launch / Grow / Scale):**
  - Dark surface with 3 **strictly identical-width, equal-height, equal-prominence** cards (`--surface-dark-elevated` with `1px` border). Each shows stage name, headline, body, 3 focus bullets, and an equal-weight CTA (`Explore Launch`, `Explore Grow`, `Explore Scale`). Zero "Most Popular" badges, zero pricing numbers, zero visual demotion of Launch or Grow.
  - Below the 3 cards: centered shared line (*"The stage changes. The care, clarity and accountability stay."*), pricing line (*"We’ll agree the scope and fees after understanding your collection."*), and interactive prompt (*"Not sure where you fit? Tell us what’s on your plate."* → smooth-scrolls to `#enquiry` or opens Concierge).

#### Sections 13–16: Resources, FAQ, Enquiry & Footer
- **13 — Resources Preview:** Conditionally rendered **only** when `RESOURCES_READY` is true and at least one published Journal article or finished Free Resource exists. Displays 3 clean editorial cards (date, category tag, headline, Meridio interpretation snippet) + `Explore the journal` · `Browse free resources`.
- **14 — FAQ:** Sticky left column (`A FEW THINGS YOU MIGHT BE WONDERING / Let’s clear those up.`) + right column with all 10 verbatim Q&As using accessible Radix Accordions (`1px` hairline dividers, smooth `+`/`−` rotation, DOM-searchable text even when collapsed via `hidden="until-found"` where supported).
- **15 — Enquiry (`#enquiry`):**
  - 5-col invitation left (`LET’S TALK ABOUT YOUR COLLECTION / What are you working on?`) + 7-col crisp elevated Atelier Ecru (`#FAF8F5`) form panel right.
  - Exact 5 fields:
    1. `Your name` (required text input)
    2. `Email address` (required email input)
    3. `Brand name or website` (explicit `Optional` tag)
    4. `Where are you right now?` (accessible radio card group: `Planning my first collection` / `Growing an existing brand` / `Managing more collections or production` — auto-preselected when arriving from Launch/Grow/Scale, always editable)
    5. `What would you like help with?` (textarea with exact placeholder: *"Tell us what you’re making, where you’re stuck and any dates you’re working towards."*)
  - **Strict Form States:**
    - Default button: **`Send my enquiry`** (Terracotta pill)
    - Submitting: **`Sending…`** (disabled button with subtle spinner; inputs locked)
    - Success (only after server confirms persistence): replaces form cleanly with **`Your enquiry is in.`** + exact body copy (*"Thanks for telling us about your collection. We’ll review it and get back to you by email to discuss the next step."*)
    - Error: inline terracotta-red alert banner above button (**`Your enquiry couldn’t be sent. Please try again.`**) while **preserving 100% of entered field values**
    - Privacy line beneath button: **`We’ll use these details to respond to your enquiry. Read our Privacy Policy.`** (links to `/privacy`)
- **16 — Footer:**
  - Dark surface closing band: oversized editorial CTA block (`Let’s give your collection a team.` + `Start the conversation`), hairline divider, 4 structured link columns (**Work with us:** Launch, Grow, Scale, Contact · **Explore:** Our work, About us, Manufacturing network · **Resources:** Journal, Free resources · **Company:** Become a partner, Privacy, Terms), active social links only, and dynamic `© {currentYear} Meridio Global.` copyright. On mobile (`390px`), the 4 link groups collapse into tidy accordions.

---

## 4. Embedded LLM-Style AI Concierge (Section 08b) — Complete UX Specification

### 4.1 Core UX Principles
- **Scroll-Native, Never Floating:** Lives strictly inside the normal page flow at **Section 08b** (homepage) and **between Steps 5 & 6** on Launch, Grow, and Scale pages. Zero bottom-right chat launcher, zero floating bubble, zero modal takeover, zero human avatar.
- **No Scroll Hijacking:** Starts compact (`~360px` tall in its initial state with starter chips and composer) so scrolling past it feels effortless. Once a visitor starts a conversation, the message thread expands smoothly up to a bounded max height (`480px` desktop / `420px` mobile) with internal scroll and `overscroll-behavior: contain` only when actively scrolling inside an overflowed thread.
- **Familiar LLM Clarity in Meridio’s Editorial Voice:** Users immediately recognize modern conversational UX (prompt chips → clean user/assistant turn hierarchy → streaming prose → contextual follow-up chips → prominent composer), styled seamlessly in Meridio’s Atelier Ecru, Warm Sand, Ink, and Terracotta tokens.

### 4.2 Complete State Machine

```mermaid
stateDiagram-v2
    [*] --> Idle: Section renders (compact)
    Idle --> Streaming: User clicks starter chip or submits prompt
    Streaming --> Active: Stream completes + follow-ups & link cards render
    Streaming --> Active: User clicks Stop generation (partial preserved)
    Streaming --> Error: Network timeout / API error / rate limit
    Error --> Streaming: User clicks Retry (prompt preserved)
    Error --> Idle: User clicks Clear chat
    Active --> Streaming: User clicks follow-up chip or submits new message
    Active --> Idle: User clicks Clear chat
```

| State | Visual & Behavioral Specification |
| :--- | :--- |
| **1. Idle / Empty** | Shows `STUDIO CONCIERGE` mono eyebrow, concise headline, 1-line groundedness subcopy, 3–4 clickable starter prompt pills, and the prominent composer bar. No blank empty box. |
| **2. Streaming / Generating** | User message immediately appends right-aligned in Warm Sand (`#EDE7DD`). Left-aligned `M` monogram appears with accessible `aria-live="polite"` streaming text and a quiet `Stop` button replacing `Send`. |
| **3. Active / Completed Turn** | Renders crisp markdown (short paragraphs, concise bullets — max 3–4 short blocks for scannability), followed by **1 contextual deep-link card** (e.g., `Explore Grow →` or `Go to collection enquiry →`) and **2 clickable follow-up prompt pills**. `Clear chat` link appears in top-right header. |
| **4. Error / Rate-Limit** | Displays a calm inline bordered notice (`We couldn’t reach the studio desk right now.`) with a `Try again` button (re-submitting the preserved prompt) and a direct fallback link (`Send a collection enquiry instead →`). Never wipes conversation history. |
| **5. Unverified / Out-of-Scope Question** | When asked for exact pricing, guaranteed sales forecasts, client names, or unconfirmed capabilities, responds transparently in Meridio’s direct voice and offers a direct link to the enquiry form without pretending an enquiry was submitted. |
| **6. Dev / Preview Simulation (Phases 3–6)** | Displays a subtle mono footer note inside the frame: `Interactive preview mode — simulated studio responses until live AI integration (Phase 7).` |

### 4.3 Context-Aware Adaptation Across Pages

| Route | Context Key | Starter Prompt Chips (3–4 per page) | Primary Routing Deep Links |
| :--- | :---: | :--- | :--- |
| **Home (`/`)** | `home` | *"I’m planning my first collection — where do we start?"* · *"We already have a design team — how do you fit in?"* · *"How does market intelligence inform a range?"* · *"How does Meridio compare to a sourcing agent?"* | `/launch`, `/grow`, `/scale`, `#enquiry` |
| **Launch (`/launch`)** | `launch` | *"I only have references and an idea — is that enough?"* · *"What happens during sample reviews?"* · *"How do you protect our design ownership?"* | `#enquiry` (stage=launch), `/work` |
| **Grow (`/grow`)** | `grow` | *"Can Meridio join mid-collection without restarting?"* · *"Can you work with our existing factory?"* · *"How do our designers collaborate with your pod?"* | `#enquiry` (stage=grow), `/manufacturing-network` |
| **Scale (`/scale`)** | `scale` | *"How do you coordinate overlapping seasonal calendars?"* · *"How are quality checks and delivery delays tracked?"* · *"How does one design lead keep suppliers aligned?"* | `#enquiry` (stage=scale), `/manufacturing-network` |

---

## 5. Shared Service-Page Template Wireframe (Launch, Grow, Scale)

All three service pages share one reusable 7-part architectural template (`ServicePageTemplate`) plus the contextual embedded AI Concierge, ensuring visual consistency without artificial tier differences.

### 5.1 Template Wireframe Structure
```text
1. EDITORIAL HERO (Light Ecru)
   Eyebrow (Stage) · Oversized H1 · Concise Intro · Terracotta Primary CTA (scrolls to inline Enquiry w/ stage preselected)
   + Right-hand stage-relevant fashion artifact frame

2. WHERE WE BEGIN (Warm Sand, 2-col editorial strip)
   "Where we begin" heading left | Practical starting-point paragraph right

3. FOUR-STEP PROCESS (Light Ecru, 2×2 desktop editorial grid / stacked mobile)
   [01] Step + Artifact   |   [02] Step + Artifact
   [03] Step + Artifact   |   [04] Step + Artifact

4. WHAT YOUR SCOPE CAN INCLUDE (Dark Surface, high-contrast scannable checklist)
   Left: Heading + "Proposed scope categories, agreed around your brief."
   Right: Clean hairline-divided scope list (never framed as rigid package inclusions)

5. WHAT THIS MEANS FOR YOU (Light Ecru, large editorial statement)
   Practical outcome statement + Shared Closing Note:
   "We’ll agree the team, deliverables, review rounds and fees around your brief."

5b. CONTEXTUAL EMBEDDED AI CONCIERGE (Warm Sand)
    Reuses <ConciergeSection pageContext="launch|grow|scale" /> with stage-specific starter prompts

6. RELEVANT STUDIO ARTEFACT & STAGE FAQ (Light Ecru)
   1 inspectable studio artifact relevant to the stage + 4–5 filtered FAQs (accessible accordions)

7. INLINE COLLECTION ENQUIRY (Warm Sand / Elevated Ecru Form)
   Same 5-field CollectionEnquiryForm with "Where are you right now?" pre-selected to the page's stage (editable)
```

### 5.2 Stage-by-Stage Content Mapping (Verbatim Brief Alignment)

| Template Slot | Launch (`/launch`) | Grow (`/grow`) | Scale (`/scale`) |
| :--- | :--- | :--- | :--- |
| **Eyebrow** | `YOUR FIRST COLLECTION` | `MORE SUPPORT FOR WHAT’S NEXT` | `MORE COLLECTIONS. A CLEARER VIEW.` |
| **Headline** | *Let’s turn the idea into something you can hold.* | *Your next collection shouldn’t stretch your team thin.* | *Keep the detail in view as your brand grows.* |
| **4-Step Process** | 1. Build the direction · 2. Develop the styles · 3. Review the samples · 4. Prepare for production | 1. Get familiar · 2. Share the workload · 3. Keep feedback connected · 4. Carry the learning forward | 1. Map the workload · 2. Coordinate development · 3. Align production · 4. Track the moving parts |
| **Primary CTA** | `Tell us about your first collection` | `Tell us where you need support` | `Talk us through your collections` |
| **Enquiry Prefill** | `Planning my first collection` | `Growing an existing brand` | `Managing more collections or production` |

---

## 6. Supporting Pages Wireframe Summary

- **Our Work (`/work`) & Project Story (`/work/[slug]`):** Asymmetric editorial gallery on Light Ecru with compact category tags and mandatory `"Studio concept — independently developed by Meridio."` badges where applicable. Each project story follows a structured 5-chapter reading layout: **Brief → Direction → Design decisions → Development → What we learned**, with large inspectable artifact spreads and a closing enquiry CTA.
- **About Us (`/about`):** Editorial hero (*"Good collections take people who talk to each other."*) → **Why we work this way** (asymmetric text/photo split) → **Meet the team** (collective roles & photography, no founder spotlight) → **How we collaborate** → CTA (`Tell us what you’re building`).
- **Manufacturing Network (`/manufacturing-network`):** Hero (*"The right factory starts with the right questions."*) → 5 structured hairline pillars (**Capability**, **Commercial fit**, **Compliance evidence**, **Quality approach**, **Ongoing follow-up**) pairing real assessment explanations with zero fabricated certifications → CTA (`Let’s discuss your production needs`).
- **Journal (`/journal`) & Free Resources (`/resources`):** Clean editorial index with 3 Journal categories (`Market notes`, `Design & development`, `Sourcing & production`) and practical download cards for Free Resources (*Collection brief worksheet*, *Sample review checklist*, *Factory quote comparison sheet*) — strictly hidden/gated until real finished content exists.
- **Contact (`/contact`):** Focused full-page layout hosting the exact 5-field Collection Enquiry Form (honoring `?stage=` query parameters) paired with clear response expectations (no production-country field).
- **Become a Partner (`/become-a-partner`):** Visually distinct supplier onboarding page linked exclusively from the Footer (`Company` column), collecting factory/supplier capability details in a completely separate form workflow from buyer collection enquiries.
- **Privacy (`/privacy`) & Terms (`/terms`):** Clean long-form single-column legal typography (`65ch` measure) clearly marked as draft foundation until approved legal copy is delivered.

---

## 7. Phase 1 Sign-Off Checklist (Approval Required Before Phase 2)

Please review both Phase 1 deliverables ([phase-1-visual-identity.md](./phase-1-visual-identity.md) and this wireframe spec) and confirm:

1. **Selected Color Direction:** Choose **Direction A (Atelier Ecru / Deep Ink Charcoal / Editorial Terracotta)** *(recommended for maximum photography neutrality)* or **Direction B (Raw Selvedge Navy / Atelier Ecru / Editorial Terracotta)**.
2. **Typography & Temporary Wordmark:** Approve `Newsreader` + `Plus Jakarta Sans` + `IBM Plex Mono` and the temporary tracked-serif `MERIDIO` wordmark + `M` concierge monogram.
3. **16-Section Homepage + Section 08b Wireframe:** Approve the section alternation rhythm, mobile sticky-column comparison table UX, and embedded AI Concierge interaction design.
4. **MDX Strategy:** Confirm proceeding with **Typed TS + Local MDX** (no CMS at launch) behind a clean repository abstraction.
5. **Phase 2 Authorization:** Explicitly authorize **Phase 2 (Batch 2.1 & Batch 2.2)** when ready to initialize the Next.js + TypeScript + Tailwind v4 + Bun repository and build the design system, header, and footer.
