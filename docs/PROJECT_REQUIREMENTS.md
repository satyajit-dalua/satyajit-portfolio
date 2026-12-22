# PROJECT_REQUIREMENTS.md

> **Project:** Personal Developer Portfolio Website — Satyajit Dalua  
> **Role Perspective:** Senior Software Architect, UI/UX Designer & Technical Project Manager  
> **Status:** Draft — Awaiting Owner Approval Before Implementation  
> **Constraint:** Pure HTML5, CSS3 & Vanilla JavaScript · Zero Invented Personal Data

---

## 1. Project Overview & Verified Owner Profile

This document defines the requirements, objectives, target audience, constraints, and acceptance criteria for building a recruiter-ready personal developer portfolio website using **HTML5, CSS3, and vanilla JavaScript**.

### 1.1 Verified Owner Facts (Provided Inputs Only)

| Attribute | Verified Value |
| :--- | :--- |
| **Full Name** | Satyajit Dalua |
| **Professional Identity** | Python & Flutter Developer |
| **Education** | BCA 3rd Semester (in progress); PGDCA (completed) |
| **Programming Languages** | Python, C, C++ |
| **Python Libraries** | NumPy, Pandas |
| **Web Development** | HTML, CSS, JavaScript |
| **Backend & Database** | PHP, MySQL |
| **App Development** | Flutter, Dart |
| **Projects** | 1. **Drishti** (assistive app for visually impaired users; object detection & voice accessibility)<br>2. **CTCShop** (online shopping cart system)<br>3. **SkyCast** (weather forecasting system)<br>4. **Smart Navigation Stick** (ESP32-based assistive project)<br>5. **Currency Converter** (exchange-rate-based currency conversion app) |

### 1.2 Pending Owner-Supplied Inputs (Not Invented)

Implementation must leave explicit configuration slots (never fake placeholders disguised as real data) until the owner supplies:

| Item | Purpose | Required Before |
| :--- | :--- | :--- |
| Public Email Address | `mailto:` link, one-click copy, contact display | Launch |
| GitHub Profile & Project Repo URLs | Proof of code quality for interviewers | Launch |
| LinkedIn Profile URL | Recruiter outreach & credibility | Launch |
| Resume PDF File (`Satyajit-Dalua-Resume.pdf`) | Embedded viewer + direct download | Phase 5 / Launch |
| Location / City (optional) | Recruiter timezone/relocation clarity | Optional |
| College / University Name & Expected BCA Graduation Year | Complete Education entries | Optional |
| Real Screenshots / Hardware Photos | Replace visual mock frames with real evidence | Phase 5 / Launch |
| Exact Stack & Completion Status per Project | Confirm SkyCast/Currency Converter stack & status (`Completed`, `In Progress`, `Prototype`) | Phase 3 |
| Contact Form Backend Endpoint (e.g., Formspree / Web3Forms) | Live message delivery on static hosting | Phase 5 / Launch |
| Portrait Photo (optional) | Optional hero visual | Optional |

---

## 2. Project Objectives

| ID | Objective | Measurable Success Indicator |
| :--- | :--- | :--- |
| **OBJ-01** | Communicate professional identity clearly in under 5 seconds | First viewport displays name, role (`Python & Flutter Developer`), education summary, and primary CTAs (`View Projects`, `Resume`). |
| **OBJ-02** | Differentiate from generic student portfolios | Highlight the **Assistive Technology** narrative connecting **Drishti** and **Smart Navigation Stick** as flagship projects. |
| **OBJ-03** | Demonstrate real engineering breadth without fluff | Present all 12 listed skills grouped by domain and mapped directly to projects—no arbitrary percentage bars. |
| **OBJ-04** | Enable frictionless recruiter evaluation | Working Resume PDF view/download, interactive project detail views, and one-click contact paths. |
| **OBJ-05** | Lead by example on web fundamentals & accessibility | Zero-framework HTML5/CSS3/JS site scoring **>= 95** in Lighthouse Performance, Accessibility, Best Practices, and SEO. |
| **OBJ-06** | Stay simple to maintain and extend | Adding a new project, skill, or resume update requires editing only centralized data files and dropping in assets. |

---

## 3. Target Users & Personas

| Persona | Primary Goal | Typical Time | Key Evaluation Criteria |
| :--- | :--- | :--- | :--- |
| **Technical Recruiter** | Rapidly screen suitability for internships / junior roles | 6–15 seconds | Clear role headline, scannable skills, education clarity, instant Resume PDF access, frictionless contact. |
| **Software Engineering Interviewer** | Assess engineering depth, honesty, and fundamentals | 2–5 minutes | Project problem-approach-outcome write-ups, real tech choices, code links (when added), clean accessible UI built in core web tech. |
| **Faculty / Hackathon Judge / Mentor** | Evaluate innovation and social impact | 1–3 minutes | Assistive tech mission (Drishti + Smart Navigation Stick), coherent storytelling, mobile & desktop polish. |
| **Collaborator / Freelance Client** | Verify reliability and communication path | 1–2 minutes | Real project variety (mobile, web/DB, hardware), clear contact form with confirmation feedback. |

