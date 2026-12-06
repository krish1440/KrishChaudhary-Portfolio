import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const ABOUT_PILLARS = [
  {
    metric: '20+',
    title: 'AI & Data Systems',
    detail:
      'Production apps spanning Agentic AI, RAG, NLP, Computer Vision, Quant ML, and BI dashboards.',
  },
  {
    metric: '5,500+',
    title: 'Active App Users',
    detail:
      'Led React Native frontend for Pediatric Therapeutics alongside Upwork LLM & automated news builds.',
  },
  {
    metric: '90%',
    title: 'Error Reduction',
    detail:
      'Delivered OrderEazy BI, LangGraph sales automation, and GeM tender alerts at Abhay Engineering.',
  },
];

const About: React.FC = () => {
  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[71px] py-10 md:py-12"
    >
      <div className="max-w-[1298px] mx-auto rounded-[32px] border border-[#e4e7ec] bg-[#f9fafb] p-6 sm:p-8 lg:p-10 shadow-sm">
        {/* Single Cohesive About Card */}
        <div className="flex flex-col gap-7">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-6 border-b border-[#e4e7ec]">
            <div className="flex flex-col gap-2 max-w-[820px]">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#fd853a]">
                About Me
              </span>
              <h2 className="text-[28px] sm:text-[36px] md:text-[42px] font-semibold leading-tight tracking-[-0.7px] text-[#344054]">
                AI/ML Engineer &amp;{' '}
                <span className="text-[#fd853a]">Python Developer</span>
              </h2>
              <p className="text-[15px] md:text-[16.5px] leading-[1.6] text-[#667085] pt-1">
                I build production-ready machine learning, generative AI, and
                full-stack data systems that solve real business problems. Across
                freelance engineering on Upwork, B2B automation at Abhay
                Engineering, mentoring 56 projects at JNV Vadnagar ATL, and
                independent quantitative research (Kaggle Bronze Medalist), I
                own the full path from raw data to deployed products.
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollTo('#portfolio')}
              className="self-start lg:self-end inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#fd853a] hover:bg-[#fb6514] text-white text-sm font-semibold transition-colors shrink-0 cursor-pointer"
            >
              <span>Explore Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3 Cleanly Aligned Impact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="group rounded-[22px] bg-white border border-[#e4e7ec] hover:border-[#fd853a] p-5 flex flex-col gap-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-[28px] sm:text-[32px] font-bold tracking-tight text-[#fd853a]">
                  {pillar.metric}
                </span>
                <h3 className="text-[17px] font-bold text-[#171717]">
                  {pillar.title}
                </h3>
                <p className="text-[13.5px] md:text-[14px] leading-[1.55] text-[#667085]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm font-medium text-[#344054]">
            Core Focus: Agentic AI &amp; RAG • Quantitative &amp; Predictive ML •
            FastAPI &amp; React / React Native • Business Intelligence
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
