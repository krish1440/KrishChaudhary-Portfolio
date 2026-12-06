import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_ITEMS,
  PortfolioItem,
  SERVICES,
  ServiceItem,
} from '../data/portfolioData';

interface ServicesProps {
  onSelectProject: (project: PortfolioItem) => void;
  onRequestService: (serviceTitle: string) => void;
}

const Services: React.FC<ServicesProps> = ({
  onSelectProject,
  onRequestService,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    if (hoveredIdx !== null || selectedService !== null) return;
    // Keep stacked mobile service cards stationary; auto-slide on tablet/desktop
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SERVICES.length);
    }, 1500);
    return () => clearInterval(timer);
  }, [hoveredIdx, selectedService]);

  const visibleServices = [0, 1, 2].map(
    (offset) => SERVICES[(activeSlide + offset) % SERVICES.length]
  );

  const relatedProjects = selectedService
    ? PORTFOLIO_ITEMS.filter((p) =>
        selectedService.projectIds.includes(p.id)
      )
    : [];

  return (
    <section
      id="services"
      className="relative w-full max-w-[1440px] mx-auto rounded-[32px] md:rounded-[44px] overflow-hidden bg-[#171717] px-5 sm:px-10 lg:px-[71px] py-10 md:py-14"
    >
      {/* Background Texture */}
      <img
        src="/assets/figma/dark-bg-texture.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none select-none"
      />

      {/* 3D Floating Orange Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
        <img
          src="/assets/figma/service-3d-blob.png"
          alt=""
          className="absolute -left-24 top-0 w-[280px] md:w-[360px] opacity-80 rotate-[151deg] blur-[1.5px]"
        />
        <img
          src="/assets/figma/service-3d-blob.png"
          alt=""
          className="hidden md:block absolute left-[42%] top-2 w-[140px] opacity-80 -rotate-[146deg] blur-[2.5px]"
        />
        <img
          src="/assets/figma/service-3d-blob.png"
          alt=""
          className="absolute -right-24 -bottom-24 w-[360px] md:w-[540px] opacity-85"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-8 md:gap-10 max-w-[1299px] mx-auto">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <h2 className="text-[32px] md:text-[42px] font-medium leading-none tracking-[-0.72px] text-[#fcfcfd]">
            My <span className="text-[#fd853a]">Services</span>
          </h2>
          <p className="text-[15px] md:text-[18px] font-medium leading-[1.45] tracking-[-0.25px] text-white/90 max-w-[560px]">
            Transforming complex data and AI models into scalable,
            production-ready software and intuitive analytics.
          </p>
        </div>

        {/* Service Cards Grid with Smooth Horizontal Slide */}
        <div className="overflow-hidden py-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, x: 56 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -56 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-[24px]"
            >
              {visibleServices.map((service, index) => {
                const isHighlighted =
                  hoveredIdx !== null ? hoveredIdx === index : index === 0;

                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => setHoveredIdx(index)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onClick={() => setSelectedService(service)}
                    className={`group relative rounded-[28px] overflow-hidden border transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[340px] md:min-h-[365px] backdrop-blur-md md:last:col-span-2 lg:last:col-span-1 ${
                      isHighlighted
                        ? 'bg-[#fd853a] border-[#fd853a] -translate-y-1 shadow-2xl'
                        : 'bg-white/10 border-white/15 hover:border-white/35'
                    }`}
                  >
                    {/* Card Title + Divider */}
                    <div className="pt-6 md:pt-7 flex flex-col gap-3.5">
                      <h3 className="px-6 md:px-7 text-[22px] md:text-[26px] font-medium text-white tracking-[-0.4px]">
                        {service.title}
                      </h3>
                      <div
                        className={`w-full h-[1px] transition-colors ${
                          isHighlighted ? 'bg-white/35' : 'bg-white/25'
                        }`}
                      />
                      <p className="px-6 md:px-7 text-[14px] md:text-[15px] text-white/85 leading-snug line-clamp-2">
                        {service.description}
                      </p>
                    </div>

                    {/* Stacked Preview Image */}
                    <div className="relative mt-4 flex flex-col items-center px-3.5">
                      <div className="w-[78%] h-3.5 bg-[#757575]/50 rounded-t-[22px] -mb-2" />
                      <div className="w-[88%] h-4 bg-[#9e9d9d]/80 rounded-t-[22px] -mb-2.5" />
                      <div className="relative w-full h-[175px] md:h-[195px] rounded-t-[26px] overflow-hidden shadow-xl">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Bottom-Right Circular Arrow Button */}
                    <div className="absolute right-0 bottom-0 p-1.5 bg-[#171717] rounded-tl-[38px]">
                      <div
                        className={`w-[66px] h-[66px] md:w-[74px] md:h-[74px] rounded-full flex items-center justify-center transition-colors duration-300 ${
                          isHighlighted
                            ? 'bg-[#fd853a]'
                            : 'bg-[#1d2939] group-hover:bg-[#fd853a]'
                        }`}
                      >
                        <img
                          src="/assets/figma/arrow-up-right-lg.svg"
                          alt="View Service Details"
                          className="w-8 h-8 -rotate-90"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center justify-center gap-[10px]">
          {SERVICES.map((service, dot) => (
            <button
              key={service.id}
              type="button"
              aria-label={`Show ${service.title}`}
              onClick={() => setActiveSlide(dot)}
              className={`h-[12px] rounded-full transition-all duration-300 cursor-pointer ${
                activeSlide === dot
                  ? 'w-[48px] bg-[#fd853a]'
                  : 'w-[12px] bg-[#e4e7ec] hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[680px] rounded-[28px] bg-white text-[#171717] p-6 sm:p-8 shadow-2xl flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#fd853a]">
                    Service Details
                  </span>
                  <h3 className="text-[26px] sm:text-[32px] font-bold leading-tight text-[#171717]">
                    {selectedService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close"
                  className="p-2 rounded-full bg-[#f2f4f7] hover:bg-[#171717] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-[15px] sm:text-[16px] text-[#667085] leading-relaxed">
                {selectedService.description}
              </p>

              {/* Deliverables */}
              <div className="flex flex-col gap-3 rounded-[20px] bg-[#f9fafb] border border-[#e4e7ec] p-5">
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#344054]">
                  What I Deliver
                </h4>
                <ul className="flex flex-col gap-2.5">
                  {selectedService.deliverables.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-[14.5px] text-[#344054]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#fd853a] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {selectedService.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3.5 py-1 rounded-full bg-[#ffead5] text-[#fb6514] text-xs font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Matching Projects */}
              {relatedProjects.length > 0 && (
                <div className="flex flex-col gap-2.5">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-[#344054]">
                    Related Projects
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {relatedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => {
                          setSelectedService(null);
                          onSelectProject(proj);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f2f4f7] hover:bg-[#171717] text-[#171717] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <span>{proj.title}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA */}
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onRequestService(title);
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#fd853a] hover:bg-[#fb6514] text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer"
                >
                  <span>Request This Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Services;