---

## 4. Functional Requirements

Priority levels follow **MoSCoW**: **Must** (required for v1 launch), **Should** (high value for v1), **Could** (optional enhancement).

| ID | Feature | Requirement Description | Priority | Acceptance Criteria |
| :--- | :--- | :--- | :---: | :--- |
| **FR-01** | Semantic Header & Navigation | Sticky header with wordmark, links to primary sections (`About`, `Skills`, `Projects`, `Education`, `Contact`), and a `Resume` CTA. | Must | Clicking any link scrolls smoothly to the section; active section is visually indicated; header stays readable over scrolled content. |
| **FR-02** | Mobile Navigation Drawer | Compact hamburger toggle below tablet breakpoint opening an accessible slide-over menu. | Must | Opens/closes via click, `Escape`, backdrop click, or link tap; traps keyboard focus while open and restores focus on close. |
| **FR-03** | Animated Hero Section | Displays name, role, concise value statement, subtle staggered entry animation, primary CTAs, and clean right-side visual focus frame. | Must | Content is legible immediately (no blocking preloader); honors `prefers-reduced-motion`. |
| **FR-04** | Quick Highlights Strip | Scannable summary row highlighting education status, project count, and core domains. | Should | Strictly factual values from verified inputs; no fake animated counters. |
| **FR-05** | About Section | Concise engineering narrative linking fundamentals, Python/Flutter development, and assistive technology motivation. | Must | Max 2–3 short paragraphs (`<= 68ch` line length) for recruiter scannability. |
| **FR-06** | Categorized Skills Section | Displays all 12 skills grouped into 5 logical domains (Programming, Python Libraries, App Dev, Web Dev, Backend & DB). | Must | Zero arbitrary percentage bars; every skill provided by the owner appears accurately. |
| **FR-07** | Skill-to-Project Cross-Highlight | Clicking a skill pill highlights the project(s) where that skill is applied and shows a clear reset option. | Should | Works via mouse, touch, and keyboard (`aria-pressed`); clearly indicates matched projects. |
| **FR-08** | Project Showcase Grid | Renders all 5 projects from a centralized data file with visual preview frame, category label, summary, tech tags, and action buttons. | Must | Flagship projects (**Drishti**, **Smart Navigation Stick**) receive stronger visual prominence. |
| **FR-09** | Project Category Filtering | Filter controls (`All`, `Featured`, `Flutter & AI`, `Web & Backend`, `Hardware / IoT`) dynamically filter displayed projects with item counts. | Must | Filter updates DOM smoothly without page reload; updates `aria-selected` and announces result count to screen readers. |
| **FR-10** | Project Case Study Modal | Selecting any project opens a detailed view covering Problem, Approach/Architecture, Key Features, Challenges, Roadmap, and optional external links. | Must | Keyboard accessible (`Escape` closes, focus trapped); mobile displays full-height sheet; hides repo/demo buttons cleanly if URL is not yet supplied. |
| **FR-11** | Education Section | Vertical timeline presenting `BCA — 3rd Semester (Current)` and `PGDCA (Completed)` with factual focus highlights. | Must | Easy to append future degrees/certifications/graduation dates in centralized data. |
| **FR-12** | Resume PDF Viewing | Clicking `Resume` opens an in-page modal with an embedded PDF preview (when PDF file is present) and a graceful fallback message/print-ready view if PDF is pending. | Must | Works on desktop and mobile; mobile offers direct open-in-new-tab/download fallback since mobile browsers inconsistently embed PDFs inside iframes. |
| **FR-13** | Resume PDF Downloading | Dedicated `Download PDF` action triggers download of `assets/resume/Satyajit-Dalua-Resume.pdf` (when file is supplied). | Must | Never serves a broken 404 link; button disables/updates gracefully if PDF is not yet placed. |
| **FR-14** | Contact Form | Accessible form with Name, Email, Message inputs, client-side validation, spam honeypot field, and clear submission feedback. | Must | Validates required fields and email format inline with `aria-invalid` / `role="alert"`; supports static form endpoint (e.g., Formspree/Web3Forms) without server code. |
| **FR-15** | Direct Contact Actions | One-click email copy button (with visual + `aria-live` confirmation) and external GitHub/LinkedIn links. | Should | Renders only configured links; avoids dead placeholder links on live deployment. |
| **FR-16** | Footer & Back-to-Top | Minimal footer with copyright year, accessibility statement, quick links, and back-to-top anchor. | Must | Dynamic current year rendered cleanly; compact single row on desktop. |
| **FR-17** | SEO & Social Metadata | Semantic `<title>`, meta description, Open Graph tags, Twitter Card tags, canonical placeholder, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`. | Must | Social link previews render crisp title/description/image on LinkedIn/WhatsApp/X. |
| **FR-18** | Graceful No-JS Fallback | Critical identity, headings, and semantic structure remain informative or show a clean `<noscript>` notice if JavaScript fails/is disabled. | Could | Core static header, hero text, and `<noscript>` summary are present in `index.html`. |

---

## 5. Non-Functional Requirements

| ID | Category | Target Specification |
| :--- | :--- | :--- |
| **NFR-01** | **Performance & Core Web Vitals** | Lighthouse Performance **>= 95** (mobile & desktop); LCP **< 2.0s**; CLS **< 0.05**; INP **< 150ms**; total initial payload (excl. optional PDF) **< 350 KB** compressed. |
| **NFR-02** | **Accessibility (WCAG 2.1 AA)** | Contrast **>= 4.5:1** for normal text, **>= 3.0:1** for large text/UI borders; full keyboard navigation; visible `:focus-visible` rings; semantic landmarks; skip link; screen-reader labels; `prefers-reduced-motion` support. |
| **NFR-03** | **Responsive Design** | Fluid, overflow-free layout from **360px** mobile up to **1920px+** widescreen desktop; touch targets **>= 44×44px**; no horizontal page scrollbar. |
| **NFR-04** | **Security & Privacy** | Safe DOM construction (`textContent` / DOM APIs, never raw untrusted `innerHTML`); `rel="noopener noreferrer"` on external links; strict Content Security Policy (CSP) header guidance; no exposed API keys or private tokens in client JS; honeypot + input length limits on contact form. |
| **NFR-05** | **Maintainability & Scalability** | Separation of concerns across HTML (structure), CSS (design tokens/layout/components/animations), and ES Modules JS (data/render/features); zero global namespace pollution. |
| **NFR-06** | **Browser Compatibility** | Latest 2 stable versions of Chrome, Edge, Firefox, Safari (desktop & iOS), and Samsung Internet / Chrome Android. |
| **NFR-07** | **Zero Unnecessary Dependencies** | Strictly HTML5, CSS3, and vanilla ES6+ JavaScript; no frontend frameworks, bundlers, or heavy runtime animation libraries required. |
| **NFR-08** | **SEO Readiness** | Single `<h1>`, logical `<h2>`–`<h3>` nesting, descriptive image `alt` text, crawlable text, clean metadata, and structured `Person` schema. |
| **NFR-09** | **Code Quality & Standards** | Valid W3C HTML5, clean BEM-inspired CSS naming, strict-mode ES modules (`'use strict'` implicit), zero console errors or warnings. |
| **NFR-10** | **Hosting Portability** | Static deployable directly to GitHub Pages, Netlify, Vercel, or any standard HTTP server with zero build pipeline. |

---

## 6. Scope Boundaries

### 6.1 In Scope (v1.0)
- Complete responsive single-page portfolio with interactive project filtering, skill-to-project cross-highlighting, and Case Study modal.
- Theme-matched project preview visuals (swappable with real screenshots later).
- Resume PDF viewer modal + direct download workflow + print stylesheet support.
- Accessible client-validated contact form ready for static form delivery service.
- Full technical documentation suite (this planning package).

### 6.2 Explicitly Out of Scope (v1.0)
- Custom backend server, database, or user authentication (PHP/MySQL not needed for a static portfolio; keep hosting zero-cost and secure).
- CMS/admin dashboard or multi-author blog/MDX engine.
- Light/dark theme toggle (focus v1 strictly on refining one cohesive dark navy/cyan/violet system; can be added cleanly later via CSS custom properties).
- Analytics cookies or third-party tracking banners (privacy-friendly).
- Heavy WebGL/3D canvas backgrounds that drain mobile battery and degrade Core Web Vitals.

---

## 7. Assumptions, Constraints & Risks

| Risk / Constraint | Impact | Mitigation Strategy |
| :--- | :--- | :--- |
| **Missing public links/assets at build time** | Dead links hurt recruiter trust immediately | Data schema marks external URLs as nullable; UI cleanly hides or states pending status rather than linking to `#` or 404. |
| **Mobile PDF iframe rendering limitations** | iOS Safari / Android Chrome often show blank or clipped PDF embeds | Detect/provide explicit `Open PDF` and `Download PDF` action buttons prominently above any embedded viewer. |
| **Static contact form spam or delivery failure** | Missed recruiter messages or inbox spam | Include hidden honeypot field, rate-limit UX cooldown, strict validation, and direct `mailto:` / copy-email alternative. |
| **Over-animation harming accessibility or FPS** | Distracting UX; fails motion-sensitive users | Restrict animations to `transform`/`opacity` only, enforce `prefers-reduced-motion: reduce`, avoid scroll-jacking. |
| **XSS risk when rendering JS data into DOM** | Security flaw if data or user input is injected via `innerHTML` | Use safe DOM creation helpers (`createElement` + `textContent`) for all dynamic rendering and never render raw form inputs into HTML. |
| **Prior React/Vite project exists on `D:\satyajit-portfolio`** | Potential confusion or accidental overwrite | Keep the existing folder untouched; approve whether to place this vanilla implementation in a sibling folder (e.g., `D:\satyajit-portfolio-vanilla`) or replace it intentionally. |

---

*Next Document:* [WEBSITE_ARCHITECTURE.md](file:///C:/Users/gunan/.gemini/antigravity/brain/cf7ea1b3-f414-4a56-92b9-e9efea7f02cf/WEBSITE_ARCHITECTURE.md)
