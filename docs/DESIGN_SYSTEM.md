# DESIGN_SYSTEM.md

> **Project:** Personal Developer Portfolio Website — Satyajit Dalua  
> **Covers:** Step 4 (UI/UX Architecture — Design System, Colors, Typography, Layout, Responsive Behavior, Animations & Interactions)  
> **Status:** Draft — Awaiting Owner Approval Before Implementation

---

## 1. Visual Direction & Design Principles

The visual identity targets **technical authority, calm clarity, and modern developer craft** — engineered to feel credible to recruiters and software engineering interviewers.

1. **Content Over Decoration:** The dark navy canvas acts as a quiet stage so projects, architecture diagrams, and typography carry the visual energy.
2. **Restrained Accent Hierarchy:** **Cyan** (`#22D3EE`) leads primary actions, focus rings, and interactive states; **Violet** (`#A78BFA` / `#6D28D9`) provides secondary depth for AI, data, and hardware accents.
3. **Accessibility First:** As the builder of **Drishti** (assistive technology for visually impaired users), the portfolio demonstrates strict contrast, generous spacing, predictable focus states, and reduced-motion respect.
4. **Honest Visual Signals:** Clean vector/UI preview frames represent projects cleanly until real screenshots are supplied; no distracting stock illustrations or fake metrics.

---

## 2. Color System & WCAG 2.1 Contrast Verification

All text-on-surface pairs meet or exceed **WCAG 2.1 AA** (`>= 4.5:1` normal text, `>= 3.0:1` large text & UI boundaries).

| Token | Hex / Value | Role & Usage | Contrast Check |
| :--- | :--- | :--- | :--- |
| `--color-bg-canvas` | `#070B19` | Primary page background (deep midnight navy) | Baseline |
| `--color-bg-surface` | `#0F172A` | Cards, sticky nav backdrop, modals, form panel | Clear step above canvas |
| `--color-bg-surface-hover` | `#162038` | Card hover fill, active nav/filter pill | Tactile elevation |
| `--color-bg-elevated` | `#111C33` | Nested chips, code/metadata panels | Subtle 3rd layer |
| `--color-border-subtle` | `#1E293B` | Card outlines, section dividers, hairlines | Crisp structure |
| `--color-border-strong` | `#334155` | Active input dividers, muted separators | Stronger structural edge |
| `--color-border-accent` | `rgba(34, 211, 238, 0.45)` | Hover & focus contours on interactive cards | Controlled energy |
| `--color-text-primary` | `#F1F5F9` | Headings, name, key card titles, primary labels | **~17.9:1** on `#070B19` (AAA) |
| `--color-text-secondary` | `#94A3B8` | Body copy, descriptions, nav links | **~7.1:1** on `#0F172A` (AAA) |
| `--color-text-muted` | `#8496B0` | Timestamps, section indices, meta labels | **~6.0:1** on `#0F172A` (AA+) |
| `--color-accent-cyan` | `#22D3EE` | Primary buttons, focus rings, active accents, links | **~10.9:1** on `#070B19` (AAA) |
| `--color-accent-cyan-soft` | `#67E8F9` | Hover tint for primary cyan buttons | High visibility hover |
| `--color-text-on-cyan` | `#070B19` | Button text inside solid cyan surfaces | **~10.9:1** on `#22D3EE` (AAA) |
| `--color-accent-violet` | `#A78BFA` | Secondary labels, AI/hardware icons, timeline nodes | **~6.7:1** on `#0F172A` (AA+) |
| `--color-accent-violet-solid` | `#6D28D9` | Filled violet badge carrying white ink | **~7.1:1** white on `#6D28D9` (AAA) |
| `--color-status-success` | `#34D399` | Completed badges, availability dot, copy confirm | **~9.8:1** on `#0F172A` |
| `--color-status-warning` | `#FBBF24` | Prototype / in-development accent | **~11.1:1** on `#0F172A` |
| `--color-status-error` | `#F87171` | Inline form validation errors | **~6.8:1** on `#0F172A` |

