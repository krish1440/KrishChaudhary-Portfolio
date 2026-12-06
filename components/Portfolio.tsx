import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_ITEMS, PortfolioItem } from '../data/portfolioData';

interface PortfolioProps {
  onSelectProject: (project: PortfolioItem) => void;
}

const Portfolio: React.FC<PortfolioProps> = ({ onSelectProject }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const totalSlides = Math.max(1, Math.ceil(PORTFOLIO_ITEMS.length / 2));

  useEffect(() => {
    if (showAll || isHovered || totalSlides <= 1) return;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const intervalMs = isMobile ? 2000 : 1500;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % totalSlides);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [showAll, isHovered, totalSlides]);
  const visibleProjects = showAll
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.slice(activeSlide * 2, activeSlide * 2 + 2);

  return (
    <section
      id="portfolio"
      className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[71px] py-10 md:py-14"
    >
      <div className="max-w-[1298px] mx-auto flex flex-col gap-7 md:gap-8">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-[34px] sm:text-[42px] md:text-[52px] font-semibold leading-[1.1] tracking-[-0.9px] text-[#344054] max-w-[560px]">
            Lets have a look at my{' '}
            <span className="text-[#fd853a]">Portfolio</span>
          </h2>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="self-start sm:self-center bg-[#fd853a] hover:bg-[#fb6514] transition-colors text-white font-bold text-[16px] md:text-[18px] tracking-[-0.25px] px-7 md:px-9 py-3.5 md:py-4 rounded-[60px] cursor-pointer shrink-0"
          >
            {showAll ? 'Show Less' : 'See All'}
          </button>
        </div>

        {/* 2-Column Project Cards with Smooth Horizontal Slide */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="overflow-hidden py-1"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={showAll ? 'all' : activeSlide}
              initial={{ opacity: 0, x: 56 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -56 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {visibleProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group relative h-[250px] sm:h-[290px] rounded-[20px] overflow-hidden bg-[#171717] p-5 flex flex-col justify-between text-left shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[20px]"
                    style={{
                      backgroundImage:
                        'linear-gradient(195deg, rgba(0, 0, 0, 0.12) 25%, rgba(0, 0, 0, 0.65) 68%, rgba(0, 0, 0, 0.90) 100%)',
                    }}
                  />

                  {/* Top-Right Arrow */}
                  <div className="relative z-10 flex justify-end w-full">
                    <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#fd853a] bg-white/85 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#fd853a] transition-colors">
                      <img
                        src="/assets/figma/arrow-orange-outline.svg"
                        alt="View Project Details"
                        className="w-5 h-5 -rotate-90 group-hover:brightness-0 group-hover:invert transition-all"
                      />
                    </span>
                  </div>

                  {/* Bottom Title + Small Description */}
                  <div className="relative z-10 flex flex-col gap-1.5">
                    <h3 className="text-[28px] sm:text-[36px] font-bold leading-tight tracking-[-0.7px] text-[#fffaf5]">
                      {project.title}
                    </h3>
                    <p className="text-[14px] sm:text-[15px] text-white/85 leading-snug line-clamp-2 max-w-[520px]">
                      {project.description}
                    </p>
                  </div>
                </button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        {!showAll && totalSlides > 1 && (
          <div className="flex items-center justify-center gap-[10px]">
            {Array.from({ length: totalSlides }).map((_, dot) => (
              <button
                key={dot}
                type="button"
                aria-label={`Portfolio slide ${dot + 1}`}
                onClick={() => setActiveSlide(dot)}
                className={`h-[12px] rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === dot
                    ? 'w-[48px] bg-[#fd853a]'
                    : 'w-[12px] bg-[#e4e7ec] hover:bg-[#d0d5dd]'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
