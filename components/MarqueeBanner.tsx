import React from 'react';
import { MARQUEE_ITEMS } from '../data/portfolioData';

const MarqueeBanner: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="w-full max-w-[1440px] mx-auto bg-[#fb6514] h-[84px] md:h-[104px] rounded-tl-[24px] rounded-br-[24px] overflow-hidden relative flex items-center">
      <div className="w-[110%] -ml-[5%] -rotate-[2.5deg] bg-white py-2.5 md:py-3 shadow-sm">
        <div className="animate-marquee flex items-center gap-6 md:gap-8">
          {repeated.map((label, index) => (
            <React.Fragment key={`${label}-${index}`}>
              <span className="text-[24px] sm:text-[30px] md:text-[36px] font-normal tracking-[-0.5px] text-black whitespace-nowrap">
                {label}
              </span>
              <img
                src="/assets/figma/marquee-star.svg"
                alt=""
                className="w-5 h-5 md:w-7 md:h-7 shrink-0"
              />
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarqueeBanner;