> [!IMPORTANT]
> **Hard Contrast Rules:**
> - **Never** put white text on `#22D3EE` cyan buttons (`~1.8:1` — fails severely). Always use dark navy ink (`#070B19`).
> - **Never** use `#64748B` for readable body/caption text on `#0F172A` (`~3.8:1` — fails AA). Use `#8496B0` minimum for readable metadata.
> - **Never** rely on color alone for status (pair every status color with explicit text label or icon).

**Gradient Discipline:** Reserve the Cyan → Violet gradient (`#22D3EE` → `#A78BFA`) strictly for:
1. One emphasis phrase inside the Hero `<h1>`.
2. Ultra-subtle blurred radial ambient glow behind the Hero (`<= 12%` opacity).
3. A thin `2px` top highlight rule on Flagship project cards.

---

## 3. Typography System

### 3.1 Font Pairing & Loading Strategy
- **Display / Headings:** `Space Grotesk` (weights 500, 600, 700) — geometric precision tailored for developer portfolios.
- **Body / Interface:** `Inter` (weights 400, 500, 600) — optimal readability at small and medium sizes.
- **Metadata / Tech Tags / Indices:** `JetBrains Mono` (weights 400, 500) — restrained technical accent for `01 / PROJECTS`, stack chips, and status labels.
- **Fallback & Loading:** Load via Google Fonts with `display=swap` (or self-hosted `.woff2` subset files for zero external requests) paired with clean system sans/monospace fallback stacks to guarantee zero invisible text.

### 3.2 Fluid Modular Type Scale (`clamp()`)

| Role | Family | Fluid Size Range (Mobile → Desktop) | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Hero Display (`h1`)** | Space Grotesk | `2.45rem` → `4.15rem` (`39px–66px`) | 700 | `1.06` | `-0.03em` |
| **Section Title (`h2`)** | Space Grotesk | `1.875rem` → `2.75rem` (`30px–44px`) | 600 | `1.14` | `-0.025em` |
| **Card / Modal Title (`h3`)** | Space Grotesk | `1.25rem` → `1.5rem` (`20px–24px`) | 600 | `1.25` | `-0.015em` |
| **Lead / Subhead** | Inter | `1.0625rem` → `1.1875rem` (`17px–19px`) | 400 | `1.60` | `-0.005em` |
| **Body Copy** | Inter | `0.9375rem` → `1rem` (`15px–16px`) | 400 | `1.68` | `0em` |
| **UI Label / Button** | Inter | `0.875rem` → `0.9375rem` (`14px–15px`) | 500–600 | `1.40` | `0em` |
| **Mono Meta / Badge** | JetBrains Mono | `0.75rem` → `0.8125rem` (`12px–13px`) | 500 | `1.30` | `0.04em` |

**Measure Rule:** Constrain prose paragraphs to **`58–68ch`** max width for effortless recruiter scanning.

---

## 4. Layout Grid, Spacing & Elevation

### 4.1 Grid & Container Rules
- **Max Content Width:** `75rem` (`1200px`), centered horizontally.
- **Horizontal Gutters:** `20px` compact mobile → `32px` tablet → `48px` desktop.
- **Column System:** `4` columns (mobile) → `8` columns (tablet) → `12` columns (desktop), with `16px–28px` gutters.
- **Sticky Header Height:** `72px` (`4.5rem`). Every anchored section sets `scroll-margin-top: 5.5rem` so anchor jumps never hide headings beneath the header.

### 4.2 Spacing Scale (`8px` Base Grid)
- Tight micro spacing: `4px`, `8px`, `12px` (pill gaps, icon-to-label spacing).
- Component internal padding: `16px`, `20px`, `24px`, `32px` (card & modal inner space).
- Section vertical rhythm: `80px` mobile → `96px` tablet → `112px` desktop.

