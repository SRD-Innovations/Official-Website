# Git Branching Strategy & Workflow Standard
## SRD Innovations Engineering Standard

**Document Version:** 1.0.0  
**Effective Date:** August 2026  
**Applies To:** All repository contributors & automated systems  
**Enforcement:** Strict (Mandatory PR & Branch Protection)  

---

## 1. Core Rule & Objective

> [!CAUTION]
> **CRITICAL RULE**: Under no circumstances shall direct pushes or unreviewed commits be made to the `main` branch. 
> The `main` branch represents verified, production-deployed releases ONLY.

---

## 2. Branch Hierarchy & Purpose

```
main (Production Releases ONLY - Protected)
  ▲
  │ (Release PR after QA sign-off)
  │
develop (Active Integration Branch - Default Working Branch)
  ▲
  ├────── feature/US-01-hero-section
  ├────── feature/US-04-contact-form
  ├────── bugfix/fix-mobile-nav-overflow
  └────── docs/update-srs-spec
```

### 2.1 Branch Definitions

| Branch Name | Base Branch | Target Merge | Purpose & Rules |
| :--- | :--- | :--- | :--- |
| **`main`** | `release/*` or `develop` | N/A (Production) | Production release state ONLY. Tagged with version numbers (e.g. `v1.0.0`). Strict branch protection. |
| **`develop`** | `main` | `main` | Default development integration branch. Nightly / Staging state. All features merge here first. |
| **`feature/*`** | `develop` | `develop` | New feature implementation. Named as `feature/<short-desc>` or `feature/<issue-id>-<desc>`. |
| **`bugfix/*`** | `develop` | `develop` | Bug fixes during active development. Named as `bugfix/<short-desc>`. |
| **`docs/*`** | `develop` | `develop` | Documentation updates & project plan revisions. |
| **`hotfix/*`** | `main` | `main` & `develop` | Urgent production fixes. Created off `main`, merged back into both `main` and `develop`. |

---

## 3. Commit Message Conventions (Conventional Commits)

All commits MUST follow the **Conventional Commits 1.0.0** specification:

`<type>(<scope>): <short summary in imperative present tense>`

### Supported Types:
- **`feat`**: A new feature implementation for the user.
- **`fix`**: A bug fix.
- **`docs`**: Documentation only changes.
- **`style`**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc).
- **`refactor`**: A code change that neither fixes a bug nor adds a feature.
- **`perf`**: A code change that improves performance.
- **`test`**: Adding missing tests or correcting existing tests.
- **`chore`**: Maintenance tasks, build configuration, dependency updates.

### Examples:
```bash
git commit -m "docs(srs): update non-functional requirements for WCAG 2.1 AA"
git commit -m "feat(contact): integrate free-tier form submission endpoint"
git commit -m "fix(nav): correct mobile menu overflow on screen width < 380px"
```

---

## 4. Pull Request (PR) & Code Review Workflow

### 4.1 Step-by-Step Workflow for Developers

1. **Sync Local Workspace**:
   ```bash
   git checkout develop
   git pull origin develop
   ```

2. **Create Feature Branch**:
   ```bash
   git checkout -b feature/US-01-hero-section
   ```

3. **Commit Work incrementally**:
   Follow Conventional Commit rules.

4. **Push Feature Branch to Remote**:
   ```bash
   git push -u origin feature/US-01-hero-section
   ```

5. **Open Pull Request (PR) against `develop`**:
   - Provide clear title: `feat(hero): Implement high-impact hero header`.
   - Link related issue in description: `Closes #4`.
   - Assign Reviewer: Tech Lead / PM (`@dinukasrd`, `@rasindu-srd`, or Antigravity).

6. **Code Review & CI Validation**:
   - Minimum **1 approval** required before merging into `develop`.
   - All automated CI checks (linting, build verification) must pass.

7. **Production Release (Merge `develop` -> `main`)**:
   - Executed only at sprint end / release milestone.
   - PM / Tech Lead creates PR from `develop` into `main`.
   - Tag commit upon merge: `git tag -a v1.0.0 -m "Release v1.0.0"`.

---

## 5. GitHub Repository Configuration Checklist

For PM / Lead Dev setup on [`https://github.com/SRD-Innovations/Website`](https://github.com/SRD-Innovations):

- [ ] Set `develop` as the **Default Branch** in GitHub Repository Settings.
- [ ] Enable **Branch Protection Rules** for `main`:
  - [x] Require pull request before merging.
  - [x] Require approvals (1 reviewer).
  - [x] Require status checks to pass before merging.
  - [x] Restrict direct pushes to `main`.
- [ ] Enable **Dependabot Alerts & Security Updates**.
