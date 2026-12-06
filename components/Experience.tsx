import React from 'react';
import { EXPERIENCES } from '../data/portfolioData';

const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[71px] py-10 md:py-14"
    >
      {/* Section Heading */}
      <div className="flex items-center justify-center pb-8 md:pb-10 text-center">
        <h2 className="text-[34px] sm:text-[44px] md:text-[52px] font-medium leading-none tracking-[-0.9px] text-[#344054]">
          My <span className="text-[#fd853a]">Work Experience</span>
        </h2>
      </div>

      {/* Timeline Grid */}
      <div className="max-w-[1298px] mx-auto relative flex flex-col gap-8 md:gap-10">
        {EXPERIENCES.map((exp, idx) => {
          const isLast = idx === EXPERIENCES.length - 1;
          return (
            <div
              key={`${exp.company}-${idx}`}
              className="grid grid-cols-1 md:grid-cols-[0.85fr_64px_1.35fr] items-start gap-3 md:gap-5"
            >
              {/* Left: Company & Period */}
              <div className="flex flex-col gap-1.5">
                <h3 className="text-[22px] sm:text-[26px] lg:text-[30px] font-semibold leading-tight tracking-[-0.5px] text-[#344054]">
                  {exp.company}
                </h3>
                <p className="text-[16px] md:text-[18px] font-normal tracking-[-0.3px] text-[#98a2b3]">
                  {exp.period}
                </p>
              </div>

              {/* Center: Dashed Line + Dot */}
              <div className="hidden md:flex flex-col items-center relative h-full">
                <img
                  src={
                    exp.dotType === 'orange'
                      ? '/assets/figma/exp-dot-orange.svg'
                      : '/assets/figma/exp-dot-dark.svg'
                  }
                  alt=""
                  className="w-10 h-10 relative z-10 shrink-0"
                />
                {!isLast && (
                  <div className="w-[2px] flex-1 min-h-[140px] border-l-2 border-dashed border-[#1d2939]/40 my-1" />
                )}
              </div>

              {/* Right: Role & All Resume Bullet Points */}
              <div className="flex flex-col gap-2.5">
                <h4 className="text-[22px] sm:text-[26px] lg:text-[30px] font-semibold leading-tight tracking-[-0.5px] text-[#344054]">
                  {exp.role}
                </h4>
                <ul className="flex flex-col gap-2">
                  {exp.points.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="flex items-start gap-2.5 text-[14px] md:text-[15.5px] font-medium leading-[1.45] tracking-[-0.2px] text-[#667085]"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#fd853a] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;
