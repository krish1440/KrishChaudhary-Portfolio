import React from 'react';
import { CERTIFICATIONS_CARDS } from '../data/portfolioData';

const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[71px] py-10 md:py-14"
    >
      <div className="max-w-[1299px] mx-auto flex flex-col gap-8 md:gap-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-[32px] sm:text-[38px] md:text-[42px] font-bold leading-[1.15] tracking-[-0.72px] text-[#344054]">
            From my
            <br />
            certifications
          </h2>
          <a
            href="#portfolio"
            className="self-start sm:self-center bg-[#fd853a] hover:bg-[#fb6514] transition-colors text-white font-bold text-[16px] md:text-[18px] tracking-[-0.25px] px-7 md:px-9 py-3.5 md:py-4 rounded-[60px] shrink-0"
          >
            See All
          </a>
        </div>

        {/* 3-Column Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-start gap-4 md:gap-5"
            >
              {/* Certificate Preview with Notched Bottom-Right Action */}
              <div className="relative w-full aspect-[4/3] rounded-[22px] overflow-hidden bg-[#f2f4f7] border border-[#e4e7ec] drop-shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-contain bg-white p-2.5 group-hover:scale-[1.03] transition-transform duration-500"
                />

                <div className="absolute right-0 bottom-0 p-1.5 bg-white rounded-tl-[38px] z-10">
                  <div className="w-[62px] h-[62px] sm:w-[72px] sm:h-[72px] rounded-full bg-[#1d2939] group-hover:bg-[#fd853a] transition-colors flex items-center justify-center">
                    <img
                      src="/assets/figma/arrow-up-right-lg.svg"
                      alt="Open Certificate"
                      className="w-7 h-7 -rotate-90"
                    />
                  </div>
                </div>
              </div>

              {/* Category Pill */}
              <span className="bg-[#f2f4f7] px-5 py-2 rounded-[20px] font-inter text-[15px] md:text-[16px] text-black">
                {card.tag}
              </span>

              {/* Issuer & Date */}
              <div className="flex items-center gap-5 font-inter text-[15px] md:text-[17px] text-[#344054]">
                <span className="flex items-center gap-2">
                  <img
                    src="/assets/figma/blog-dot.svg"
                    alt=""
                    className="w-[8px] h-[8px]"
                  />
                  {card.issuer}
                </span>
                <span className="flex items-center gap-2">
                  <img
                    src="/assets/figma/blog-dot.svg"
                    alt=""
                    className="w-[8px] h-[8px]"
                  />
                  {card.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-[20px] md:text-[24px] leading-[1.3] font-normal text-[#344054] group-hover:text-[#fd853a] transition-colors">
                {card.title}
              </h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
