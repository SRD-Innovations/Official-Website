# Master Project Plan & Execution Strategy
## SRD Innovations Official Website Project

**Document Version:** 1.0.0  
**Project Lead / PM:** Dinuka ([`@dinukasrd`](https://github.com/dinukasrd)) & Antigravity  
**Organization:** SRD Innovations ([`https://github.com/SRD-Innovations`](https://github.com/SRD-Innovations))  

---

## 1. Executive Summary & Goals

The goal of this project is to plan, architect, develop, test, and deploy the official corporate website for **SRD Innovations**.

### Core Constraints & Guidelines:
1. **Zero Financial Cost**: Utilize 100% free-tier, modern industry-standard platforms (GitHub Pages / Vercel, GitHub Actions, free form providers).
2. **No Unapproved Pushes to Main**: Strict compliance with branching rules. The `main` branch is strictly reserved for production tags. All active development happens on `develop` and feature branches.
3. **Structured Roles**:
   - **Nirmal** (`@nirmalsrdinnovations`): Business Analyst (Requirements, User Validation).
   - **Dinuka** (`@dinukasrd`): Project Manager (Sprint Oversight, Schedule, Delivery).
   - **Rasindu** (`@rasindu-srd`): Lead Developer (Core Code, System Execution, Technical Delivery).
   - **Antigravity**: Tech Lead / PM / BA AI Assistant (Documentation, Architecture, Reviews).

---

## 2. Work Breakdown Structure (WBS) & Sprint Schedule

```mermaid
gantt
    title SRD Innovations Website - Project Master Roadmap
    dateFormat  YYYY-MM-DD
    section Sprint 1: Setup & SRS
    Requirements & Architecture Docs :done, s1a, 2026-08-01, 3d
    Git Repository & Branching Setup :active, s1b, 2026-08-03, 2d
    section Sprint 2: Design & Token System
    Design System & Design Mockup    :s2a, 2026-08-05, 4d
    Asset & Font Management Setup    :s2b, 2026-08-08, 2d
    section Sprint 3: Core Layout & Pages
    Header, Hero, Navigation         :s3a, 2026-08-10, 3d
    About Us & Services Sections     :s3b, 2026-08-13, 3d
    Portfolio & GitHub Live Metrics  :s3c, 2026-08-15, 3d
    section Sprint 4: Interactivity & Forms
    Contact Form & Free Email Hook   :s4a, 2026-08-18, 3d
    Team Cards & Social Links        :s4b, 2026-08-20, 2d
    section Sprint 5: Testing & QA Audit
    Lighthouse Performance & SEO Audit:s5a, 2026-08-22, 3d
    WCAG Accessibility & Mobile QA   :s5b, 2026-08-24, 2d
    section Sprint 6: Staging & Release
    Staging Build Review (develop)   :s6a, 2026-08-26, 2d
    Production Tag & Deploy to Main  :s6b, 2026-08-28, 2d
```

### Detailed Sprint Breakdown

#### Sprint 1: Foundation, SRS & Workflow Setup (Current)
- [x] Establish SRS Document (`docs/SRS.md`)
- [x] Define Master Project Plan (`docs/PROJECT_PLAN.md`)
- [x] Establish Git Branching & Workflow Rules (`docs/BRANCHING_STRATEGY.md`)
- [x] Architectural Tech Stack Blueprint (`docs/ARCHITECTURE.md`)
- [ ] Initialize local repository & push initial commit to `develop` branch.

#### Sprint 2: Design System & Visual Foundation
- [ ] Establish CSS Custom Property design tokens (Color Palette, Glassmorphism, Typography).
- [ ] Integrate Google Fonts (`Inter` / `Outfit`) and asset directory structure.
- [ ] Create UI wireframes / mockups (via `generate_image` or prototype).

#### Sprint 3: Core Page Sections (Frontend Assembly)
- [ ] Implement responsive sticky Navigation Header with glassmorphism effect.
- [ ] Implement Hero section with high-impact typography and CTA buttons.
- [ ] Implement About Us, Vision, and Core Values cards.
- [ ] Implement Services & Products interactive cards.
- [ ] Implement Projects showcase with live GitHub org data fetch.

#### Sprint 4: Contact System & Team Profiles
- [ ] Build Contact Us form with client validation.
- [ ] Integrate free email backend endpoint (Formspree / Web3Forms).
- [ ] Build Team profile grid (Nirmal - BA, Dinuka - PM, Rasindu - Dev).
- [ ] Build Footer with organizational links and legal notice.

#### Sprint 5: Quality Assurance & Optimization Audit
- [ ] Conduct Lighthouse performance test (Target: 95+ score).
- [ ] Conduct WCAG 2.1 AA Accessibility audit.
- [ ] Validate cross-browser & mobile responsiveness across viewport sizes.
- [ ] SEO audit (Meta tags, Open Graph, Sitemap generation).

#### Sprint 6: Staging, Approval & Production Release
- [ ] Code review & approval on `develop` branch by Tech Lead & PM.
- [ ] Merge `develop` into `main` for Production Release (v1.0.0).
- [ ] Automated deployment to GitHub Pages / Vercel.
- [ ] Final smoke testing on production live URL.

---

## 3. RACI Responsibility Assignment Matrix

| WBS Task / Deliverable | Business Analyst (Nirmal) | Project Manager (Dinuka) | Lead Dev (Rasindu) | Tech Lead (Antigravity) |
| :--- | :---: | :---: | :---: | :---: |
| **Requirements & SRS** | **Accountable (A)** | Responsible (R) | Consulted (C) | Responsible (R) |
| **Project Plan & Roadmap** | Consulted (C) | **Accountable (A)** | Informed (I) | Responsible (R) |
| **Git Branching Policy** | Informed (I) | **Accountable (A)** | Responsible (R) | Responsible (R) |
| **Architecture & Stack** | Consulted (C) | Informed (I) | Responsible (R) | **Accountable (A)** |
| **Frontend Implementation**| Consulted (C) | Informed (I) | **Accountable (A)** | Responsible (R) |
| **QA, Testing & SEO Audit**| Responsible (R) | Responsible (R) | Responsible (R) | **Accountable (A)** |
| **Production Release** | Informed (I) | **Accountable (A)** | Responsible (R) | Responsible (R) |

*Key: **R** = Responsible, **A** = Accountable, **C** = Consulted, **I** = Informed*

---

## 4. Risk Management & Mitigation Matrix

| Risk ID | Description | Impact | Likelihood | Mitigation Strategy |
| :--- | :--- | :---: | :---: | :--- |
| **R-01** | Accidental direct commit to `main` branch | High | Medium | Enforce strict GitHub Branch Protection rules; require PR approval for `main`. |
| **R-02** | Contact form spam submissions | Medium | High | Integrate client honeypot field & free captcha / rate limiter. |
| **R-03** | Free tier API limit exceeded (e.g. GitHub API) | Low | Medium | Client-side fallback caching & static fallback json for repository metrics. |
| **R-04** | Performance degradation due to unoptimized assets | High | Low | Enforce WebP image compression, inline SVG icons, and standard build minification. |

---

## 5. Ongoing Project Tracking Plan

To track progress along the way as requested:

1. **GitHub Projects Kanban Board**:
   - Create a GitHub Project under [`SRD-Innovations`](https://github.com/SRD-Innovations) titled **"Website Development Roadmap"**.
   - Columns: `Backlog`, `Ready for Sprint`, `In Progress`, `In Review / PR`, `Done`.
2. **Issue Linking**:
   - Every sprint task will be mapped to a GitHub Issue tagged with labels (`enhancement`, `bug`, `documentation`).
3. **Commit & PR Traceability**:
   - All PRs must reference their corresponding issue ID (e.g., `Closes #12`).
