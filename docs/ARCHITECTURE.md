# Technical Architecture & Technology Stack Blueprint
## SRD Innovations Official Website

**Document Version:** 1.0.0  
**Author:** Tech Lead Team (Antigravity & Lead Dev `@rasindu-srd`)  
**Organization:** SRD Innovations (`https://github.com/SRD-Innovations`)  

---

## 1. Architectural Principles & Requirements

1. **Zero Cost Infrastructure**: 100% free hosting, free automated build/deploy, free contact handling.
2. **Maximum Performance**: Optimized static delivery, low latency, near 100 Lighthouse score.
3. **SEO & Social Sharing Ready**: Semantic HTML structure, full Open Graph, Twitter metadata, schema markup.
4. **Design Excellence**: Modern dark-mode aesthetic, vibrant modern typography, subtle glassmorphism, responsive micro-animations.

---

## 2. Technology Stack Evaluation & Recommendations

| Layer | Recommended Choice | Rationale & Alternatives Considered | Monthly Cost |
| :--- | :--- | :--- | :---: |
| **Core UI Engine** | **HTML5 + Modern Vanilla CSS & JS** or **Vite + React / Static Export** | Super fast build times, 0 runtime overhead, full control over animations & glassmorphism. | **$0.00** |
| **Styling System** | **Custom CSS Variables + Modern Design Tokens** | Flexible, zero runtime weight, native CSS grid/flexbox, custom dark mode, glassmorphism. | **$0.00** |
| **Typography** | **Google Fonts (`Outfit` / `Inter`)** | Free open-source typography via optimized web font loader. | **$0.00** |
| **Icons & Visuals** | **Lucide Icons / SVG Sprite Engine** | Lightweight vector graphics with zero layout shift. | **$0.00** |
| **Hosting Platform** | **GitHub Pages** (or Vercel Free Tier) | Free SSL, global CDN, direct native integration with GitHub organization repo (`SRD-Innovations`). | **$0.00** |
| **CI/CD Pipeline** | **GitHub Actions** | Automated build, linting, accessibility check, and GitHub Pages deployment on push to `main`. | **$0.00** |
| **Contact Form Backend**| **Web3Forms / Formspree Free Tier** | Free contact form submissions directly emailed to `rasindu.srdinnovations@gmail.com` with zero server backend. | **$0.00** |
| **Live GitHub Metrics** | **GitHub REST API (`api.github.com`)** | Free API endpoint for fetching live repos, stars, and organization stats for `SRD-Innovations`. | **$0.00** |

---

## 3. Recommended Repository & Directory Architecture

```
Website/
├── .github/
│   └── workflows/
│       ├── ci-cd.yml           # Automated lint, build, test, and deploy workflow
│       └── dependabot.yml      # Automated security dependency updates
├── docs/
│   ├── SRS.md                  # Software Requirements Specification
│   ├── PROJECT_PLAN.md         # Master Project Roadmap & WBS
│   ├── BRANCHING_STRATEGY.md   # Git Flow & Branching Rules
│   └── ARCHITECTURE.md         # Technical Architecture & Stack Blueprint
├── public/
│   ├── favicon.ico
│   ├── robots.txt
│   ├── sitemap.xml
│   └── assets/
│       ├── images/             # Optimized WebP logo and visual graphics
│       └── icons/              # SVG vectors
├── src/
│   ├── styles/
│   │   ├── variables.css       # Core Design Tokens (colors, typography, spacing)
│   │   ├── main.css            # Base reset & typography
│   │   └── components/         # Modular CSS rules (header, hero, cards, form)
│   └── scripts/
│       ├── main.js             # Main entry point & interaction handlers
│       ├── github-api.js       # Live org stats fetcher
│       └── contact-form.js     # Form validation & submission client
├── index.html                  # Main static SPA entry point with SEO metadata
├── package.json                # Project manifest & build scripts
└── README.md                   # Project overview & documentation index
```

---

## 4. CI/CD & Deployment Pipeline Architecture

```mermaid
flowchart LR
    A[Dev Push to feature/*] --> B[Pull Request to develop]
    B --> C{CI Checks}
    C -- Pass --> D[Merge to develop]
    D --> E[Staging Preview]
    E --> F[Release PR to main]
    F --> G{Production CI}
    G -- Pass --> H[Merge & Tag Release]
    H --> I[GitHub Actions Deploy]
    I --> J[Live Production Website]
```

### Pipeline Automated Actions:
1. **Lint & Validation**: Check HTML/CSS validity and formatting.
2. **SEO & Metadata Verification**: Ensure all pages have titles, meta descriptions, and alt tags.
3. **Build Step**: Bundle/minify static assets.
4. **Deploy**: Push build artifacts to `gh-pages` branch or Vercel static deployment target.

---

## 5. Security & Risk Governance

1. **Environment Variables**: No sensitive secret keys required for static site; contact endpoints use public free keys with domain origin restrictions.
2. **Content Security Policy (CSP)**: Restrict script origins to local scripts and verified CDNs (Google Fonts, GitHub API).
3. **HTTPS Enforcement**: Standard force-HTTPS redirection enabled on hosting provider.
