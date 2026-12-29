# Changelog

All notable changes to Binke Xu's Portfolio Website will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [3.0.1] - 2026-12-29

### Removed
- **Public Phone Number**: Removed mobile number from the Contact section, `portfolioData.js`, `README.md`, and current `CHANGELOG.md` entries to reduce spam/scraping risk. Replaced the Phone card with a LinkedIn & GitHub card.

---

## [3.0.0] - 2026-12-29

### Added
- **Monograph Editorial Redesign**: Rebuilt the portfolio as a single-page editorial monograph with `Newsreader` serif display typography, right-margin metric marginalia, five structured chapters (`Experience & Education`, `Flagship & Systems`, `Peer-Reviewed Research`, `Technical Capabilities`, `Get In Touch`), and a collapsible `Earlier University Projects (4)` drawer.
- **Aotearoa Teal Design System (Light Default + Dark Toggle)**: Introduced a calm Wellington-inspired Light Mode default (`#F5F7F6` / `#0F766E`) paired with an accessible Dark Mode (`#0D1216` / `#2DD4BF`) persisted to `localStorage`.
- **MSD Government Internship**: Added *Intern – Data Strategy & Operational Products (ARG Programme)* at the Ministry of Social Development (Nov 2026 – Feb 2027), alongside `Snowflake` and `Dimensional Modelling` in the Technical Capabilities matrix.
- **Single Source of Truth (`src/data/portfolioData.js`)**: Centralised all career entries, projects, verified metric proof pills, IEEE publications, skills, Azure certifications, and contact data.
- **WCAG Accessibility Hardening**: Added full `Tab` / `Shift+Tab` keyboard focus trapping, automatic close-button focus, and trigger focus restoration to `ProjectModal.js`, plus a keyboard skip-to-content link, `:focus-visible` rings, `aria-current="page"` navigation states, and `prefers-reduced-motion` support.

### Changed
- **GitHub-Synced Project Catalogue**:
  - Updated *New Zealand Labour Market & Income Intelligence Dashboard* with the 2D NZ regional choropleth map (6 metrics), 58-quarter HLFS, 26-year IRD PAYE (2.84M returns), 65 INZ Green List roles, PAYE/ACC calculator, weekly GitHub Actions ETL, and 24/24 tests.
  - Updated *Job Application Lifecycle Manager (JALM)* with the Dec 2026 pure-Python zero-runtime overhaul (`46.07 MB` exe, `7.4×` faster SQLite, `75 FPS` resize, headless `--json` CLI, 4-tab Strategic Report, `42` Pytest tests).
  - Updated *Supply Chain Inventory Optimisation* with live GitHub repository link, Olist 100k+ orders / 30k+ SKUs benchmarks, and Docker/Pytest stack.
- **Career Timeline & Contact Polish**: Closed *Access Community Health* dates to `Jun 2026 – Oct 2026` ahead of the MSD internship and standardised NZ international phone formatting (later removed in v3.0.1).
- **Lean Production Bundle**: Removed legacy multi-tab component files and unused assets from `master`, streamlining the codebase around `SinglePagePortfolio.js`, `ProjectModal.js`, `Navbar.js`, and `Footer.js`.

---

## [2.2.0] - 2026-10-31

### Changed
- **New Zealand Labour Market Dashboard Feature & Architecture Update**:
  - Integrated the authoritative Immigration New Zealand (INZ) Green List Engine mapping 4-digit ANZSCO unit groups to INZ Operational Manual Appendices 13 & 14 (expanding verified fast-track residency occupations from 5 to 65 across Tier 1, Tier 2, and Sector agreements).
  - Modeled the official New Zealand PAYE & ACC Tax Calculator (`calculateNZTakeHomePay`) covering all 5 statutory brackets and the 1.60% ACC earner levy, powering real-world gross vs. net take-home pay comparisons.
  - Added head-to-head regional relocation benchmarking and 1-click pre-filtered career action search buttons for SEEK NZ and TradeMe Jobs.
  - Verified multi-tier automated test suite passing 24/24 tests (10 JS tests via Node 24 native runner in ~14ms + 14 Python ETL tests).
- **Job Application Lifecycle Manager (JALM) Feature & Performance Update**:
  - Introduced headless CLI interface (`cli.py`) designed for autonomous AI agent workflows (Antigravity) with structured `--json` subcommands (`add`, `list`, `get`, `set-status`, `set-jd`, `stats`).
  - Added dedicated Job Description viewer modal with scrollable editor, clipboard actions, and dual-persistence to SQLite and disk (`job_description.txt`).
  - Integrated local Ollama LLM role categorisation with toolbar bypass toggle and in-flight stream cancellation controls.
  - Engineered 75 FPS smooth window resizing by debouncing geometry updates to 40ms and freezing canvas widget propagation (`pack_propagate(False)`), slashing resize latency from 357.7ms to 13.3ms (96% drop).
  - Hardened database reliability with native Python dictionary conversions for SQLite rows and safe fallback handling for relocated workspace paths.

