/**
 * Centralised Portfolio Data Module (Single Source of Truth)
 *
 * Holds career history, projects, publications, skills, certifications,
 * and contact details for the Monograph portfolio.
 */

export const CAREER_JOURNEY = [
  {
    period: 'Nov 2026 – Feb 2027',
    title: 'Intern – Data Strategy & Operational Products (ARG Programme)',
    institution: 'Ministry of Social Development (MSD)',
    location: 'Wellington, NZ',
    badge: 'Current Role',
    badgeType: 'work',
    summary:
      "Selected for the Analytics and Research in Government (ARG) summer internship in MSD's Information, Data & Analytics division. I query and join multi-schema dimensional models in Snowflake across employment, vacancy, and job-seeker datasets to surface hiring barriers (such as experience and driver's licence requirements) and data-quality gaps, then turn those findings into concise briefings for operational teams.",
    skills: ['Snowflake', 'SQL', 'Dimensional Modelling', 'Data Quality', 'Executive Reporting'],
    marginNote: 'Snowflake · SQL\nMulti-schema\ndimensional models'
  },
  {
    period: 'June 2026 – Oct 2026',
    title: 'National Communications Officer',
    institution: 'Access Community Health',
    location: 'Wellington, NZ',
    badge: 'Healthcare Operations',
    badgeType: 'work',
    summary:
      'Managed nationwide healthcare triage, processing 60 quotes and urgent requests a day against tight SLAs and escalating clinical or operational issues quickly.',
    skills: ['Operational Triage', 'SLA Management', 'Stakeholder Comms'],
    marginNote: '60 quotes / day\nNationwide SLA triage'
  },
  {
    period: '2023 – 2024',
    title: 'MSc in Artificial Intelligence',
    institution: 'Victoria University of Wellington',
    location: 'Wellington, NZ',
    badge: 'Grade A (Distinction)',
    badgeType: 'education',
    summary:
      'Graduated with Distinction. Authored two peer-reviewed IEEE papers and built an evolutionary neural architecture search method (GA-U-Net-B) that cut model parameters by 95%.',
    marginNote: 'Grade A Distinction\n95% fewer parameters'
  },
  {
    period: 'September 2022 – March 2023',
    title: 'Research Assistant',
    institution: 'Victoria University of Wellington & Landcare Research',
    location: 'Wellington, NZ',
    badge: 'Research & Engineering',
    badgeType: 'work',
    summary:
      'Built PyTorch canopy segmentation pipelines with Manaaki Whenua – Landcare Research to map native New Zealand forest cover from aerial imagery.',
    skills: ['Python', 'PyTorch', 'Computer Vision', 'Remote Sensing'],
    marginNote: 'PyTorch · Remote sensing\nLandcare collaboration'
  },
  {
    period: '2018 – 2023',
    title: 'BE (Hons) in Software Engineering',
    institution: 'Victoria University of Wellington',
    location: 'Wellington, NZ',
    badge: 'Second Class Hons (Div 1)',
    badgeType: 'education',
    summary:
      'Focused on distributed systems, cloud computing, and full-stack development, completing team capstone projects in Agile sprints.',
    marginNote: '2nd Class Hons (Div 1)\nSystems & web engineering'
  }
];

export const FEATURED_PROJECT = {
  title: 'New Zealand Labour Market & Income Intelligence Dashboard',
  role: 'Lead Full-Stack & Data Engineer',
  year: '2026',
  demoLink: 'https://nz-labour-dashboard.vercel.app/',
  codeLink: 'https://github.com/BinkeXu/New-Zealand-Labour-Market-Income-Intelligence-Dashboard',
  technologies: [
    'React 19',
    'Vite',
    'Python 3.11 ETL',
    'Recharts',
    'SVG Choropleth Map',
    'INZ Green List Engine',
    'GitHub Actions',
    'Vercel'
  ],
  metrics: [
    { value: '2.84M', label: 'IRD tax returns' },
    { value: '65', label: 'INZ Green List roles' },
    { value: '58 Qtrs', label: 'Stats NZ HLFS' },
    { value: '70%', label: 'bundle size drop' },
    { value: '24/24', label: 'tests passing' }
  ],
  caseStudy: {
    challenge:
      'Employment, wage, rent, and immigration figures from MBIE, Stats NZ, IRD, and INZ are published in separate formats and spreadsheets, making it hard for job seekers and analysts to compare regional purchasing power, net take-home pay, and residency pathways in one place.',
    solution:
      'Built a weekly Python ETL pipeline that pulls Stats NZ HLFS unemployment (58 quarters) and 28-year income census data, 26-year IRD PAYE records (2.84M tax returns), MBIE vacancy and bonded-rent series, and an INZ Green List lookup covering 65 ANZSCO roles. Paired it with a 2D NZ regional choropleth map (6 toggleable metrics), a PAYE/ACC take-home pay calculator, a city relocation comparator, and pre-filtered SEEK and TradeMe job links.',
    architectureWin:
      'Split the React 19 + Vite bundle with React.lazy() and replaced heavy mapping libraries with custom vector SVG, cutting initial JS from 700 kB to 210 kB (70% smaller). Data refreshes weekly via GitHub Actions and runs against 24/24 automated tests (Node 24 native JS tests plus Python ETL checks).'
  }
};

