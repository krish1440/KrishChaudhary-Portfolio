export interface ServiceItem {
  id: string;
  title: string;
  image: string;
  description: string;
  deliverables: string[];
  tech: string[];
  projectIds: string[];
}

export interface ExperienceItem {
  company: string;
  period: string;
  role: string;
  points: string[];
  dotType: 'orange' | 'dark';
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  description: string;
  fullDescription: string;
  quantifiedImpact: string[];
  coreActions: string[];
  tech: string[];
  links: ProjectLink[];
}

export interface CertificationCardItem {
  id: string;
  tag: string;
  issuer: string;
  date: string;
  title: string;
  image: string;
  link: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ml-ai',
    title: 'Machine Learning & AI',
    image: '/assets/services/ml-ai.jpg',
    description:
      'Production ML, NLP, and forecasting models—spanning Freelance Upwork AI/ML builds, Abhay Engineering sales forecasting (+20% revenue), and 2,357+ equity LightGBM systems.',
    deliverables: [
      'Freelance (Upwork): Custom LLM, RAG, NLP, computer vision & deep learning pipelines in PyTorch and LangChain',
      'Abhay Engineering: Linear regression sales forecasting & demand analytics (+20% monthly revenue)',
      'Quant & NLP: Purged walk-forward LightGBM ensembles & FinBERT sentiment engines via FastAPI',
    ],
    tech: ['Python', 'PyTorch', 'LightGBM', 'Scikit-learn', 'FinBERT', 'FastAPI'],
    projectIds: ['marketintel', 'stock-sentiment'],
  },
  {
    id: 'app-dev',
    title: 'Application Development',
    image: '/assets/services/genai-rag.jpg',
    description:
      'End-to-end mobile & web apps—including React Native frontend leadership for Pediatric Therapeutics (5,500+ users), NewsSnap trilingual shorts, and OrderEazy B2B operations.',
    deliverables: [
      'Freelance (Pediatric Therapeutics): Led complete React Native UI & client-side logic for 5,500+ active users',
      'Freelance (NewsSnap): Automated EN/HI/GU news shorts app with Edge-TTS, FFmpeg (~1MB) & 2-stage FCM',
      'Abhay Engineering: Deployed OrderEazy B2B order & delivery tracking platform across daily operations',
    ],
    tech: ['React Native', 'React', 'TypeScript', 'FastAPI', 'LangGraph', 'Gemini'],
    projectIds: ['newssnap', 'ordereazy', 'langgraph-email'],
  },
  {
    id: 'data-bi',
    title: 'Data Analytics & BI',
    image: '/assets/services/data-bi.jpg',
    description:
      'Actionable BI dashboards & operations analytics—cutting manual errors by 90% and lifting retention by 20% at Abhay Engineering, plus sub-30ms DuckDB analytics.',
    deliverables: [
      'Abhay Engineering: OrderEazy BI with RFM segmentation, CLV tracking (+20% retention) & 90% error reduction',
      'Abhay Engineering: Gemini Business Analyst summaries (-70% reporting time) & automated PDF/Excel exports',
      'High-Speed Analytics: Polars, DuckDB & Power BI dashboards across 1.5M+ agricultural & market records',
    ],
    tech: ['Python', 'Pandas', 'DuckDB', 'Polars', 'PostgreSQL', 'Power BI'],
    projectIds: ['ordereazy', 'marketintel'],
  },
  {
    id: 'python-apps',
    title: 'Python & AI Web Apps',
    image: '/assets/services/python-apps.jpg',
    description:
      'Autonomous Python backends & agents—powering Abhay Engineering B2B LangGraph email replies (<15m) & GeM 14,000+ category tender alerts, plus Freelance AI APIs.',
    deliverables: [
      'Abhay Engineering: LangGraph B2B sales email agent (<15 min replies) & GeM 14,000+ category tender tracker',
      'Freelance: Automated 500-story/cycle news ingestion & Dockerized FastAPI services on GitHub Actions',
      'Production APIs: Async FastAPI, JWT/session auth, ReportLab PDFs & zero-downtime cloud deployment',
    ],
    tech: ['Python', 'FastAPI', 'LangGraph', 'Docker', 'PostgreSQL', 'GitHub Actions'],
    projectIds: ['langgraph-email', 'ordereazy', 'tailored-resume'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: 'Freelance | AI/ML Engineer',
    period: 'Apr 2026 - Present',
    role: 'AI/ML Engineer',
    points: [
      'Delivered AI/ML solutions for Upwork clients spanning LLM applications, RAG pipelines, NLP, computer vision, and deep learning using Python, PyTorch, and LangChain.',
      "Automated a client's news production workflow from ingestion through push notification, publishing each story in 3 languages with audio across 18 topics and 35 states.",
      'Led frontend development for Pediatric Therapeutics, a live production app serving 5,500+ active users, building the complete interface and client-side logic in React Native.',
      'Mentored students at the Atal Tinkering Lab, JNV Vadnagar, guiding them through 56 hands-on innovation projects.',
    ],
    dotType: 'orange',
  },
  {
    company: 'Abhay Engineering',
    period: 'Apr 2025 - May 2025',
    role: 'Business Analyst',
    points: [
      'Deployed the OrderEazy order-processing and delivery-tracking system across daily operations, cutting manual billing and operational errors by 90%.',
      'Built a LangGraph email agent that classifies B2B inquiries and sends knowledge-grounded replies, shrinking lead response time from hours to under 15 minutes.',
      'Reverse-engineered GeM portal search endpoints to map codes from 14,000+ procurement categories and email deduplicated daily tender alerts without browser automation.',
      'Forecasted sales with linear regression models and business performance analytics, shaping data-driven strategies that raised monthly revenue by 20%.',
    ],
    dotType: 'dark',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'marketintel',
    title: 'MarketIntel AI',
    subtitle: 'MarketIntel — Institutional AI Quantitative Trading Desk',
    category: 'Quantitative AI',
    image: '/assets/projects/marketintel.jpg',
    description:
      '5-model LightGBM suite across 2,357+ NSE/BSE equities with a 63-day purged embargo and sub-30ms DuckDB Lakehouse.',
    fullDescription:
      'Architected a local-first, institutional-grade quantitative market intelligence and automated paper-trading platform covering 2,357+ NSE/BSE equities. Built a 3-tier Parquet Medallion Lakehouse (Bronze/Silver/Gold) processed via Polars & DuckDB, paired with a 5-model LightGBM suite and an Indian statutory friction & 20% STCG tax simulation engine.',
    quantifiedImpact: [
      'Achieved +22.45% Gross CAGR (+16.81% Net Take-Home CAGR, +49.29% net return, +₹4,92,907 INR profit) across 635 out-of-sample sessions on ₹10,00,000 capital after STT & 20% STCG tax.',
      'Sustained a 1.86 Profit Factor and strictly controlled -9.52% Max Portfolio Drawdown across 359 settled trade legs and 124 distinct equities.',
      'Eliminated lookahead bias using Purged Walk-Forward Time-Series Cross-Validation with an explicit 63-day embargo window.',
      'Delivered sub-30ms hybrid candlestick queries over 92,000+ 1-minute historical bars per asset via DuckDB & Polars, slashing chart latency by 85%.',
    ],
    coreActions: [
      'Formulated a 5-model LightGBM hierarchy (Model 0 LambdaMART Screener, Model 1 Q90 Runner, Model 2 Macro Quality Gate, Model 3 P05–P95 Corridor, Model 4 Platt-Calibrated Classifier).',
      'Integrated Angel One SmartAPI WebSocket V2 with automated TOTP login, in-RAM 1m/5m candle aggregation, and Redis/InMemoryBroker fallback.',
      'Built a React 19 + TypeScript trading terminal with TradingView Lightweight Charts v5, IST localization, and 11-sector heatmap drilldowns.',
    ],
    tech: ['Python', 'LightGBM', 'DuckDB', 'Polars', 'FastAPI', 'React 19', 'TypeScript'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/krish1440/MarketIntel_AI' },
    ],
  },
  {
    id: 'newssnap',
    title: 'NewsSnap AI',
    subtitle: 'AI Multilingual News Shorts Platform',
    category: 'Generative AI & Mobile',
    image: '/assets/projects/newssnap.jpg',
    description:
      'Hands-free trilingual (EN/HI/GU) news pipeline with Gemini digests, Edge-TTS, FFmpeg ~1MB videos, and React Native app.',
    fullDescription:
      'Engineered an end-to-end automated multilingual news production and mobile delivery platform. Hourly GitHub Actions workers authenticate with Prasar Bharati SHABD, generate 40–50 word digests in English, Hindi, and Gujarati via Gemini structured outputs, synthesize neural voiceovers, compress media via FFmpeg, and deliver personalized feeds via FastAPI & React Native (Expo).',
    quantifiedImpact: [
      'Replaced manual editing, translation, and voice recording with a 100% automated trilingual (EN/HI/GU) pipeline with EBU R128 (-16 LUFS) normalized audio.',
      'Compressed full-length broadcast videos to ~1 MB (320p/CRF40/+faststart), WebP thumbnails to 15–25 KB, and 24kbps mono MP3 voiceovers to ~20 KB.',
      'Auto-tagged stories across 18 topics and 35 Indian states/UTs, processing up to 500 stories per cycle with 2-minute paced FCM notifications.',
      'Scaled free-tier CDN capacity via a multi-account Cloudinary round-robin pool (resource_type="raw") and automated 48-hour purge.',
    ],
    coreActions: [
      'Implemented BFS Gemini model/key rotation with Pydantic MultilingualNews schema and two-layer exact + semantic title deduplication.',
      'Built a client-side 2-stage regional & category notification filter (FCM data payloads + Notifee BigPicture) without collecting user PII.',
      'Shipped a React Native (Expo 57) vertical-swipe feed with offline AsyncStorage caching, AdMob interleaving, and Open Graph share links.',
    ],
    tech: ['FastAPI', 'Google Gemini', 'FFmpeg', 'Edge-TTS', 'Cloudinary', 'Supabase', 'React Native'],
    links: [
      { label: 'Live Web & App Portal', url: 'https://authentinews.vercel.app' },
    ],
  },
  {
    id: 'ordereazy',
    title: 'OrderEazy',
    subtitle: 'OrderEazy Analytics — B2B Order & BI Platform',
    category: 'Full-Stack & BI',
    image: '/assets/projects/ordereazy.jpg',
    description:
      'Multi-tenant MSME order operations, GST billing, HuberRegressor forecasting, and Gemini 2.5 Flash AI Business Analyst.',
    fullDescription:
      'Built a multi-tenant B2B order operations, partial delivery tracking, GST accounting, and visual BI platform for MSMEs. Combines a React 19 + TypeScript + Recharts frontend with a FastAPI + Supabase PostgreSQL backend, seasonal harmonic revenue forecasting, RFM/CLV customer intelligence, and automated PDF/Excel reporting.',
    quantifiedImpact: [
      'Cut manual billing errors and credit discrepancies by 90% through automated GST calculations and partial-delivery rollback workflows.',
      'Reduced executive reporting time by 70% using a Gemini 2.5 Flash AI Business Analyst module with 429 exponential backoff.',
      'Lifted customer retention and monthly revenue by 20% via quartile-based RFM segmentation, CLV tracking, and HuberRegressor forecasting.',
      'Accelerated record retrieval by migrating legacy spreadsheets into multi-tenant PostgreSQL with Cloudinary receipt management.',
    ],
    coreActions: [
      'Engineered HuberRegressor log-linear seasonal harmonic forecasting (sin/cos features, exponential decay weights, 80% Student-t CIs).',
      'Built quartile RFM segmentation (VIP, Loyal, Occasional, At-Risk) with tie-breaking rank logic and churn-vs-retention analytics.',
      'Implemented branded ReportLab PDFs, OpenPyXL multi-sheet GST reports, and batched 5-day pending delivery email alerts via Resend.',
    ],
    tech: ['FastAPI', 'React 19', 'TypeScript', 'PostgreSQL', 'Scikit-learn', 'Gemini', 'ReportLab'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/krish1440/OrderEasy' },
      { label: 'Live Application', url: 'https://order-easy-blond.vercel.app' },
    ],
  },
  {
    id: 'langgraph-email',
    title: 'Email Agent',
    subtitle: 'LangGraph Email Automator & AI Sales Agent',
    category: 'Agentic AI',
    image: '/assets/projects/email-agent.jpg',
    description:
      'Autonomous 24/7 LangGraph StateGraph email responder for B2B sales and portfolio inquiries on a 15-min cron.',
    fullDescription:
      'Built a dual-purpose agentic email automation engine powered by LangGraph StateGraph and Google Gemini 2.5 Flash, acting as a 24/7 responder for both a personal AI/ML portfolio and Abhay Engineering B2B sales inquiries via a serverless GitHub Actions pipeline.',
    quantifiedImpact: [
      'Automated end-to-end email triage, intent classification, knowledge-grounded drafting, and dispatch with zero manual intervention.',
      'Sustained 24/7 operation on a 15-minute serverless GitHub Actions cron schedule across two live domains.',
      'Reduced average lead response time from hours to under 15 minutes with contextual B2B sales replies and office CC-routing.',
    ],
    coreActions: [
      'Constructed a modular LangGraph StateGraph with conditional routing separating B2B sales inquiries from portfolio outreach.',
      'Grounded responses across two structured Markdown knowledge bases encoding product specs, pricing policies, and project details.',
      'Integrated Gmail API v1 with OAuth 2.0 for automated inbox monitoring, entity extraction, and reply dispatch.',
    ],
    tech: ['Python', 'LangGraph', 'LangChain', 'Google Gemini', 'Gmail API', 'GitHub Actions'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/krish1440/LangGraph-Email-Automator' },
    ],
  },
  {
    id: 'tailored-resume',
    title: 'TailoredResume',
    subtitle: 'TailoredResume.ai — Agentic ATS Optimizer',
    category: 'Agentic AI',
    image: '/assets/projects/tailored-resume.jpg',
    description:
      'Iterative agentic resume tailoring pipeline with Gemini fallback, NLP verb-diversity scoring, and ReportLab PDF output.',
    fullDescription:
      'Designed an agentic AI resume tailoring platform that automates the generation of ATS-optimized resumes. An iterative refinement loop scores each resume against the target job description and revises it until it clears quality and keyword-density thresholds.',
    quantifiedImpact: [
      'Reached an 85%+ ATS match score for fresher profiles using an iterative agentic refinement loop with Gemini models.',
      'Secured 90% keyword coverage for must-have skills across summary and technical skills sections.',
      'Reduced resume tailoring and formatting time by roughly 90% with automated ReportLab PDF layout orchestration.',
    ],
    coreActions: [
      'Architected an async FastAPI + Google Gemini pipeline with multi-model fallback (Gemini 1.5 Pro and Flash).',
      'Developed a custom NLP scoring engine enforcing zero action-verb repetition and strict ATS formatting constraints.',
      'Built a responsive interface for master profile uploads and real-time tailoring progress.',
    ],
    tech: ['Python 3.12', 'FastAPI', 'Google Gemini', 'ReportLab', 'Pydantic'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/krish1440/TailoredResume.ai' },
    ],
  },
  {
    id: 'stock-sentiment',
    title: 'FinBERT Pulse',
    subtitle: 'AI Stock News Sentiment Analysis (NSE/BSE)',
    category: 'NLP & Finance',
    image: '/assets/projects/finbert-pulse.jpg',
    description:
      'Autonomous Indian stock news sentiment engine using FinBERT, spaCy NER ticker validation, and FastAPI BackgroundTasks.',
    fullDescription:
      'Engineered an autonomous, event-driven sentiment engine for the Indian stock market (NSE/BSE) that monitors live financial news streams, extracts listed company entities with spaCy NER, and scores market sentiment using FinBERT.',
    quantifiedImpact: [
      'Analyzed 1,000+ live financial headlines daily from MoneyControl and Economic Times with near-real-time feedback.',
      'Reduced application latency by 80% by decoupling heavy FinBERT NLP and scraping workloads via FastAPI BackgroundTasks.',
      'Filtered raw news strictly against valid .NS and .BO symbols to eliminate unlisted noise.',
    ],
    coreActions: [
      'Architected an autonomous RSS discovery engine normalizing live Indian financial news feeds.',
      'Built a spaCy NER + FinBERT transformer pipeline backed by SQLAlchemy and yfinance market data.',
      'Created an interactive Streamlit + Plotly analytics dashboard for ticker-level sentiment trends.',
    ],
    tech: ['Python', 'FastAPI', 'FinBERT', 'spaCy', 'Streamlit', 'SQLAlchemy', 'Plotly'],
    links: [
      { label: 'GitHub Repository', url: 'https://github.com/krish1440/AI-Stock-News-Sentiment' },
    ],
  },
];

