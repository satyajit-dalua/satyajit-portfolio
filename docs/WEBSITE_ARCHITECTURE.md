# WEBSITE_ARCHITECTURE.md

> **Project:** Personal Developer Portfolio Website — Satyajit Dalua  
> **Covers:** Step 2 (Website Structure), Step 3 (Technology Selection), Step 5 (Technical Architecture), Step 6 (Feature Planning)  
> **Status:** Draft — Awaiting Owner Approval Before Implementation

---

## 1. Single-Page vs. Multi-Page Evaluation (Step 2)

| Criterion | Single-Page + Modals *(Recommended)* | Multi-Page (`index.html`, `projects.html`, etc.) |
| :--- | :--- | :--- |
| **Recruiter Scan Speed** | **Excellent:** linear top-to-bottom scan in 10 seconds with zero page-load friction. | Slower: forces clicks and repeated layout reloads to see skills, projects, and education. |
| **Content Volume Fit** | **Ideal** for 5 projects, 12 skills, and 2 education credentials — no thin/empty pages. | Risk of sparse pages (`education.html` or `about.html` feeling half-empty). |
| **Maintenance in Vanilla JS** | **Low effort:** one shared header/footer in `index.html`; zero duplicated markup across pages. | Higher effort: nav/footer updates must be synchronized across every HTML file manually. |
| **Deep Linking & Case Studies** | Supported cleanly via URL hashes (`#projects`, `#skills`) and an optional hash-linked Case Study modal (`#project=drishti`). | Each project gets its own URL for search indexing, helpful once you have 10+ long articles. |
| **Future Upgrade Path** | Cleanly extendable later by exporting dedicated `projects/<slug>.html` pages while keeping the shared CSS tokens and data files. | Already split, adding overhead before needed. |

**Architectural Decision:** Build a **single-page scrolling portfolio with hash navigation, scroll-spy active indicators, and accessible overlay modals** for **Project Case Studies** and **Resume PDF Viewing**. Once the portfolio grows past 8–10 deep case studies or adds technical blog posts, promote individual case studies into standalone static HTML pages reusing the exact same CSS and data layer.

---

## 2. Website Structure & Section Blueprint (Step 2)

```mermaid
flowchart TD
    Skip["Skip to Main Content Link"] --> Header["Sticky Header & Nav + Resume CTA"]
    Header --> Hero["1. Hero Section (#home)"]
    Hero --> Highlights["2. Quick Highlights Strip"]
    Highlights --> About["3. About Section (#about)"]
    About --> Skills["4. Skills Matrix (#skills)"]
    Skills --> Projects["5. Projects Showcase & Filter (#projects)"]
    Projects --> CaseModal["Project Case Study Modal (#project=id)"]
    Projects --> Education["6. Education Timeline (#education)"]
    Education --> Contact["7. Contact Section & Form (#contact)"]
    Contact --> Footer["8. Minimal Footer & Back-to-Top"]
    Header --> ResumeModal["Resume PDF Viewer & Download Modal"]
```

### 2.1 Section Purpose Matrix

| # | Section / Anchor | Purpose | Core Content | Primary Action |
| :-: | :--- | :--- | :--- | :--- |
| **00** | **Header** | Constant orientation & resume access | Wordmark (`SD` / `Satyajit.`), 5 concise links (`About`, `Skills`, `Projects`, `Education`, `Contact`), `Resume` button | Jump to section or open Resume PDF modal |
| **01** | **Hero (`#home`)** | Immediate identity & value proposition | Availability label, `<h1>` name + `Python & Flutter Developer`, 2-line mission summary, dual CTAs, focused right-side developer overview card | `View Projects` or `View Resume` |
| **02** | **Highlights Strip** | Rapid recruiter scan bar | 4 factual milestones (`BCA 3rd Sem`, `PGDCA Completed`, `5 Projects`, `Python · Flutter`) | Passive scan reinforcement |
| **03** | **About (`#about`)** | Humanize developer & explain direction | Concise narrative connecting core fundamentals, cross-platform building, and assistive-technology impact | Understand engineering philosophy |
| **04** | **Skills (`#skills`)** | Evidence-backed capability map | 5 domain cards grouping all 12 skills with project count badges and interactive cross-linking | Click skill to highlight related projects |
| **05** | **Projects (`#projects`)** | Highest-impact proof of ability | Filter tabs + Flagship pair (**Drishti**, **Smart Navigation Stick**) + 3-column core grid (**CTCShop**, **SkyCast**, **Currency Converter**) | Filter by category or open Case Study Modal |
| **06** | **Education (`#education`)** | Academic progression & focus | Vertical timeline: `BCA 3rd Semester (Current)`, `PGDCA (Completed)`, and self-directed growth milestone | Verify academic foundation |
| **07** | **Contact (`#contact`)** | Convert recruiter interest | Location/timezone (if provided), copy-email button, configured social links, and validated contact form | Copy email or send message |
| **08** | **Footer** | Clean closure & navigation safety | Copyright notice, concise accessibility note, social icons, `Back to Top` link | Return to top / navigate social profiles |