export const PROJECTS = [
  {
    title: 'New Zealand Labour Market & Income Intelligence Dashboard',
    type: 'Lead Full-Stack & Data Engineer',
    category: 'data-ml',
    year: '2026',
    metricNote: '2.84M tax returns · 65 INZ roles',
    metricPills: ['2.84M IRD Returns', '65 INZ Roles', '−70% JS Bundle', '24/24 Tests'],
    description:
      'Combines MBIE Jobs Online, Stats NZ HLFS and Census, IRD PAYE (2.84M tax returns), and INZ Green List pathways in a single weekly-updated dashboard with an interactive 2D New Zealand regional map.',
    technologies: [
      'React 19',
      'Vite',
      'Python 3.11 ETL',
      'Recharts',
      'SVG Choropleth Map',
      'INZ Green List Engine',
      'GitHub Actions',
      'Vercel'
    ],
    features: [
      'Interactive 2D New Zealand regional choropleth map (custom vector SVG) across all 10 MBIE regions with 6 toggleable colour metrics (After-Rent Cash, Opportunity Score, Median Income, YoY Hiring, Unemployment, Rent Burden)',
      'Weekly Python ETL pipeline (GitHub Actions) ingesting Stats NZ HLFS unemployment (58 quarters), 28-year income census, 26-year IRD PAYE deciles (2.84M tax returns), and MBIE vacancy and bonded-rent series',
      'INZ Green List lookup mapping 4-digit ANZSCO unit groups to Immigration NZ Operational Manual Appendices 13 & 14 (65 verified roles across Tier 1, Tier 2, and Sector agreements) with 1-click filters',
      'NZ PAYE & ACC tax calculator for gross vs. net take-home pay comparisons and a side-by-side city relocation comparator',
      '1-click pre-filtered search links opening live vacancies on SEEK NZ and TradeMe Jobs'
    ],
    highlights: [
      'Connected 4 official NZ government sources (MBIE, Stats NZ, IRD 2.84M tax returns, INZ) in one automated weekly pipeline',
      'Expanded verified residency occupation coverage from 5 to 65 official INZ Green List roles',
      '24/24 automated tests passing (10 JS tests via Node 24 native runner + 14 Python ETL tests)',
      '70% bundle size reduction (700 kB down to 210 kB) via React.lazy() code splitting and custom SVG mapping'
    ],
    codeLink: 'https://github.com/BinkeXu/New-Zealand-Labour-Market-Income-Intelligence-Dashboard',
    demoLink: 'https://nz-labour-dashboard.vercel.app/'
  },
  {
    title: 'E-Commerce Customer Churn Prediction',
    type: 'Cloud Data Engineering & MLOps',
    category: 'data-ml',
    year: '2025',
    metricNote: '540k+ records · 0.89 AUC · <120ms',
    metricPills: ['540k+ Records', '0.89 AUC / 84% Recall', '<120ms API', 'BigQuery + dbt'],
    description:
      'Medallion data warehouse and real-time churn scoring API built with BigQuery, dbt, a containerised FastAPI service, and a Streamlit dashboard.',
    technologies: [
      'Google BigQuery',
      'dbt',
      'Python',
      'FastAPI',
      'Docker',
      'GitHub Actions CI/CD',
      'LightGBM',
      'Scikit-learn',
      'Streamlit'
    ],
    features: [
      'ELT pipeline transforming 540,000+ raw e-commerce records with dbt SQL models into a Medallion warehouse structure',
      'RFM (Recency, Frequency, Monetary) feature engineering computed in SQL window functions inside BigQuery',
      'Multi-algorithm ML training pipeline with hyperparameter tuning, reaching 0.89 AUC and 84% Recall',
      'Containerised FastAPI microservice serving churn predictions in under 120 ms on average',
      'GitHub Actions CI/CD running dbt schema checks and Python unit tests on every push'
    ],
    highlights: [
      'Processed 540,000+ transaction records in BigQuery with separate compute and storage',
      'Achieved 0.89 AUC and 84% Recall on customer churn classification',
      'Deployed a containerised FastAPI prediction endpoint at <120 ms average latency',
      'Automated dbt schema validation and container tests in GitHub Actions'
    ],
    codeLink: 'https://github.com/BinkeXu/E-Commerce-Customer-Churn-Prediction'
  },
  {
    title: 'Restaurant Intelligence System (RIS)',
    type: 'Local-First AI / GenAI / RAG',
    category: 'data-ml',
    year: '2025',
    metricNote: '5k+ reviews · −35% search noise',
    metricPills: ['5k+ Reviews', '100% Local Privacy', '−35% Noise', '>80% RAGAS'],
    description:
      'Local-only sentiment analysis and hybrid RAG app for restaurant reviews, running Llama 3.2 through Ollama with ChromaDB and cross-encoder reranking without external cloud APIs.',
    technologies: ['Python', 'LangChain', 'ChromaDB', 'Ollama (Llama 3.2)', 'FlashRank', 'Streamlit', 'RAGAS', 'BM25'],
    features: [
      'Processed 5,000+ customer reviews locally with Llama 3.2 via Ollama so review data never leaves the machine',
      'Hybrid retrieval combining ChromaDB vector embeddings with BM25 keyword search',
      'Local cross-encoder reranking with FlashRank, cutting search noise by 35%',
      'Query parser that extracts structured restaurant metadata and rating filters before retrieval',
      'Evaluated with RAGAS, scoring over 80% on retrieval relevance and faithfulness'
    ],
    highlights: [
      'Runs 100% locally with no third-party API calls or cloud costs',
      'Cut semantic search noise by 35% by adding FlashRank cross-encoder reranking',
      'Scored >80% on factual faithfulness and contextual relevance in RAGAS evaluations',
      'Streamlit UI with live vector search controls and an inspect mode for retrieved chunks'
    ],
    codeLink: 'https://github.com/BinkeXu/Restaurant-Intelligence-System'
  },
  {
    title: 'Supply Chain Inventory Optimisation',
    type: 'Business Analytics & Data Engineering',
    category: 'data-ml',
    year: '2026',
    metricNote: '100k+ orders · ~20% capital saved',
    metricPills: ['100k+ Orders', '30k+ SKUs', '~20% Capital Saved', '95%+ Service'],
    description:
      'Inventory pipeline and Plotly dashboard built on the Olist e-commerce dataset (100k+ orders across 30k+ SKUs), using ABC-XYZ segmentation and dynamic Reorder Points to reduce dead-stock capital.',
    technologies: ['Python', 'Streamlit', 'Plotly', 'SQLite', 'Pandas', 'NumPy', 'Pytest', 'Docker'],
    features: [
      'SQLite staging pipeline cleaning and joining 100k+ Olist orders across 30k+ SKUs with explicit data-quality checks',
      'Dual-axis ABC-XYZ demand volatility and revenue segmentation to balance stockout risk against holding costs',
      'Regional lead-time calibration adjusting safety stock buffers from 3 days (São Paulo) to 25+ days (remote states)',
      'Purchase Order Workbench that turns order history into daily replenishment recommendations',
      'Docker-ready Streamlit and Plotly dashboard covered by Pytest unit tests'
    ],
    highlights: [
      'Projected ~20% reduction in tied-up dead-stock capital by flagging CZ-segment items for clearance',
      'Maintained 95%+ service levels for high-margin Class A top-revenue SKUs',
      'Calibrated safety stock buffers across regional delivery times from 3 to 25+ days',
      'Verified ETL and segmentation calculations with Pytest and packaged with Docker'
    ],
    codeLink: 'https://github.com/BinkeXu/Supply-Chain-Inventory-Optimization'
  },
  {
    title: 'Job Application Lifecycle Manager (JALM)',
    type: 'Desktop Automation & Analytics · Pure Python',
    category: 'fullstack',
    year: '2026',
    metricNote: '7.4× faster SQLite · 75 FPS · 42 tests',
    metricPills: ['7.4× Faster SQLite', '16.1 ms Queries', '−96% Resize Lag', '42 Pytest Tests'],
    description:
      'Portable pure-Python desktop app and CLI for tracking job applications with no external runtimes. Includes an AI-agent JSON CLI, two-way folder sync, CV template conversion tracking, and a 4-tab analytics view.',
    technologies: ['Python', 'CustomTkinter', 'SQLite (WAL Mode)', 'Headless CLI (AI Agents)', 'OpenXML / zipfile', 'PyInstaller'],
    features: [
      'Pure-Python workflow (no .NET SDK or Ollama required) using zipfile XML {Date} replacement for CV and cover letter templates inside portable workspaces',
      'Headless CLI (cli.py) for AI coding assistants with --json output across add, list, search, get, set-status, set-jd, and stats',
      '4-tab analytics view covering Overview & Funnel, Strategy Matrix (Role, Seniority, Industry, CV Template), Skills & Weaknesses, and Pipeline & Companies',
      'Two-way folder sync (Scan & Reload) that imports manual folders, prunes deleted entries, mirrors job_description.txt and interviews.txt, and exports CSV',
      '75 FPS window resizing using 40 ms debounced canvas updates and frozen geometry propagation (cutting redraw latency from 357.7 ms to 13.3 ms)'
    ],
    highlights: [
      'Pure-Python rewrite shrank the standalone PyInstaller executable by ~35% (71.4 MB → 46.07 MB)',
      'Single-pass SQLite queries run ~7.4× faster (118.7 ms → 16.1 ms), backed by 42 passing Pytest tests',
      'Cut UI resize latency by 96% (357.7 ms → 13.3 ms) for smooth 75 FPS resizing',
      'Supports AI-agent automation via --json CLI and offline prompt/JSON round-trips'
    ],
    codeLink: 'https://github.com/BinkeXu/Job-Application-Lifecycle-Manager'
  },
  {
    title: 'Machine Learning for Tree Image Segmentation',
    type: 'Research Project',
    category: 'research',
    year: '2022 - 2024',
    metricNote: '95% fewer params · 86.13% Dice',
    metricPills: ['−95% Parameters', '86.13% Peak Dice', '+14% Accuracy', '2× IEEE Papers'],
    description:
      'Deep learning and evolutionary optimisation research for tree canopy segmentation in high-resolution aerial imagery, developed with Landcare Research and published at two IEEE conferences.',
    technologies: ['Python', 'PyTorch', 'Genetic Algorithms', 'CNNs', 'U-Net', 'DeepLabV3+', 'LinkNet', 'OpenCV', 'Remote Sensing'],
    features: [
      'GA-U-Net-B: genetic algorithm Neural Architecture Search (NAS) that evolves compact U-Net topologies automatically',
      'Block-based chromosomal encoding tuning network depth, layer layout, filter counts, and pooling strategies',
      'Ensemble segmentation pipeline combining U-Net, LinkNet, and DeepLabV3+ across multiple pre-trained backbones',
      'Evaluated on native New Zealand forest canopy datasets with fine-grained boundary checks',
      'Published in two peer-reviewed IEEE conference proceedings (SSCI 2022 Singapore and MIGARS 2024)'
    ],
    highlights: [
      'GA-U-Net-B cut model parameters by 95% (31M down to 1.5M) while improving accuracy by 14% over baseline U-Net',
      'Ensemble model reached a peak Dice score of 86.13% on remote sensing imagery',
      'Presented at IEEE SSCI 2022 (Singapore) and IEEE MIGARS 2024',
      'Multi-year collaboration with Manaaki Whenua – Landcare Research and Victoria University of Wellington'
    ],
    codeLink: 'https://github.com/BinkeXu'
  },
  {
    title: 'COVID-19 Analytics Dashboard',
    type: 'Academic Project',
    category: 'academic',
    year: '2021',
    description:
      'Interactive web app plotting global COVID-19 trends on a world map with country drill-downs and population-adjusted metrics.',
    technologies: ['React', 'TypeScript', 'react-simple-maps', 'styled-components', 'PapaParse'],
    features: [
      'World choropleth map colour-coded by infection density',
      'Tooltips showing case counts, vaccination progress, and per-capita rates',
      'Client-side CSV parsing with PapaParse and memoised country aggregations'
    ],
    highlights: [
      'Written in TypeScript with modular styled-components',
      'Map pan, zoom, and responsive country detail panels'
    ],
    codeLink: 'https://github.com/BinkeXu/covid-world-map'
  },
  {
    title: 'Home IoT Device Dashboard',
    type: 'Academic Project',
    category: 'academic',
    year: '2020',
    description:
      'Ionic React web app displaying live sensor telemetry streamed from MQTT over WebSockets across simulated household rooms.',
    technologies: ['React', 'Ionic', 'TypeScript', 'MQTT (Paho)', 'Socket.IO', 'Chart.js', 'Node.js'],
    features: [
      'Live sensor telemetry across 5 rooms (living, kitchen, dining, bedroom, bathroom)',
      'Chart.js graphs tracking room activity and device battery levels',
      'Node.js and Socket.IO relay broadcasting updates to connected browsers'
    ],
    highlights: [
      'End-to-end stream from MQTT broker to browser UI',
      'Desktop alerts triggered when room inactivity crosses a threshold'
    ],
    codeLink: 'https://github.com/BinkeXu/IoT-React'
  },
  {
    title: 'Rocket Mission Control System',
    type: 'Academic Project',
    category: 'academic',
    year: '2020',
    description:
      'Centralised web control hub connecting telemetry streams across flight simulation, avionics, and rocket subsystems.',
    technologies: ['Node.js', 'React', 'GitLab CI', 'Flight Simulation', 'Avionics'],
    features: [
      'Telemetry ingestion, parsing, storage, and live charts for flight simulations',
      'Multi-user mission control interface',
      'Team workflow built and tested with GitLab CI/CD'
    ],
    highlights: [
      'Integrated distributed simulation and avionics data streams in real time',
      'Delivered across Agile sprints in a multi-developer team'
    ],
    codeLink: 'https://github.com/BinkeXu'
  },
  {
    title: 'Chatroom App',
    type: 'Academic Project',
    category: 'academic',
    year: '2021',
    description:
      'Android chat application for real-time, multi-user messaging over a local network.',
    technologies: ['React Native', 'Firebase', 'Android', 'Real-Time WebSocket'],
    features: [
      'Real-time multi-user messaging with instant delivery',
      'User authentication and profile customisation',
      'Firebase Firestore backend for message history'
    ],
    highlights: [
      'Built end-to-end in React Native for Android',
      'Real-time state synchronisation with offline handling'
    ],
    codeLink: 'https://github.com/BinkeXu'
  },
  {
    title: 'Personal Portfolio Website',
    type: 'Web Engineering & Design System',
    category: 'fullstack',
    year: '2026',
    metricNote: 'Monograph editorial · Aotearoa light/dark',
    metricPills: ['Monograph Editorial', 'Aotearoa Light/Dark', 'WCAG Focus Trap', 'Zero UI Libs'],
    description:
      'React 19 portfolio built without external UI libraries, using a tokenised light/dark colour system, portal-mounted case-study modals with keyboard focus trapping, and Jest + React Testing Library checks.',
    technologies: ['React 19', 'JavaScript', 'CSS Custom Properties', 'HTML5', 'Jest / RTL', 'GitHub Pages'],
    features: [
      'Semantic CSS custom-property tokens supporting instant light and dark theme switching',
      'Portal-mounted case-study modal with Escape dismissal, Tab focus trapping, and background scroll lock',
      'Hash-based section navigation with a keyboard skip link, ARIA landmarks, and reduced-motion support'
    ],
    highlights: [
      'Zero external UI libraries with WCAG-checked contrast and a ~73 kB gzipped JS bundle',
      'Automated Jest + React Testing Library suite and GitHub Pages deployment'
    ],
    codeLink: 'https://github.com/BinkeXu/binke-xu-portfolio'
  }
];

