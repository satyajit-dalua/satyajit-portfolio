# DEVELOPMENT_ROADMAP.md

> **Project:** Personal Developer Portfolio Website — Satyajit Dalua  
> **Covers:** Step 7 (Phased Roadmap, Dependencies, Testing Requirements, Deployment & Maintenance)  
> **Status:** Draft — Awaiting Owner Approval Before Implementation

---

## 1. Phase Dependency Overview

```mermaid
flowchart LR
    P0["Phase 0: Assets & Owner Inputs"] --> P1["Phase 1: Folder Setup & HTML5 Shell"]
    P1 --> P2["Phase 2: CSS Design System & Responsive Grid"]
    P2 --> P3["Phase 3: Data Layer & Safe JS Rendering"]
    P3 --> P4["Phase 4: Filtering, Skill Links & Case Study Modal"]
    P3 --> P5["Phase 5: Resume PDF, Contact Form & Animations"]
    P4 --> P6["Phase 6: QA, A11y, Security, Perf & SEO Audit"]
    P5 --> P6
    P6 --> P7["Phase 7: Static Deployment & Post-Launch Verification"]
```

> **Note:** Phases 4 and 5 both depend on Phase 3 (the data layer and core DOM utilities) and can be built cleanly in parallel or sequentially. Phase 0 can start with explicit nullable slots so UI engineering is never blocked while screenshots or PDF resume are finalized.

---

## 2. Detailed Implementation Phases

### Phase 0 — Content Finalization & Asset Readiness
- **Depends On:** None (planning approval).
- **Objectives:** Confirm factual metadata and target folder location before writing any files.
- **Tasks:**
  1. Confirm target directory (e.g., new sibling folder `D:\satyajit-portfolio-vanilla` so the existing React/Vite build at `D:\satyajit-portfolio` stays untouched, *or* explicitly replace it).
  2. Collect optional owner assets: Resume PDF, real screenshots/hardware photos (optimized to WebP, `16:10` or `16:9`), email/GitHub/LinkedIn URLs, college/graduation year.
  3. Confirm exact stack tags and status (`Completed`, `In Progress`, `Prototype`) for **SkyCast** and **Currency Converter**.
  4. Decide static contact form endpoint (e.g., Formspree or Web3Forms) for live submission.
- **Deliverables:** Approved content checklist; ready folder decision.
- **Exit Criteria:** All 4 planning docs approved; clear list of populated vs. intentionally nullable fields.

### Phase 1 — Scaffolding & Semantic HTML5 Skeleton
- **Depends On:** Phase 0 approval.
- **Objectives:** Create clean directory tree and valid, accessible markup with zero JS dependency for critical identity.
- **Tasks:**
  1. Create folders: `assets/`, `css/`, `js/data/`, `js/core/`, `js/components/`, `js/modules/`.
  2. Author `index.html` with complete landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, static Hero baseline (fast LCP), empty semantic mount containers, Case Study & Resume dialog shells, `<noscript>` notice, SEO/OG/JSON-LD `Person` metadata, and favicon link.
  3. Add `robots.txt`, `sitemap.xml`, and `assets/favicon.svg`.
- **Deliverables:** Complete static HTML skeleton and asset folder layout.
- **Exit Criteria:** Passes W3C HTML Validator with zero errors; readable top-to-bottom even with CSS/JS turned off.

### Phase 2 — CSS Design System, Layout & Responsive Foundation
- **Depends On:** Phase 1.
- **Objectives:** Implement every visual token, typography scale, grid rule, component state, and breakpoint.
- **Tasks:**
  1. Build `css/tokens.css` (palette, type scale, spacing, radii, shadows, easing curves).
  2. Build `css/base.css` (reset, `:focus-visible`, `.skip-link`, `.sr-only`, `.container`).
  3. Build `css/layout.css` (sticky header, hero 12-col split, highlights strip, asymmetric featured + 3-col core grid, skills bento, timeline, footer).
  4. Build `css/components.css` (buttons, badges, cards, filter pills, modals, timeline nodes, form inputs).
  5. Build `css/responsive.css` (mobile-first adjustments across `360px`–`1920px+` + `@media (hover: hover)` guards).
  6. Build `css/print.css` (clean A4 resume print output).
- **Deliverables:** Complete visual shell with zero JavaScript required to verify spacing and contrast.
- **Exit Criteria:** Visually balanced from `360px` to `1440px+`; zero horizontal overflow; verified WCAG AA contrast on every pair.

