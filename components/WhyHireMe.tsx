import React from 'react';
import { Download } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

interface WhyHireMeProps {
  onOpenResume: () => void;
}

const BADGE_POSITIONS = [
  { pos: 'top-6 left-2 sm:left-4', delay: 'delay-75' },
  { pos: 'top-12 right-0 sm:right-2', delay: 'delay-100' },
  { pos: 'bottom-20 -left-2 sm:left-0', delay: 'delay-150' },
  { pos: 'bottom-16 right-0 sm:right-2', delay: 'delay-200' },
];

const ORBIT_BADGES = SERVICES.slice(0, 4).map((service, idx) => ({
  label: service.title,
  ...BADGE_POSITIONS[idx],
}));

const WhyHireMe: React.FC<WhyHireMeProps> = ({ onOpenResume }) => {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="why-hire-me"
      className="w-full max-w-[1440px] mx-auto bg-[#f2f4f7] rounded-[32px] md:rounded-[44px] px-5 sm:px-10 lg:px-[71px] py-10 md:py-14 overflow-hidden"
    >
      <div className="max-w-[1299px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-8">
        {/* Left: Portrait with Interactive Radial Glow, Rotating Rings & Floating Tech Badges */}
        <div className="group relative flex items-center justify-center w-full max-w-[480px] h-[310px] sm:h-[400px] lg:h-[430px] mx-auto cursor-pointer scale-90 sm:scale-100">
          {/* Warm Orange Glow Aura on Hover */}
          <div
            aria-hidden="true"
            className="absolute w-[310px] h-[310px] rounded-full bg-gradient-to-tr from-[#fd853a]/40 via-[#fb6514]/20 to-amber-300/30 blur-2xl opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-115 transition-all duration-700 pointer-events-none"
          />

          {/* Rounded Orange Backdrop Card that morphs into a vibrant circle on hover */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 w-[260px] sm:w-[300px] h-[260px] sm:h-[300px] rounded-[48px] bg-[#fd853a]/25 group-hover:bg-[#fd853a]/85 group-hover:rounded-full group-hover:rotate-12 group-hover:scale-105 transition-all duration-500 ease-out pointer-events-none"
          />

          {/* Concentric Rings with Alternating Rotation & Expansion */}
          <img
            src="/assets/figma/why-ring-1.svg"
            alt=""
            className="absolute w-[260px] h-[260px] pointer-events-none select-none transition-all duration-700 group-hover:scale-125 group-hover:rotate-45"
          />
          <img
            src="/assets/figma/why-ring-2.svg"
            alt=""
            className="absolute w-[240px] h-[240px] pointer-events-none select-none transition-all duration-700 group-hover:scale-120 group-hover:-rotate-45"
          />
          <img
            src="/assets/figma/why-ring-3.svg"
            alt=""
            className="absolute w-[220px] h-[220px] pointer-events-none select-none transition-all duration-500 group-hover:scale-115 group-hover:rotate-12"
          />
          <img
            src="/assets/figma/why-ring-4.svg"
            alt=""
            className="absolute w-[198px] h-[198px] pointer-events-none select-none transition-all duration-500 group-hover:scale-110"
          />
          <img
            src="/assets/figma/why-ring-5.svg"
            alt=""
            className="absolute w-[176px] h-[176px] pointer-events-none select-none transition-all duration-500 group-hover:scale-105"
          />
          <img
            src="/assets/figma/why-ring-6.svg"
            alt=""
            className="absolute w-[154px] h-[154px] pointer-events-none select-none transition-all duration-500 group-hover:scale-105"
          />

          {/* Floating AI/Tech Orbit Badges on Hover */}
          {ORBIT_BADGES.map((badge) => (
            <span
              key={badge.label}
              className={`hidden sm:inline-flex items-center gap-1.5 absolute ${badge.pos} ${badge.delay} z-20 px-3.5 py-1.5 rounded-full bg-[#171717] text-white text-xs font-semibold shadow-lg border border-white/15 opacity-0 scale-75 translate-y-2 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0 transition-all duration-500 pointer-events-none`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#fd853a]" />
              {badge.label}
            </span>
          ))}

          {/* Portrait */}
          <img
            src="/assets/krish-portrait.png"
            alt="Krish Chaudhary — Why Hire Me"
            className="relative z-10 w-full h-full object-contain object-bottom select-none transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>

        {/* Right: Heading, Copy, Stats, Button */}
        <div className="flex flex-col items-start gap-5 md:gap-7">
          <h2 className="text-[36px] sm:text-[44px] md:text-[52px] font-semibold leading-none tracking-[-0.9px] text-[#344054]">
            Why <span className="text-[#fd853a]">Hire me</span>?
          </h2>

          <p className="text-[16px] md:text-[18px] leading-[1.5] tracking-[-0.25px] text-[#667085] max-w-[460px]">
            I combine strong Python engineering with practical Machine Learning
            and Data Analytics—delivering clean, scalable, and measurable AI
            solutions from prototype to production.
          </p>

          <div className="grid grid-cols-2 gap-6 w-full max-w-[480px]">
            <div className="flex flex-col gap-1">
              <span className="text-[28px] md:text-[32px] font-medium tracking-[-0.5px] text-[#1d2939]">
                20+
              </span>
              <span className="text-[15px] md:text-[17px] tracking-[-0.25px] text-[#667085]">
                AI &amp; Data Projects
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[28px] md:text-[32px] font-medium tracking-[-0.5px] text-[#1d2939]">
                1 Year
              </span>
              <span className="text-[15px] md:text-[17px] tracking-[-0.25px] text-[#667085]">
                Industry Experience
              </span>
            </div>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={scrollToContact}
              className="px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 rounded-[28px] border border-[#151515] text-[#151515] hover:bg-[#151515] hover:text-white transition-colors text-[16px] sm:text-[18px] md:text-[22px] font-semibold tracking-[-0.4px] whitespace-nowrap cursor-pointer"
            >
              Hire me
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 sm:px-7 md:px-8 py-3.5 sm:py-4 md:py-5 rounded-[28px] bg-[#fd853a] hover:bg-[#fb6514] text-white transition-colors text-[16px] sm:text-[18px] md:text-[22px] font-semibold tracking-[-0.4px] whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyHireMe;
