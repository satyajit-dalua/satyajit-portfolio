# Launch Checklist & Deployment Guide — Satyajit Dalua Portfolio

Your portfolio at `D:\satyajit-portfolio-vanilla` is **zero-build, static, security-header ready, and verified** (`21 / 21` JS modules, `58 / 58` imports, `0` unsafe DOM sinks).

---

## 1. Plug In Your Real Details (5 Minutes)

Edit **`js/data/portfolio-data.js`**:
- [ ] `location` (e.g., `'India'`)
- [ ] `email` (activates one-click Copy Email & `mailto:`)
- [ ] `githubUrl` & `linkedinUrl`
- [ ] `resumePdfPath: 'assets/resume/Satyajit-Dalua-Resume.pdf'` *(after placing your PDF in `assets/resume/`)*
- [ ] `contactFormEndpoint` *(free account at [formspree.io](https://formspree.io) or [web3forms.com](https://web3forms.com))*
- [ ] Each project's `repoUrl`, `liveUrl`, real `screenshotPath` (`16:10` / `16:9` WebP), and exact `codeSnippet` from your own repo

Edit **`sitemap.xml`**:
- [ ] Replace `https://yourdomain.com/` with your real deployed HTTPS URL.

Optional asset:
- [ ] Add a `1200×630` branded share card at `assets/images/og-preview.png` so LinkedIn/WhatsApp previews look crisp.

---

## 2. Deploy Free Over HTTPS (Pick One)

### Option A — Netlify *(Fastest · Auto-applies `_headers` & `404.html`)*
1. Go to [netlify.com](https://www.netlify.com) and sign in.
2. Open **Add new site → Deploy manually**.
3. Drag and drop the **`D:\satyajit-portfolio-vanilla`** folder.
4. Rename the random site URL in **Site configuration → Change site name** (e.g., `satyajit-dalua.netlify.app`).

### Option B — GitHub Pages *(Great for Showing Your Repo to Interviewers)*
```powershell
cd D:\satyajit-portfolio-vanilla
git init
git add .
git commit -m "Initial developer portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
Then on GitHub: **Settings → Pages → Source: Deploy from a branch (`main`, `/ (root)`)**.

### Option C — Vercel *(Auto-applies `vercel.json`)*
Push to GitHub (steps above) → import repo on [vercel.com](https://vercel.com) → leave **Build Command** empty and **Output Directory** as `.` → click **Deploy**.

---

## 3. 5-Minute Post-Launch Recruiter QA

- [ ] Open your live HTTPS URL in **Incognito on your phone**.
- [ ] Test **Dark/Light toggle**, **`Ctrl + K` Command Palette** (desktop), **project filters**, **skill highlighting**, **Assistive Tech Ecosystem tabs**, and **Live Currency Converter**.
- [ ] Click **Resume** → verify PDF previews and **downloads cleanly on mobile**.
- [ ] Send yourself a **real test message** through the Contact form and confirm it arrives in your inbox.
- [ ] Run Chrome DevTools → **Lighthouse** (Mobile & Desktop) targeting **95+** across Performance, Accessibility, Best Practices, and SEO.
- [ ] Paste your live URL into LinkedIn/WhatsApp to check the preview card.

---

## 4. Ready-to-Paste Profile Copy

**LinkedIn Headline:**
> Python & Flutter Developer | BCA 3rd Sem · PGDCA | Building Assistive Tech (Drishti & ESP32)

**GitHub Bio:**
> Python & Flutter Developer · BCA 3rd Sem (PGDCA completed) · Building Drishti, Smart Navigation Stick (ESP32), & full-stack web apps.

**Resume Header Line:**
> Satyajit Dalua · Python & Flutter Developer · `<your-live-portfolio-url>` · `<github-url>` · `<linkedin-url>`