### 2.2 Navigation Structure

- **Desktop (`>= 768px`):** Fixed/sticky translucent bar with left wordmark, center navigation pills (`About`, `Skills`, `Projects`, `Education`, `Contact`) highlighted automatically via `IntersectionObserver` scroll-spy, and right-aligned `Resume` CTA button.
- **Mobile (`< 768px`):** Minimal bar showing wordmark + accessible hamburger toggle (`aria-expanded`, `aria-controls`). Opens a full-height slide-over drawer containing numbered section links and the full-width `Resume` CTA.
- **Keyboard Safety:** Hidden-until-focused `Skip to main content` link as the very first focusable element in `<body>`.
- **Deep-Link Hashing:** Sections use clean `#id` anchors; opening a project case study optionally updates the hash (`#project=drishti`) and closing removes it so recruiters can share a direct link to a specific project!

---

## 3. Technology Selection (Step 3)

Strictly **zero unnecessary frameworks, bundlers, or runtime bloat**:

| Technology | Role & Justification | Why Not Alternatives? |
| :--- | :--- | :--- |
| **HTML5** | Semantic document skeleton (`header`, `nav`, `main`, `section`, `article`, `footer`, `<dialog>` / ARIA modal), native accessibility landmarks, SEO meta tags, Open Graph tags, JSON-LD `Person` schema, and `<noscript>` graceful baseline. | Templates/SSR frameworks add build overhead unnecessary for a single static portfolio. |
| **CSS3** | Design tokens via Custom Properties (`:root`), responsive layout via CSS Grid + Flexbox, fluid typography via `clamp()`, smooth GPU-only transitions/keyframes, glassmorphism blur, `@media (hover: hover)`, `@media (prefers-reduced-motion: reduce)`, and `@media print` resume styling. | Tailwind/Sass require build tools and obscure core CSS fundamentals interviewers often test. |
| **Vanilla JavaScript (ES6+ Modules)** | Centralized data hydration, safe DOM rendering, category filtering, skill-to-project cross-highlighting, `IntersectionObserver` scroll-spy & reveal triggers, accessible focus-trapped modals, PDF viewer control, clipboard copy, and contact form validation/submission. | React/Vue/Next.js ship 40–100+ KB of runtime JS for functionality achievable in **< 15 KB** of clean native ES modules. |
| **Native Web APIs** | `IntersectionObserver`, Clipboard API (with legacy fallback), History/Hash API, Fetch API (for static form endpoint), and Web Fonts (or self-hosted `.woff2`). | Avoids installing third-party scroll, icon, or animation packages. |
| **Inline SVG Icons** | Small, crisp, monoline SVG symbols (defined via reusable SVG sprite or lightweight JS icon map) — zero external icon CDN latency, instant color inheritance via `currentColor`. | External icon font libraries add unused glyph payloads and flicker on load. |
| **Static Hosting** | GitHub Pages, Netlify, or Vercel serving static files directly over HTTPS with zero server maintenance or database exposure. | No backend needed for v1; form delivery handled safely via Formspree/Web3Forms endpoint. |

---

## 4. Technical Architecture & Folder Structure (Step 5)

### 4.1 Complete Directory Tree (Pure Static Architecture)

