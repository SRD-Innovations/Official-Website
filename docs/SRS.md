# Software Requirements Specification (SRS)
## SRD Innovations Official Website

**Document Version:** 1.0.0  
**Status:** Approved Draft  
**Author:** Business Analysis Team (`@nirmalsrdinnovations` & Antigravity)  
**Organization:** SRD Innovations (`https://github.com/SRD-Innovations`)  

---

## 1. Introduction

### 1.1 Purpose
This Software Requirements Specification (SRS) details the functional, non-functional, and structural requirements for the official company website of **SRD Innovations**. It serves as the single source of truth for design, development, quality assurance, and stakeholder review.

### 1.2 Scope
The official website will act as the digital flagship storefront for SRD Innovations. It will highlight the company's technology capabilities, software solutions, core team, product portfolio, and contact gateways. The application will be optimized for lightning-fast performance, modern visual aesthetics, top-tier SEO ranking, and zero operational infrastructure cost by leveraging open-source and free-tier technologies.

### 1.3 Stakeholders & Project Team

| Role | Name | GitHub Handle | Primary Email |
| :--- | :--- | :--- | :--- |
| **Business Analyst (BA)** | Nirmal | [`@nirmalsrdinnovations`](https://github.com/nirmalsrdinnovations) | `nirmal.srdinnovations@gmail.com` |
| **Project Manager (PM)** | Dinuka | [`@dinukasrd`](https://github.com/dinukasrd) | `dinuka.srdinnovations@gmail.com` |
| **Lead Developer** | Rasindu | [`@rasindu-srd`](https://github.com/rasindu-srd) | `rasindu.srdinnovations@gmail.com` |
| **Tech Lead / AI Assistant** | Antigravity | N/A | Automated Pair Partner |

---

## 2. Functional Requirements

### FR-1: Global Navigation & Branding Header
- **FR-1.1 Header Component**: Sticky navigation bar with blur/glassmorphism effect upon scroll.
- **FR-1.2 Brand Logo**: High-resolution SVG logo with dark/light mode adaptable styling.
- **FR-1.3 Nav Links**: Direct smooth-scroll anchors for: `Home`, `About Us`, `Services & Products`, `Portfolio/Projects`, `Careers/Team`, and `Contact`.
- **FR-1.4 CTA Button**: Prominent "Get In Touch" button directing to the contact section.

### FR-2: Hero Section (First Impression)
- **FR-2.1 Value Proposition Headline**: High-impact, modern typographic headline detailing SRD Innovations' core domain (e.g., Enterprise Software Solutions, AI Integration, Cloud Engineering).
- **FR-2.2 Subheadline & Tags**: Brief, engaging summary of key capabilities.
- **FR-2.3 Dynamic Visual Elements**: Modern ambient gradients, animated particle background or high-tech UI visual mockups.
- **FR-2.4 Interactive CTAs**: Primary action ("Explore Our Work") and Secondary action ("Schedule Consultation").

### FR-3: About Us & Vision
- **FR-3.1 Mission & Vision Statements**: Clear corporate values and forward-looking tech goals.
- **FR-3.2 Core Strengths**: Card layout summarizing engineering standards, innovation mindset, and customer satisfaction.

### FR-4: Services & Solutions Portfolio
- **FR-4.1 Service Cards**: Interactive grid featuring services (Custom Software Development, Web & Mobile App Engineering, AI/ML Solutions, Cloud Architecture & DevOps).
- **FR-4.2 Detail Overlays/Modals**: Expandable technical details and tech stack badges for each service offering.

### FR-5: Projects & Case Studies Showcase
- **FR-5.1 Portfolio Gallery**: Interactive filterable project cards (Category: Web Apps, Mobile, AI, Open Source).
- **FR-5.2 GitHub Integration**: Dynamic metrics display (live stars/forks/repos fetched via GitHub REST API for `SRD-Innovations`).

### FR-6: Team & Leadership Section
- **FR-6.1 Profile Cards**: Highlights key team members:
  - **Nirmal** - Business Analyst (`@nirmalsrdinnovations`)
  - **Dinuka** - Project Manager (`@dinukasrd`)
  - **Rasindu** - Lead Developer (`@rasindu-srd`)
- **FR-6.2 Social & GitHub Links**: Direct clickable links to official GitHub profiles and LinkedIn/email handles.

### FR-7: Contact & Inquiry System
- **FR-7.1 Inquiry Form**: Contact form with validation fields (Full Name, Email Address, Subject, Message).
- **FR-7.2 Spam Protection**: Client-side rate limiting / honeypot captcha integration.
- **FR-7.3 Free Email Dispatch**: Integration with free form submission tools (Formspree, Web3Forms, or EmailJS free tier) dispatching messages directly to company email inbox.
- **FR-7.4 Direct Contact Details**: Display official email addresses (`rasindu.srdinnovations@gmail.com`, `nirmal.srdinnovations@gmail.com`, `dinuka.srdinnovations@gmail.com`).

### FR-8: Footer & Legal Section
- **FR-8.1 Organization Links**: Quick sitemap links, GitHub org link (`https://github.com/SRD-Innovations`).
- **FR-8.2 Copyright & Socials**: Dynamic copyright year, privacy policy link, terms of service placeholder.

---

## 3. Non-Functional Requirements (NFR)

### 3.1 Performance & Optimization
- **Lighthouse Performance Score**: Minimum **95+** on Mobile and Desktop.
- **First Contentful Paint (FCP)**: < 1.0 second.
- **Largest Contentful Paint (LCP)**: < 1.8 seconds.
- **Cumulative Layout Shift (CLS)**: < 0.05.

### 3.2 Hosting & Infrastructure Cost
- **Budget Target**: **$0.00 / month (100% Free)**.
- **Deployment Platform**: GitHub Pages, Vercel Free Tier, or Netlify Free Tier.
- **Domain Strategy**: Free `.github.io` subdomain initially, configured for custom domain (`srdinnovations.com`) seamless DNS attachment later.

### 3.3 Search Engine Optimization (SEO)
- **Meta Tags**: Open Graph (OG) tags, Twitter Cards, canonical URLs, JSON-LD Structured Data (Organization schema).
- **Semantic HTML**: Strict standard HTML5 tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`).
- **Sitemap & Robots**: Automated `sitemap.xml` and `robots.txt` generation.

### 3.4 Accessibility (a11y)
- **Standard**: Full compliance with **WCAG 2.1 AA**.
- **Keyboard Navigation**: 100% operable via keyboard with visible focus states (`:focus-visible`).
- **Screen Reader Support**: Valid ARIA labels, image `alt` attributes, and logical DOM hierarchy.

### 3.5 Security
- **HTTPS Enforcement**: Mandatory SSL/TLS encryption.
- **Security Headers**: Content Security Policy (CSP), X-Frame-Options, X-Content-Type-Options.
- **Zero Vulnerability Dependencies**: Automated dependabot audits.

---

## 4. User Stories & Acceptance Criteria

### US-1: Visitor Wants to Understand Company Capability
- **As a** potential client or developer
- **I want to** review SRD Innovations' services and portfolio
- **So that** I can evaluate their technical expertise and pitch collaboration.
- **Acceptance Criteria**:
  1. Service cards load cleanly in < 1 second.
  2. Each service card lists key technologies and deliverables.
  3. Clicking a portfolio item displays live demo or GitHub project repository.

### US-2: Client Sends Inquiry
- **As a** prospective client
- **I want to** submit a contact form with project scope
- **So that** the project management and sales team can contact me.
- **Acceptance Criteria**:
  1. Form validates empty or invalid email formats instantly.
  2. Submitting displays a clean success toast/notification.
  3. Notification email arrives at company inbox without server backend cost.

---

## 5. Document Sign-off

- **Business Analyst**: Nirmal (`@nirmalsrdinnovations`) — Approved
- **Project Manager**: Dinuka (`@dinukasrd`) — Approved
- **Lead Developer**: Rasindu (`@rasindu-srd`) — Approved