### Phase 3 — Centralized Data Layer, Safe DOM Utilities & Dynamic Rendering
- **Depends On:** Phase 2.
- **Objectives:** Populate all 5 projects, 12 skills, highlights, and education milestones safely using vanilla ES6+ modules.
- **Tasks:**
  1. Populate `js/data/portfolio-data.js` strictly with verified inputs + clearly documented nullable link slots.
  2. Build `js/core/dom.js` (XSS-safe element creation using `textContent` and explicit attributes).
  3. Build `js/core/icons.js` (crisp inline monoline SVG map using `currentColor`).
  4. Build `js/core/state.js` (minimal pub/sub UI state for filter, skill highlight, and active modal).
  5. Build reusable builders: `project-card.js`, `project-visual.js`, `skill-card.js`, `timeline-item.js`.
  6. Bootstrap initial render inside `js/main.js`.
- **Deliverables:** Fully hydrated, data-driven portfolio displaying all sections cleanly.
- **Exit Criteria:** Zero console errors; adding a test project object to `portfolio-data.js` renders seamlessly without touching layout code.

### Phase 4 — Core Interactivity (Navigation, Filtering, Skill Links & Case Study Modal)
- **Depends On:** Phase 3.
- **Objectives:** Implement recruiter-facing interactive workflows with first-class keyboard accessibility.
- **Tasks:**
  1. Build `js/core/focus-trap.js` (shared keyboard trap, `Escape` close, body scroll lock, focus restoration).
  2. Build `js/modules/navigation.js` (sticky scroll backdrop, `IntersectionObserver` scroll-spy active link, mobile slide-over drawer).
  3. Build `js/modules/projects.js` (category filter tabs with live counts, `aria-live` announcement, smooth card filtering, `#project=<id>` hash deep-linking).
  4. Build `js/modules/skills.js` (interactive skill pills highlighting matching projects & displaying `"Used in: ..."` reset banner).
  5. Build `js/modules/case-study-modal.js` (populates Problem, Architecture steps, Features, Challenges, Roadmap, and conditional repo/demo links).
- **Deliverables:** Complete interactive browsing and case study exploration experience.
- **Exit Criteria:** Every filter, skill toggle, mobile menu, and case study modal operates smoothly via mouse, touch, **and** keyboard alone.

### Phase 5 — Resume PDF Viewer/Download, Contact Form & Motion Polish
- **Depends On:** Phase 3 (runs in parallel with or right after Phase 4).
- **Objectives:** Finish conversion flows (resume & contact) and layer restrained, GPU-safe motion.
- **Tasks:**
  1. Build `js/modules/resume-modal.js`: embedded PDF viewer + prominent `Open PDF` / `Download PDF` actions (mobile-safe!) + clean printable HTML fallback summary when PDF is pending.
  2. Build `js/modules/contact.js`: inline accessible validation, honeypot spam field, optional `fetch()` POST to static endpoint, honest setup state if endpoint pending, and one-click Copy Email with clipboard fallback + `aria-live` notice.
  3. Build `css/animations.css` + `js/modules/animations.js`: staggered hero fade-in, scroll-reveal observer (`once`), pointer-only radial card spotlight sheen, and strict `prefers-reduced-motion: reduce` fallback.
- **Deliverables:** Complete feature-rich portfolio with resume viewing, validated contact form, and cohesive motion.
- **Exit Criteria:** Resume modal never 404s; contact validation catches all invalid states; 60fps transitions with zero reduced-motion leakage.

### Phase 6 — Quality Assurance, Accessibility, Security, SEO & Performance Audit
- **Depends On:** Phases 4 and 5.
- **Objectives:** Validate every requirement against senior production standards before shipping.
- **Tasks:**
  1. Run W3C HTML/CSS checks and full keyboard-only traversal walkthrough.
  2. Verify contrast ratios, heading hierarchy, ARIA labels, focus traps, and screen-reader announcements (NVDA / VoiceOver sanity check).
  3. Run Lighthouse (mobile & desktop) checking LCP, CLS, INP, Accessibility, Best Practices, and SEO.
  4. Security hygiene review: confirm zero raw `innerHTML` with dynamic data, `rel="noopener noreferrer"` on external links, no secrets/keys in client code, CSP recommendation documented in `README.md`.
  5. Test real images/WebP sizing and Open Graph preview tags.
- **Deliverables:** Audit checklist passed with zero critical defects; minor visual/layout polish applied.
- **Exit Criteria:** Lighthouse **>= 95** across all 4 categories; zero console errors; zero dead links; zero horizontal overflow on all tested widths.