export const PUBLICATIONS = [
  {
    title: 'Ensemble learning based on neural networks for tree image segmentation',
    authors: 'Binke Xu, Bing Xue, Jan Schindler, and Mengjie Zhang',
    journal: '2024 International Conference on Machine Intelligence for GeoAnalytics and Remote Sensing (MIGARS)',
    year: '2024',
    doi: '10.1109/MIGARS61475.2024.10543666',
    url: 'https://doi.org/10.1109/MIGARS61475.2024.10543666',
    abstract:
      'This paper builds an ensemble semantic segmentation architecture combining U-Net, LinkNet, and DeepLabV3+ with diverse backbones for tree canopy segmentation in high-resolution remote sensing imagery. The ensemble improves boundary accuracy across varied forest canopies.',
    type: 'IEEE Conference Paper',
    marginNote: '86.13% peak Dice\nIEEE MIGARS 2024',
    highlights: [
      'Combined U-Net, LinkNet, and DeepLabV3+ into an ensemble reaching an 86.13% peak Dice score',
      'Improved segmentation accuracy by 0.893% on benchmarks with cleaner canopy boundary extraction',
      'Presented at IEEE MIGARS 2024 in collaboration with remote sensing researchers',
      'Applied to New Zealand forestry canopy monitoring with Manaaki Whenua – Landcare Research'
    ]
  },
  {
    title: 'Automatically designing u-nets using a genetic algorithm for tree image segmentation',
    authors: 'Binke Xu, Ying Bi, Bing Xue, Jan Schindler, Brent Martin, and Mengjie Zhang',
    journal: '2022 IEEE Symposium Series on Computational Intelligence (SSCI)',
    year: '2022',
    doi: '10.1109/SSCI51031.2022.10022204',
    url: 'https://doi.org/10.1109/SSCI51031.2022.10022204',
    abstract:
      'This paper introduces GA-U-Net-B, a genetic algorithm Neural Architecture Search (NAS) method that automatically designs convolutional neural networks for tree segmentation on New Zealand remote sensing data. It cuts network size by 95% while improving segmentation accuracy.',
    type: 'IEEE Conference Paper',
    marginNote: '−95% parameters\n31M → 1.5M · SSCI 2022',
    highlights: [
      'Built GA-U-Net-B, reducing model parameters by 95% (from 31M down to 1.5M)',
      'Improved segmentation accuracy by 14% (Dice score rose from 71.4% to 85.56%) over baseline U-Net',
      'Presented at IEEE SSCI 2022 in Singapore',
      "Presented poster at 'Bridging the gap between remote sensing and tree modelling with data science'",
      'Tested evolutionary architecture search on ecological and forestry monitoring data'
    ]
  }
];