```text
satyajit-portfolio/
├── index.html                        # Semantic HTML5 shell, SEO/OG metadata, JSON-LD, static hero baseline, modal containers
├── robots.txt                        # Search engine crawl directives
├── sitemap.xml                       # Canonical URL sitemap for indexing
├── README.md                         # Setup, owner configuration checklist, deployment guide
│
├── assets/
│   ├── favicon.svg                   # Crisp vector monogram favicon
│   ├── images/
│   │   ├── og-preview.png            # 1200×630 Open Graph social share preview card
│   │   ├── profile/                  # Optional owner portrait (WebP + responsive sizes)
│   │   └── projects/                 # Optional real screenshots (16:10 / 16:9 WebP per project)
│   └── resume/
│       └── Satyajit-Dalua-Resume.pdf # Owner-supplied resume PDF (viewed + downloaded)
│
├── css/
│   ├── tokens.css                    # CSS Custom Properties (colors, typography, spacing, radii, shadows, motion)
│   ├── base.css                      # Modern CSS reset, typography defaults, skip-link, focus-visible, utility classes
│   ├── layout.css                    # Container shell, grid helpers, sticky header, section vertical rhythm, footer
│   ├── components.css                # Buttons, badges, cards, nav pills, filter tabs, modals, timeline, form controls
│   ├── animations.css                # Keyframes, scroll-reveal states, hover transitions, reduced-motion overrides
│   ├── responsive.css                # Breakpoint refinements (mobile, tablet, laptop, desktop) + pointer/touch guards
│   └── print.css                     # Clean A4 print styling for fallback resume sheet
│
└── js/
    ├── main.js                       # ES Module bootstrapper: initializes state, renders sections, wires listeners
    ├── data/
    │   └── portfolio-data.js         # Single source of truth: profile, highlights, skills, 5 projects, education, links
    ├── core/
    │   ├── dom.js                    # Safe DOM builder helpers (createElement, textContent, attr) — XSS-safe
    │   ├── icons.js                  # Lightweight inline SVG icon dictionary (currentColor, aria-hidden)
    │   ├── state.js                  # Minimal observable UI state (activeCategory, selectedSkill, openModal)
    │   └── focus-trap.js             # Reusable accessible dialog manager (focus trap, Esc close, scroll lock, restore)
    ├── components/
    │   ├── project-card.js           # Reusable card renderer (supports flagship & standard variants)
    │   ├── project-visual.js         # Theme-matched visual preview frame (falls back cleanly when screenshot exists/missing)
    │   ├── skill-card.js             # Reusable skill domain card renderer with interactive pills
    │   └── timeline-item.js          # Reusable education milestone renderer
    └── modules/
        ├── navigation.js             # Header scroll state, IntersectionObserver scroll-spy, mobile drawer control
        ├── projects.js               # Render projects, category filter tabs, live-region count, deep-link hash sync
        ├── skills.js                 # Render skills matrix, click-to-highlight cross-link with Projects section
        ├── case-study-modal.js       # Populate and control accessible Project Case Study modal
        ├── resume-modal.js           # Embedded PDF viewer + download button + mobile/missing-PDF graceful fallback
        ├── contact.js                # Client-side validation, honeypot guard, static endpoint POST, copy-email button
        └── animations.js             # Scroll-reveal IntersectionObserver + pointer-only card spotlight tracking
```

### 4.2 File & Folder Responsibilities