### 4.3 Border Radius & 3-Layer Elevation
- **Radii:** `8px` (`sm` chips/inputs) · `12px` (`md` buttons/inner blocks) · `16px` (`lg` primary cards/modals) · `9999px` (`pill` nav/filter/status badges).
- **Layer 0 (Canvas):** `#070B19` with ultra-subtle CSS grid texture (`~4%` opacity) masked toward viewport edges.
- **Layer 1 (Content Cards):** `#0F172A` with `1px solid #1E293B` border; zero heavy drop shadows.
- **Layer 2 (Overlays & Header):** Semi-transparent `#070B19`/`#0F172A` with `backdrop-filter: blur(12px)` and soft dark shadow reserved solely for sticky nav, Case Study Modal, and Resume Modal.

---

## 5. Component Specifications & Interaction States

| Component | Default | Hover (Pointer Only) | Focus-Visible | Active / Selected | Disabled |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary Button** | Solid cyan `#22D3EE`, ink `#070B19`, `>=44px` tall | Lighter cyan `#67E8F9`, subtle elevation | `2px` cyan ring, `2px` offset | Slight scale `0.99` | `50%` opacity, `not-allowed` cursor |
| **Secondary Button** | `#0F172A` fill, `#1E293B` border, `#F1F5F9` text | Border tints cyan `60%`, fill `#162038` | `2px` cyan ring, `2px` offset | Subtle press fill | `50%` opacity |
| **Filter Tab Pill** | Surface fill, subtle border, count badge muted | Border `#334155`, text `#F1F5F9` | `2px` cyan ring | Elevated fill `#162038`, cyan border `50%`, cyan count | N/A |
| **Skill Pill** | Canvas fill, `#1E293B` border, project count | Cyan border tint, `#162038` fill | `2px` cyan ring | Solid cyan fill, dark ink `#070B19`, bold | N/A |
| **Project Card** | `#0F172A`, `1px solid #1E293B`, `16:10` / `16:9` frame | `-4px` Y-lift, inner image `1.03×` zoom, radial spotlight sheen, cyan border tint | Crisp inset or outer `2px` ring on button trigger | Highlighted cyan glow when linked skill selected; `42%` opacity if dimmed | N/A |
| **Case Study Modal** | Full-height mobile sheet / `720px` max right drawer | Scrollable body, sticky header close button | Trapped inside dialog; `Esc` closes | Backdrop `80%` navy blur | N/A |
| **Form Inputs** | `#070B19` fill, `#1E293B` border, `>=46px` tall | Border `#334155` | Border `#22D3EE` + `2px` outline | Validation error: `#F87171` border + `role="alert"` message | Dimmed & read-only |

**Card Content Caps (Prevent Clutter):**
- Max **4** visible tech chips per project card (`+N` overflow indicator; full stack inside Case Study Modal).
- Max **2** short sentences in card description; deep engineering notes live inside the Case Study Modal.

---

## 6. Responsive Behavior Matrix

Mobile-first CSS rules covering **5 viewport tiers**:

| Breakpoint | Width Range | Header & Nav | Hero Layout | Projects Layout | Skills & About | Modals (Case Study / Resume) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Compact Mobile** | `360px–639px` | Wordmark + Hamburger → full-height slide drawer | 1 column; stacked full-width CTAs; overview card below | 1 column; horizontally scrollable filter strip (hidden scrollbar) | 1 column; left-aligned vertical timeline | Full-viewport `100dvh` sheet with sticky close bar |
| **Large Mobile** | `640px–767px` | Wordmark + Hamburger | 1 column; side-by-side CTAs | 1 column wide cards | 2-column skill grid | Full-width / `95%` modal height |
| **Tablet** | `768px–1023px` | Inline nav links + compact `Resume` button | Balanced stacked or light split | 2-column grid (flagships + core) | 2-column skills; About & Education stacked cleanly | Right drawer / centered dialog (`max-width: 640px`) |
| **Laptop** | `1024px–1279px` | Full inline pill nav + `Resume` button | 12-col split (`7` copy / `5` overview card) | Flagship row `2` wide cards; Core row `3` equal cards | 3-column bento (5 groups fit cleanly); About/Edu `5/7` split | Right drawer (`max-width: 720px`) |
| **Desktop Wide** | `1280px+` | Same `1200px` max container with balanced margins | Same `1200px` centered composition; ambient glow full-bleed | Generous `28px` gutters | Same balanced rhythm | Right drawer (`720px` max) |