export const RESEARCH_AREAS = [
  'Computer Vision',
  'Semantic Image Segmentation',
  'Neural Architecture Search (NAS)',
  'Genetic Algorithms & Heuristic Search',
  'Deep Learning Ensembles',
  'Remote Sensing & GeoAnalytics',
  'U-Net / DeepLabV3+ / LinkNet',
  'PyTorch & High-Performance Computing'
];

export const SKILL_GROUPS = [
  {
    id: 'data-cloud',
    title: 'Data Engineering & Cloud',
    description: 'Cloud warehouses, SQL transformations, and containerised pipelines',
    items: [
      'Snowflake',
      'Dimensional Modelling',
      'Google BigQuery',
      'dbt (Data Build Tool)',
      'SQL',
      'PostgreSQL',
      'Microsoft Azure',
      'Docker',
      'Kubernetes',
      'CI/CD Pipelines',
      'GitLab CI'
    ]
  },
  {
    id: 'ai-ml',
    title: 'Machine Learning & AI',
    description: 'Deep learning, local RAG pipelines, computer vision, and evolutionary search',
    items: [
      'Python',
      'PyTorch',
      'TensorFlow',
      'OpenCV',
      'Local RAG (Ollama)',
      'ChromaDB (Vectors)',
      'LangChain & RAGAS',
      'Pandas',
      'NumPy',
      'Genetic Algorithms'
    ]
  },
  {
    id: 'software-web',
    title: 'Software Engineering & Web',
    description: 'Full-stack web apps, reactive dashboards, and REST APIs',
    items: [
      'React 19 & Vite',
      'FastAPI (Python)',
      'Node.js & Express',
      'JavaScript / TS',
      'Java',
      'RESTful API Design',
      'Git & GitHub',
      'Agile & Scrum'
    ]
  }
];

export const CERTIFICATIONS = [
  {
    name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    year: '2025',
    description:
      'Covers cloud concepts, Azure architecture, governance, security, and compliance.',
    credentialUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/BinkeXu-1919/E70621C19FE6373D?sharingId=A198A0FD00270AE4'
  },
  {
    name: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
    year: '2025',
    description:
      'Covers machine learning, computer vision, natural language processing, and conversational AI on Azure.',
    credentialUrl:
      'https://learn.microsoft.com/api/credentials/share/en-us/BinkeXu-1919/AE3C2CE8399C566C?sharingId=A198A0FD00270AE4'
  }
];

export const CONTACT_INFO = {
  email: 'Binkexu@gmail.com',
  phoneDisplay: '+64 22 154 6027',
  phoneHref: 'tel:+64221546027',
  location: 'Wellington, New Zealand',
  workRights: 'Permanent Resident Visa (Full NZ Work Rights)',
  linkedin: 'https://www.linkedin.com/in/binke-xu-/',
  github: 'https://github.com/BinkeXu'
};