| Path | Responsibility |
| :--- | :--- |
| `index.html` | Holds static landmarks (`header`, `main`, `footer`), SEO/Open Graph/JSON-LD tags, static critical hero text (fast LCP + zero blank screen before JS runs), empty mount containers for dynamic lists, modal `<div role="dialog">` shells, and `<noscript>` fallback. |
| `css/tokens.css` | Single place to tweak theme colors, fonts, spacing, border radii, elevations, and transition curves. |
| `css/base.css` | Element resets, accessible `:focus-visible` outlines, smooth scroll defaults, `.sr-only`, `.skip-link`, `.container`. |
| `css/layout.css` | Structural grid systems (header bar, hero 12-col split, project grids, skills bento, about/timeline split, footer bar). |
| `css/components.css` | Reusable, state-driven visual styles for buttons, badges, cards, modals, timeline nodes, filter tabs, and form inputs. |
| `css/animations.css` | Reveal classes (`.is-visible`), hero stagger delays, ambient subtle background glow, strict `prefers-reduced-motion` override. |
| `css/responsive.css` | Targeted breakpoint adjustments (`>= 640px`, `>= 768px`, `>= 1024px`, `>= 1280px`) and `@media (hover: hover)` rules. |
| `css/print.css` | Clean printable layout if a visitor prints the page or prints the resume summary fallback. |
| `js/data/portfolio-data.js` | Centralized, clearly commented structured data objects; adding a project or updating a link edits **only this file**. |
| `js/core/dom.js` | Safe DOM factory utilities preventing XSS (never concatenates untrusted strings into HTML markup). |
| `js/core/state.js` | Tiny reactive pub/sub state store (`activeCategory`, `selectedSkill`, `activeProjectId`) so Skills and Projects stay synchronized cleanly. |
| `js/core/focus-trap.js` | Shared accessibility controller used by Mobile Menu, Case Study Modal, and Resume Modal (zero duplicated focus logic). |
| `js/components/*` | Pure presentation builders returning `HTMLElement` nodes — mirrors component modularity without a framework. |
| `js/modules/*` | Self-contained feature controllers wired once in `js/main.js`. |

### 4.3 HTML ↔ CSS ↔ JavaScript Interaction Flow

```mermaid
flowchart LR
    Data["js/data/portfolio-data.js"] --> State["js/core/state.js"]
    Data --> Modules["Feature Modules (js/modules/*)"]
    Components["Reusable Builders (js/components/* + dom.js)"] --> Modules
    Modules --> DOM["Semantic HTML5 Skeleton (index.html)"]
    State <--> Modules
    Tokens["CSS Design Tokens (tokens.css)"] --> Styles["layout + components + animations + responsive CSS"]
    Styles --> DOM
    DOM --> Events["User Interactions (Click, Filter, Tab, Esc, Submit)"]
    Events --> Modules
```

- **State Communication via Data Attributes & Classes:** JavaScript toggles semantic attributes/classes (`aria-selected="true"`, `aria-pressed="true"`, `aria-expanded="true"`, `.is-visible`, `.is-highlighted`, `.is-dimmed`, `.is-scrolled`, `.is-open`) rather than setting inline style strings—CSS owns 100% of visual styling!
- **Event Delegation:** Filter buttons, skill pills, and project card triggers attach one listener per parent container instead of dozens of per-node listeners, keeping memory lean and re-renders clean.
- **No Global Scope Leakage:** Every JS file runs as an ES Module (`<script type="module" src="js/main.js">`), keeping variables scoped cleanly. *(Note: ES modules require running via a local static server like VS Code Live Server, `python -m http.server`, or deployed HTTPS — document this clearly in `README.md`!)*

### 4.4 Centralized Data Schema (`portfolio-data.js`)

| Collection | Key Fields |
| :--- | :--- |
| **`profile`** | `name`, `monogram`, `role`, `availabilityLabel`, `headline`, `summary`, `aboutParagraphs[]`, `location` *(nullable)*, `email` *(nullable)*, `githubUrl` *(nullable)*, `linkedinUrl` *(nullable)*, `resumePdfPath` *(nullable)*, `contactFormEndpoint` *(nullable)* |
| **`highlights[]`** | `value`, `label` |
| **`skillGroups[]`** | `id`, `title`, `subtitle`, `icon`, `accent` (`cyan` \| `violet`), `skills[]` (`name`, `projectIds[]`) |
| **`projects[]`** | `id`, `title`, `tagline`, `shortDescription`, `category`, `featured` (boolean), `status` *(owner-confirmed)*, `role`, `techStack[]`, `relatedSkills[]`, `screenshotPath` *(nullable)*, `screenshotAlt`, `repoUrl` *(nullable)*, `liveUrl` *(nullable)*, `caseStudy` (`problem`, `approach`, `architectureSteps[]`, `keyFeatures[]`, `challenges[]`, `roadmap[]`) |
| **`education[]`** | `id`, `periodLabel`, `title`, `subtitle`, `status`, `highlights[]` |

---

## 5. Feature Implementation Planning (Step 6)