export const MARQUEE_ITEMS = [
  'Python',
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'RAG Pipelines',
  'Agentic AI',
  'LangGraph',
  'PyTorch',
  'LightGBM',
  'FastAPI',
  'Docker',
  'SQL',
  'React Native',
  'DuckDB',
  'CI/CD',
  'Power BI',
];

export const CERTIFICATIONS_CARDS: CertificationCardItem[] = [
  {
    id: 'cert-iim',
    tag: 'Generative AI',
    issuer: 'IIM Mumbai',
    date: 'Certified',
    title: 'Generative AI for Data-Driven Business Decision-Making',
    image: '/assets/certs/cert-iim.jpg',
    link: 'https://drive.google.com/file/d/1sxLgbIRdQnN7dG6hCmLaJ9fhf-ndBuqG/view?usp=sharing',
  },
  {
    id: 'cert-ibm',
    tag: 'Data Analytics',
    issuer: 'Coursera - IBM',
    date: 'Professional',
    title: 'IBM Data Analyst Professional Certificate',
    image: '/assets/certs/cert-ibm.jpg',
    link: 'https://drive.google.com/file/d/1wJ4Rf5yHb5AeXt9FL5IewOChmq-0qRYl/view?usp=sharing',
  },
  {
    id: 'cert-accenture',
    tag: 'Visualization',
    issuer: 'Forage - Accenture',
    date: 'Simulation',
    title: 'Data Analytics and Visualization Job Simulation',
    image: '/assets/certs/cert-accenture.jpg',
    link: 'https://drive.google.com/file/d/1qRq0LyK3oHt8aJrFvFphpJFPJvE-kULf/view',
  },
];