**Mobile Engineering Safeguards:**
- Minimum **`44×44px`** tap target on every interactive button/link.
- Use **`100svh` / `100dvh`** rather than `100vh` to prevent mobile address-bar jumps.
- Explicit `aspect-ratio` / `width` & `height` attributes on every visual frame and image to guarantee **CLS < 0.05**.
- Wrap hover-only visual enhancements (card lift, spotlight sheen, arrow nudge) inside **`@media (hover: hover) and (pointer: fine)`** so touch screens never suffer sticky hover states.

---

## 7. Animations & Interactions Specification

### 7.1 Motion Physics & Performance Rules
- **Animate strictly GPU-composited properties:** `transform` and `opacity` (never `width`, `height`, `top`, `left`, or animated large blur radius).
- **Single cohesive easing curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (smooth, confident settle with zero bouncy gimmicks).
- **Duration Budget:**
  - Micro-interactions (hover, color, arrow nudge, tab indicator): `160ms–220ms`
  - Filter reflow / modal open: `260ms–320ms` (modal exit faster: `180ms–220ms`)
  - Scroll section reveals: `450ms–550ms` (`16px–20px` translate + fade, triggered **once** so scrolling back never flickers)

### 7.2 Interaction Inventory

| Element | Trigger | Behavior | Guardrail |
| :--- | :--- | :--- | :--- |
| **Hero Entrance** | Page load | Gentle staggered fade/rise (`0ms`–`280ms`, total settle `< 0.75s`) | Content legible at paint; no splash screen/preloader |
| **Ambient Mesh Glow** | Continuous | Very slow subtle translate/scale drift behind hero | Pure CSS `transform`; static under reduced motion |
| **Sticky Header** | `scrollY > 36px` | Smooth background opacity + hairline border fade | Passive scroll listener |
| **Scroll-Spy Active Pill** | Section intersection | Active nav link transitions crisply via `IntersectionObserver` | Throttled natively by browser observer |
| **Project Card Hover** | Pointer hover/move | Subtle `-4px` lift, `1.03×` image zoom, soft cursor-tracked radial glow | Wrapped inside `@media (hover: hover) and (pointer: fine)` |
| **Project Filter Switch** | Tab click | Filtered cards fade/scale in smoothly; live count announced | Fixed aspect ratios prevent layout thrash |
| **Skill Cross-Highlight** | Skill pill click | Matching project cards glow softly; non-matches dim gently to `0.42` opacity | Clear reset button; keyboard operable |
| **Copy Email Feedback** | Click | Icon swaps `Copy` → `Check` with emerald tint for `2.2s` | Announced via `aria-live="polite"` |
| **Reduced Motion Mode** | OS Preference | `@media (prefers-reduced-motion: reduce)` collapses all transforms/animations to instant state changes | Full WCAG 2.3.3 compliance |

---

## 8. Print Stylesheet Direction (`css/print.css`)

- Forces crisp white background (`#FFFFFF`) and dark slate text (`#0F172A`) on `@page { size: A4; margin: 14mm; }`.
- Hides sticky navigation, decorative backgrounds, interactive filter tabs, modals' chrome, and footer buttons during printing.
- Ensures the printable fallback **Resume Summary Sheet** exports cleanly as a single crisp PDF page with no clipped borders.

---

*Next Document:* [DEVELOPMENT_ROADMAP.md](file:///C:/Users/gunan/.gemini/antigravity/brain/cf7ea1b3-f414-4a56-92b9-e9efea7f02cf/DEVELOPMENT_ROADMAP.md)