| # | Feature | Implementation Approach |
| :-: | :--- | :--- |
| **1** | **Animated Hero Section** | Static `<h1>`, role, summary, and CTAs sit directly in `index.html` for instant LCP. CSS animation staggers subtle upward fades (`0ms`–`280ms` total settle `< 0.75s`). Ambient cyan/violet radial blur drifts softly via CSS `@keyframes` transform only. Disabled automatically under `prefers-reduced-motion`. |
| **2** | **Navigation** | Fixed header adds `.is-scrolled` backdrop-blur surface past `36px` scroll via passive scroll listener. `IntersectionObserver` highlights active section link (`aria-current="true"`). Mobile menu reuses `focus-trap.js` with `Escape` close, backdrop dismiss, and scroll lock. |
| **3** | **About Section** | Static editorial two-column layout combining concise engineering narrative (max `68ch`) with an identity/focus card (assistive tech, software fundamentals, cross-platform craft). Uses subtle scroll reveal when entering viewport. |
| **4** | **Skills Section** | Rendered dynamically from `skillGroups[]` into 5 clean cards (no percentage bars). Each skill pill displays linked project count and acts as a toggle button (`aria-pressed`). Selecting a skill updates shared `state.js`, highlights matching projects, gently dims non-matches, and reveals a `"Used in: ... — Jump to Projects"` helper bar. |
| **5** | **Project Showcase & Filtering** | Displays 2 Flagship wide cards (**Drishti**, **Smart Navigation Stick**) above 3 core cards (**CTCShop**, **SkyCast**, **Currency Converter**) when `All` is active. Filter tabs (`All`, `Featured`, `Flutter & AI`, `Web & Backend`, `Hardware / IoT`) show live counts, filter via event delegation, announce count changes via `aria-live="polite"`, and sync optional `#project=<id>` hash to open the Case Study Modal directly. |
| **6** | **Education Section** | Vertical timeline built with semantic `<ol>` / `<article>` cards connected by a CSS gradient hairline. Displays `BCA — 3rd Semester (Current)` and `PGDCA (Completed)` with space to append college name, graduation year, or certifications when provided. |
| **7** | **Resume PDF Viewing & Downloading** | Clicking `Resume` opens a focus-trapped modal (`role="dialog"`). If `resumePdfPath` exists (checked gracefully without throwing errors), renders an `<iframe type="application/pdf">` / `<object>` preview alongside explicit **`Open PDF in New Tab`** and **`Download PDF`** buttons (crucial for mobile browsers that cannot render inline PDFs). If PDF is pending upload, renders a clean, factual **printable HTML resume summary** with a `Print / Save as PDF` button backed by `print.css` — zero dead 404s! |
| **8** | **Contact Form** | Native `<form novalidate>` with custom accessible validation (`Name >= 2 chars`, RFC-like email format, `Message >= 12 chars`), `aria-invalid`, linked `role="alert"` error messages, hidden honeypot spam field, and submit cooldown. Posts JSON via `fetch()` to owner-configured static endpoint (e.g., Formspree / Web3Forms); if not yet configured, displays an honest setup notice rather than pretending a message was delivered. Includes one-click Copy Email button when email is supplied. |
| **9** | **SEO** | Complete `<title>`, meta description, author, theme-color, Open Graph (`og:title`, `og:description`, `og:image`, `og:type`), Twitter Card, JSON-LD `Person` schema listing verified identity & skills, semantic `<h1>`–`<h3>` hierarchy, `robots.txt`, and `sitemap.xml`. |
| **10** | **Accessibility (WCAG 2.1 AA)** | Skip-to-content link; semantic landmarks (`header`, `nav`, `main`, `section`, `footer`); `aria-labelledby` tied to every section `<h2>`; WCAG-verified contrast ratios; `2px` cyan `:focus-visible` outline; keyboard focus trap & restoration on all modals; `>= 44×44px` tap targets; meaningful `alt` text on images (`aria-hidden="true"` on decorative icons/SVGs); `aria-live` status updates for copy/filter/form; full `prefers-reduced-motion: reduce` respect. |

---

*Next Document:* [DESIGN_SYSTEM.md](file:///C:/Users/gunan/.gemini/antigravity/brain/cf7ea1b3-f414-4a56-92b9-e9efea7f02cf/DESIGN_SYSTEM.md)