### Phase 7 — Deployment & Post-Launch Verification
- **Depends On:** Phase 6 exit criteria met.
- **Objectives:** Publish live over HTTPS with clean sharing and easy updates.
- **Tasks:**
  1. Push code to GitHub repository.
  2. Deploy statically to **GitHub Pages**, **Netlify**, or **Vercel** (zero build command required).
  3. Configure optional HTTP security headers (`Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) via Netlify `_headers` or Vercel `vercel.json` if using those hosts.
  4. Verify live HTTPS URL on a real phone + desktop browser; test social link preview (LinkedIn / WhatsApp); confirm PDF download opens/saves cleanly.
  5. Update GitHub bio, LinkedIn featured section, and Resume header with the live portfolio URL.
- **Deliverables:** Live production portfolio + up-to-date `README.md` maintenance instructions.
- **Exit Criteria:** Live URL verified across desktop + mobile with zero broken resources.

---

## 3. Comprehensive Testing Matrix

| Test Category | Specific Scenarios Verified | Pass Criteria |
| :--- | :--- | :--- |
| **Functional** | Nav anchor scrolling; mobile drawer open/close; all 5 project filters & counts; skill-to-project highlight & reset; Case Study modal open/close/hash link; Resume PDF view/download/fallback; Copy email; Contact form valid/invalid/honeypot/error states. | 100% pass with zero JS exceptions. |
| **Responsive** | Viewports: `360×800`, `390×844`, `640×960`, `768×1024`, `1024×768`, `1280×800`, `1440×900`, `1920×1080`. | Zero horizontal scroll, zero overlapping text, legible type, tap targets `>= 44×44px`. |
| **Cross-Browser** | Chrome, Edge, Firefox (desktop), Safari (iOS), Chrome (Android). | Consistent grid layout, crisp fonts, working modals/blur/PDF fallback. |
| **Accessibility** | Tab/Shift+Tab full pass; Enter/Space activation; Escape modal close; focus return to trigger; zoom to `200%` text scaling; `prefers-reduced-motion: reduce`; contrast verification. | WCAG 2.1 AA compliant; zero trapped focus or unreadable text. |
| **Performance** | Lighthouse Mobile + Desktop throttled run; asset weight audit; CLS check on hero & font swap. | All 4 Lighthouse scores `>= 95`; LCP `< 2.0s`; CLS `< 0.05`; INP `< 150ms`. |
| **Security** | Inspect all dynamic DOM builders for XSS; verify external links use `noopener noreferrer`; test script-injection strings in contact form inputs; check repo for secrets. | Inputs treated strictly as plain text; zero leaked keys; clean CSP guidance. |
| **SEO & Print** | Meta tags, single `<h1>`, JSON-LD validation (Rich Results Test), Open Graph preview, `robots.txt` / `sitemap.xml`, browser `Print` preview of Resume sheet. | Clean structured data; crisp 1-page printable A4 resume. |

---

## 4. Scalability & Future Maintenance Playbook

| Future Change | Effort Required | Where to Edit |
| :--- | :--- | :--- |
| Add a new project (e.g., 6th project) | ~2 minutes | Append 1 entry to `projects[]` in `js/data/portfolio-data.js` (+ optional WebP screenshot). |
| Replace mock visuals with real screenshots | ~1 minute | Place WebP in `assets/images/projects/` and set `screenshotPath` in `portfolio-data.js`. |
| Update Resume PDF | ~30 seconds | Overwrite `assets/resume/Satyajit-Dalua-Resume.pdf`. |
| Update email / GitHub / LinkedIn / graduation year | ~1 minute | Edit `profile` or `education` in `js/data/portfolio-data.js`. |
| Add Light Mode toggle | Low | Add `[data-theme="light"]` token block in `css/tokens.css` + toggle button in header. |
| Scale to dedicated multi-page case studies or blog | Moderate | Add `projects/<slug>.html` reusing `css/` design system and `js/modules/navigation.js`. |

---

## 5. Approval Gate — Confirm Before Implementation Begins

No application code has been written yet. Please review all four planning documents and confirm:

1. **Approval to proceed** with this **HTML5 + CSS3 + Vanilla JavaScript** architecture.
2. **Target folder location:**
   - Option A *(Recommended)*: Create a fresh sibling folder **`D:\satyajit-portfolio-vanilla`** so your earlier React/Vite project at `D:\satyajit-portfolio` stays safely intact.
   - Option B: Replace `D:\satyajit-portfolio` with the new pure HTML5/CSS3/JS version.
3. **Any optional real details** you want wired in right away (email, GitHub, LinkedIn, Resume PDF, college/graduation year, project repo URLs, or confirmed stack/status for **SkyCast** and **Currency Converter**). Otherwise, I'll scaffold clean nullable config slots ready for you to fill in anytime.