---

## [2.1.0] - 2026-10-29

### Added
- **Centered Project Modal Dialog**: Replaced inline card expansion with a focused, centered lightbox modal dialog mounted directly to `document.body` via React's `createPortal`, providing full viewport centering, blurred backdrop, ESC-key dismissal, and backdrop click-outside closing.
- **Deep-Linking Hash Routing**: Connected navigation state to `window.location.hash` with `hashchange` listeners, enabling browser back/forward history navigation and direct URL bookmarking (`/#projects`, `/#skills`, `/#contact`, etc.).
- **Automatic Smooth Scroll-to-Top**: Ensures the page automatically resets scroll position to top whenever active section changes.
- **Unified Site Footer**: Added a modern footer across all sections with identity branding, quick section navigation links, social channels, work rights status, and a smooth **"Back to Top ↑"** button.
- **1-Click Contact Copy Buttons**: Added quick-copy buttons for email (`Binkexu@gmail.com`) and phone (phone later removed in v3.0.1) with a transient 2-second **"Copied! ✓"** feedback toast.
- **Default Dark Mode**: Configured the website to default to dark mode on initial load with zero white-flash by setting `<html data-theme="dark">` in `public/index.html`.

### Changed
- **Full-Width Centered Career & Education Timeline**: Eliminated the awkward 50/50 split layout and duplicate "About Me" column, converting the timeline into an elevated, centered single-column layout (`max-width: 860px`).
- **Concise Timeline Achievement Summaries**: Replaced lengthy bullet-point lists with high-impact single-paragraph summaries highlighting core metrics (60 quotes/day healthcare SLA triage, Grade A Distinction, 2 IEEE papers, GA-U-Net-B 95% parameter reduction).
- **Hero Stats Bar Refinement**: Updated stats bar labels to prominently feature `MS Azure Certified` (AZ-900 & AI-900) and `2 Publications` (IEEE MIGARS & SSCI).
- **Curated Project Catalog Streamlining**: Removed the duplicate *New Zealand Labour Market Dashboard* card from the catalog list to establish it as the exclusive Flagship Hero showcase.
- **Crisp Vector SVGs**: Replaced platform-dependent emojis (`📧`, `📱`, `📍`, `🎯`, `💡`, `⚡`) with scalable, accessible vector SVGs across Contact and Projects components.
- **Skill Icon Accuracy**: Introduced dedicated vector icons for `JavaScript / TS` and `RESTful API Design` in the Skills matrix, replacing borrowed React and FastAPI logos.
- **Clickable Navbar Brand**: Wrapped the portfolio brand title in an accessible button returning immediately to the Home section.

### Verification & Testing
- **Test Suite**: Expanded Jest & React Testing Library test suite in `src/App.test.js` to 6 comprehensive tests covering recruiter hooks, modal dialogs, skills matrix, publications, and footer interactions (100% pass rate).
- **Production Build**: Verified zero-warning production compilation (`npm run build`).

---

## [2.0.0] - 2026-09-23

### Added
- **Flagship Hero Project Spotlight**: Featured the *New Zealand Labour Market & Income Intelligence Dashboard* with 3-part case study (Challenge, Solution, Architecture Win).
- **Relocated Professional Experience**: Consolidated career roles alongside academic degrees into the unified Career & Education Journey timeline.
- **3-Pillar Skills Matrix**: Categorized technical expertise into Data Engineering & Cloud, Machine Learning & AI, and Software Engineering & Web, alongside Microsoft Azure certifications.
- **Year Range Sorting Engine**: Added regex-based `parseProjectYear` utility to accurately resolve multi-year projects (e.g. `2022 - 2024` ➔ `2024`).

### Performance
- **Image Optimization**: Compressed high-resolution portrait from 6.22 MB to 644 KB (89.6% reduction) using Lanczos resampling.
- **Static Decoupling**: Extracted static datasets to module scope outside React render cycles.
- **Timer Cleanup**: Added explicit `clearTimeout` cleanup handlers to prevent memory leaks during rapid card interactions.

---

## [1.0.0] - 2025-05-10

### Initial Release
- Initial release of personal portfolio website built with React and Glassmorphism design system.
