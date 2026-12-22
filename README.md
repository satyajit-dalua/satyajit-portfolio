# Satyajit Dalua — Developer Portfolio (HTML5, CSS3 & Vanilla JS)

A zero-framework, zero-bundler, accessible, recruiter-ready personal developer portfolio built strictly with **HTML5, CSS3, and vanilla ES6+ JavaScript**.

## Run Locally

Because native ES Modules (`<script type="module">`) require an HTTP origin, open this folder through any lightweight local server instead of double-clicking `index.html`:

**Option 1 — VS Code Live Server**
Right-click `index.html` → **Open with Live Server**.

**Option 2 — Python (Built-in)**
```powershell
cd D:\satyajit-portfolio-vanilla
python -m http.server 8080
```
Then open **`http://localhost:8080`**.

**Option 3 — Node.js (Optional)**
```powershell
cd D:\satyajit-portfolio-vanilla
npx serve .
```

## Owner Customization Checklist (Single File)

Edit **`js/data/portfolio-data.js`** to plug in your real links and assets — no layout code changes needed:

1. **Personal Links (`PROFILE`):** set `location`, `email`, `githubUrl`, `linkedinUrl`.
2. **Resume PDF:** place your file at `assets/resume/Satyajit-Dalua-Resume.pdf` and set `resumePdfPath: 'assets/resume/Satyajit-Dalua-Resume.pdf'`. *(Until set, the Resume button opens a clean printable HTML summary.)*
3. **Contact Form Delivery:** sign up free at Formspree or Web3Forms and set `contactFormEndpoint`.
4. **Projects (`PROJECTS`):** add real `repoUrl`, `liveUrl`, confirm exact `status`/`techStack` for **SkyCast** & **Currency Converter**, and drop real `16:10` / `16:9` WebP screenshots into `assets/images/projects/` (then set `screenshotPath`).
5. **Social Preview & Sitemap:** add a `1200×630` image at `assets/images/og-preview.png` and replace `https://yourdomain.com/` inside `sitemap.xml`.

## Deployment (Zero Build Step)

- **GitHub Pages:** push folder to a repo → Settings → Pages → Deploy from `main` branch (`/root`).
- **Netlify / Vercel:** drag-and-drop or connect repo; leave build command empty and publish directory `.`.

### Recommended Production Security Headers

If hosting on Netlify (`_headers`) or Vercel (`vercel.json`), apply:
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; frame-src 'self'; connect-src 'self' https://formspree.io https://api.web3forms.com;`

## Planning Documentation

See the `docs/` folder for the approved planning documents:
- `PROJECT_REQUIREMENTS.md`
- `WEBSITE_ARCHITECTURE.md`
- `DESIGN_SYSTEM.md`
- `DEVELOPMENT_ROADMAP.md`
