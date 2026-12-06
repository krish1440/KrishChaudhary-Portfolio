import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { User, Briefcase, FolderGit2, ArrowUpRight } from 'lucide-react';

interface AboutTab {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  headline: string;
  bio: string;
  cards: { title: string; tag: string; detail: string }[];
  footerNote: string;
}

const ABOUT_TABS: AboutTab[] = [
  {
    id: 'who-i-am',
    label: 'Who I Am',
    icon: User,
    headline: 'AI/ML Engineer & Python Developer building end-to-end systems.',
    bio: 'I specialize in taking machine learning, generative AI, and data systems from raw idea to live production. Across freelance client builds, industry work at Abhay Engineering, and independent quantitative research, I focus on measurable business outcomes—whether that means cutting operational errors by 90%, scaling apps to 5,500+ active users, or engineering leak-free trading models.',
    cards: [
      {
        title: '20+ AI & Data Systems',
        tag: 'Breadth',
        detail:
          'Production apps spanning Agentic AI, RAG, NLP, Computer Vision, Quant ML, and BI dashboards.',
      },
      {
        title: 'Freelance & Industry',
        tag: 'Execution',
        detail:
          'Delivered live systems for Upwork clients, Abhay Engineering, Pediatric Therapeutics, and JNV Vadnagar ATL.',
      },
      {
        title: 'Kaggle Bronze Medalist',
        tag: 'ML Craft',
        detail:
          'Strong grounding in feature engineering, purged validation, and deploying fast FastAPI + React products.',
      },
    ],
    footerNote: 'Core Strengths: Agentic Workflows • Data Pipelines • Full-Stack AI • Business Intelligence',
  },
  {
    id: 'work-experience',
    label: 'Work & Experience',
    icon: Briefcase,
    headline: 'Hands-on delivery across Freelance AI/ML and Abhay Engineering.',
    bio: 'My experience spans both fast-paced freelance engineering and B2B operations automation—combining backend AI pipelines, mobile/web frontends, and revenue-driving analytics.',
    cards: [
      {
        title: 'Freelance AI/ML Engineer',
        tag: 'Apr 2026 – Present',
        detail:
          'Built Upwork LLM, RAG, NLP & CV solutions; automated a trilingual (EN/HI/GU) news pipeline across 18 topics & 35 states; led React Native UI for Pediatric Therapeutics (5,500+ users).',
      },
      {
        title: 'Abhay Engineering',
        tag: 'Apr 2025 – May 2025',
        detail:
          'Deployed OrderEazy cutting manual errors by 90%, built a LangGraph B2B sales email agent (<15m replies), automated GeM tender alerts (14,000+ categories), and lifted revenue by 20%.',
      },
      {
        title: 'Atal Tinkering Lab Mentor',
        tag: 'JNV Vadnagar',
        detail:
          'Mentored school innovators through 56 hands-on technology and engineering projects from concept to working prototype.',
      },
    ],
    footerNote: 'Track Record: 90% Error Reduction • +20% Monthly Revenue • 5,500+ Active App Users • 56 Mentored Projects',
  },
  {
    id: 'all-work',
    label: 'Projects & Domains',
    icon: FolderGit2,
    headline: '10+ real-world systems across 4 specialized engineering domains.',
    bio: 'Beyond client and company engagements, I have built a full portfolio of specialized AI, quantitative finance, automation, and analytics products.',
    cards: [
      {
        title: 'Quant & Financial AI',
        tag: 'MarketIntel • FinBERT',
        detail:
          'MarketIntel AI (2,357+ NSE/BSE equities, 5-model LightGBM, DuckDB Lakehouse) and AI Stock News Sentiment (FinBERT + spaCy NER).',
      },
      {
        title: 'Generative AI & Agents',
        tag: 'Agents • RAG • Multimodal',
        detail:
          'LangGraph Email Automator, TailoredResume.ai (85%+ ATS match), EasyInterview (<500ms WebRTC + Gemini), and Smart Notes RAG PDF Tutor.',
      },
      {
        title: 'Full-Stack, Mobile & BI',
        tag: 'Apps • Data • Automation',
        detail:
          'NewsSnap Trilingual Shorts, OrderEazy BI, GeM Tender Tracker, FaceGeo Biometric Attendance, and 1.5M+ row Crop Production Analysis.',
      },
    ],
    footerNote: 'Stack: Python • PyTorch • LightGBM • LangGraph • FastAPI • DuckDB • React / React Native • Docker',
  },
];

const About: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(ABOUT_TABS[0].id);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveTabId((prev) => {
        const idx = ABOUT_TABS.findIndex((t) => t.id === prev);
        return ABOUT_TABS[(idx + 1) % ABOUT_TABS.length].id;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [isHovered]);

  const activeTab =
    ABOUT_TABS.find((item) => item.id === activeTabId) || ABOUT_TABS[0];

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[71px] py-10 md:py-12"
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="max-w-[1298px] mx-auto rounded-[32px] border border-[#e4e7ec] bg-[#f9fafb] p-6 sm:p-8 lg:p-10 shadow-sm overflow-hidden"
      >
        {/* Header + Interactive Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#e4e7ec]">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#fd853a]">
              About Me
            </span>
            <h2 className="text-[30px] sm:text-[38px] md:text-[44px] font-semibold leading-none tracking-[-0.8px] text-[#344054]">
              My Work &amp; <span className="text-[#fd853a]">Journey</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-[28px] border border-[#e4e7ec]">
            {ABOUT_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-[24px] text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#171717] text-white shadow-sm'
                      : 'text-[#667085] hover:text-[#171717] hover:bg-[#f2f4f7]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isSelected ? 'text-[#fd853a]' : 'text-current'
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Sliding About Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -48 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="pt-6 flex flex-col gap-6"
          >
            {/* Narrative */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="flex flex-col gap-2 max-w-[820px]">
                <h3 className="text-[22px] sm:text-[26px] font-bold leading-snug text-[#171717]">
                  {activeTab.headline}
                </h3>
                <p className="text-[15px] md:text-[16px] leading-[1.6] text-[#667085]">
                  {activeTab.bio}
                </p>
              </div>

              <button
                type="button"
                onClick={() => scrollTo('#portfolio')}
                className="self-start lg:self-end inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#fd853a] hover:bg-[#fb6514] text-white text-xs sm:text-sm font-semibold transition-colors shrink-0 cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* 3 Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeTab.cards.map((card) => (
                <div
                  key={card.title}
                  className="group rounded-[22px] bg-white border border-[#e4e7ec] hover:border-[#fd853a] p-5 flex flex-col gap-2.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[17px] font-bold text-[#171717] group-hover:text-[#fd853a] transition-colors">
                      {card.title}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ffead5] text-[#fb6514] text-[11px] font-semibold shrink-0">
                      {card.tag}
                    </span>
                  </div>
                  <p className="text-[13.5px] md:text-[14px] leading-[1.55] text-[#667085]">
                    {card.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Subtle Footer Strip */}
            <p className="text-xs sm:text-sm font-medium text-[#344054] pt-1">
              {activeTab.footerNote}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default About;
