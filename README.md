# Binke Xu — Portfolio Website & Engineering Showcase

A personal portfolio built with **React 19** using a **Monograph single-page layout** and an **Aotearoa Teal** light/dark theme. Covers public-sector data engineering, analytics platforms, local-first AI tools, and peer-reviewed IEEE research.

[![React](https://img.shields.io/badge/React-19.1.1-61dafb?logo=react&logoColor=black)](https://react.dev/)
[![Theme](https://img.shields.io/badge/Theme-Aotearoa%20Teal%20(Light%20%2F%20Dark)-0f766e)](https://binkexu.github.io/binke-xu-portfolio/)
[![Status](https://img.shields.io/badge/Status-Permanent%20Resident%20(Full%20NZ%20Work%20Rights)-success)](https://www.linkedin.com/in/binke-xu-/)
[![Tests](https://img.shields.io/badge/Tests-Passing%20(100%25)-brightgreen)](https://github.com/BinkeXu/binke-xu-portfolio)
[![Changelog](https://img.shields.io/badge/Changelog-v3.0.0-blue)](CHANGELOG.md)
[![License](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

---

## Key Highlights & Architecture

### 1. Monograph Editorial Layout & Aotearoa Teal Theme
- **Zero-Flash Light Mode Default**: Opens in calm **Aotearoa Teal Light** (`#F5F7F6` surface, `#0F766E` teal accent) via `<html data-theme="light">`, with a persistent Light/Dark toggle (`#0D1216` / `#2DD4BF` in Dark Mode).
- **Editorial Typography**: Pairs `Newsreader` serif display headings with `Inter` body text and `JetBrains Mono` metric proof pills and right-margin marginalia.
- **Five Structured Chapters**: Single-page narrative flow (`Home`, `Experience & Education`, `Flagship & Systems`, `Peer-Reviewed Research`, `Technical Capabilities`, `Get In Touch`) with smooth anchor scrolling and deep-linking hash URLs (`#projects`, `#publications`, `#skills`, `#contact`).

### 2. Career & Education Journey (Chapter I)
- **Nov 2026 – Feb 2027**: **Intern – Data Strategy & Operational Products (ARG Programme)** | *Ministry of Social Development (MSD), Wellington*
  - Selected for the Analytics and Research in Government (ARG) summer internship within MSD's Information, Data & Analytics division; queries and joins multi-schema dimensional models in Snowflake and translates SQL analysis into executive briefings.
- **Jun 2026 – Oct 2026**: **National Communications Officer** | *Access Community Health, Wellington*
  - Managed nationwide healthcare operational triage, processing **60 quotes and mission-critical requests daily** under strict SLAs.
- **2023 – 2024**: **MSc in Artificial Intelligence (Grade A with Distinction)** | *Victoria University of Wellington*
  - Authored 2 peer-reviewed IEEE publications; engineered genetic algorithm neural architecture search (`GA-U-Net-B`) cutting parameters by 95%.
- **Sep 2022 – Mar 2023**: **Research Assistant** | *Victoria University of Wellington & Manaaki Whenua – Landcare Research*
  - Built PyTorch, OpenCV, and NumPy computer vision pipelines for canopy semantic segmentation.
- **2018 – 2023**: **BE (Hons) in Software Engineering (Second Class Hons Div 1)** | *Victoria University of Wellington*

### 3. Flagship & Engineering Systems (Chapter II)
- **Flagship Split Showcase**: *New Zealand Labour Market & Income Intelligence Dashboard*
  - **Live Demo**: [nz-labour-dashboard.vercel.app](https://nz-labour-dashboard.vercel.app/)
  - **Repository**: [GitHub Repository](https://github.com/BinkeXu/New-Zealand-Labour-Market-Income-Intelligence-Dashboard)
  - Features an interactive 2D NZ regional choropleth map across 6 metrics, 58 quarters of Stats NZ HLFS, 26-year IRD PAYE tax records (2.84M returns), 65 authoritative INZ Green List occupations, PAYE/ACC take-home pay calculator, weekly GitHub Actions ETL, 70% bundle reduction, and 24/24 automated tests.
- **Core Engineering Systems**:
  - **Job Application Lifecycle Manager (JALM)**: Pure-Python desktop & headless `--json` CLI suite (`46.07 MB` zero-runtime executable, `7.4×` faster SQLite reads, `75 FPS` window resizing, 4-tab Strategic Report, `42` Pytest tests).
  - **Supply Chain Inventory Optimisation**: Multi-echelon analytics across 100k+ Olist orders and 30k+ SKUs (~20% capital saved at 95%+ service level, Plotly, Pytest, Docker).
  - **Local AI Knowledge Base (RAG)**: Privacy-first Ollama + Llama 3.2 + ChromaDB + LangChain retrieval pipeline evaluated with RAGAS.
  - **Enterprise Data Warehouse & BI Pipeline**: End-to-end Google BigQuery & dbt dimensional warehouse across 540k+ records.
  - **Machine Learning for Tree Image Segmentation**: `GA-U-Net-B` research codebase (95% parameter reduction, 2 IEEE publications).
- **Collapsible Academic Archive**: Keeps earlier university coursework (`2020 – 2021`, 4 projects) cleanly tucked behind an accessible expandable drawer.

### 4. Accessibility & Case-Study Modal
- **Portal-Mounted Dialog**: Mounted directly to `document.body` via `createPortal` to eliminate coordinate distortion at any scroll depth.
- **Full Keyboard Accessibility**: Traps `Tab` / `Shift+Tab` focus inside the modal, moves focus automatically to the Close button on open, restores focus to the triggering element on close, and supports `Escape` and backdrop dismissal.
- **Accessibility Baseline**: Includes a keyboard skip-to-content link, `:focus-visible` rings, `aria-current="page"` navigation states, and `prefers-reduced-motion` support.

### 5. Technical Capabilities & Contact (Chapters III–V)
- **Peer-Reviewed Research**: 2 IEEE conference papers (MIGARS & SSCI) with direct DOI & IEEE Xplore links.
- **3-Pillar Skills Matrix & Azure Credentials**: Data Engineering & Cloud (`Snowflake`, `Dimensional Modelling`, `dbt`, `BigQuery`, `SQL`, `Azure`, `Docker`, `CI/CD`), Machine Learning & AI (`Python`, `PyTorch`, `Ollama / Local RAG`, `ChromaDB`), Software Engineering (`React 19 & Vite`, `FastAPI`, `JavaScript / TS`), plus **Azure Fundamentals (AZ-900)** and **Azure AI Fundamentals (AI-900)**.
- **1-Click Copy Channels**: Instant clipboard copy for email (`Binkexu@gmail.com`) and NZ international phone (`+64 22 154 6027`) with transient `"Copied! ✓"` feedback.

---

## Repository Structure

```text
my-website/
├── public/
│   └── index.html                      # HTML shell with data-theme="light" & SEO metadata
├── src/
│   ├── components/
│   │   ├── Navbar.js / Navbar.css      # Sticky navigation bar & Light/Dark SVG toggle
│   │   ├── SinglePagePortfolio.js/.css # Monograph editorial chapters, showcase & marginalia
│   │   ├── ProjectModal.js             # Portal-mounted, focus-trapped case-study modal
│   │   ├── Projects.css                # Modal dialog and action button styles
│   │   └── Footer.js / Footer.css      # Unified footer, quick links & Back-to-Top
│   ├── data/
│   │   └── portfolioData.js            # Single source of truth for career, projects, research & skills
│   ├── img/
│   │   └── My-photo.png                # Lanczos-compressed portrait (644 KB)
│   ├── logos/                          # Social & brand icons
│   ├── App.js / App.css                # Section scroll engine & Aotearoa Teal design tokens
│   ├── App.test.js                     # Automated Jest & React Testing Library suite
│   ├── setupTests.js                   # Jest DOM matchers & window.scrollTo mock
│   └── index.js / index.css            # React 19 root mount
├── CHANGELOG.md                        # Version history and release notes
├── README.md                           # Architecture documentation & local setup
└── package.json                        # Scripts & dependencies
```

---

## Local Development & Testing

### Prerequisites
- Node.js (v18+ recommended)
- npm

### 1. Clone & Install
```bash
git clone https://github.com/BinkeXu/binke-xu-portfolio.git
cd binke-xu-portfolio
npm install
```

### 2. Start Development Server
```bash
npm start
```
Runs the application at [http://localhost:3000/binke-xu-portfolio](http://localhost:3000/binke-xu-portfolio).

### 3. Run Automated Tests
```bash
npm test -- --watchAll=false
```

### 4. Build for Production
```bash
npm run build
```

---

## Contact & Links

- **Name**: Binke Xu
- **Role**: Software & Data Engineer · Intern – Data Strategy & Operational Products (MSD)
- **Location**: Wellington, New Zealand
- **Status**: Permanent Resident (Full NZ Work Rights)
- **Email**: [Binkexu@gmail.com](mailto:Binkexu@gmail.com)
- **Phone**: [+64 22 154 6027](tel:+64221546027)
- **LinkedIn**: [linkedin.com/in/binke-xu-](https://www.linkedin.com/in/binke-xu-/)
- **GitHub**: [github.com/BinkeXu](https://github.com/BinkeXu)
