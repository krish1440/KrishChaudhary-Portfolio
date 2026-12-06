import React, { useEffect } from 'react';
import { ArrowLeft, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { PortfolioItem } from '../data/portfolioData';

interface ProjectDetailPageProps {
  project: PortfolioItem;
  onBack: () => void;
}

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onBack,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [project.id]);

  return (
    <div className="min-h-screen w-full bg-white text-[#171717] pt-8 md:pt-12 pb-16 px-4 sm:px-8 lg:px-[71px]">
      <div className="max-w-[1100px] mx-auto flex flex-col gap-8 md:gap-10">
        {/* Back Button */}
        <div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#f2f4f7] hover:bg-[#171717] text-[#171717] hover:text-white font-medium text-sm transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>
        </div>

        {/* Hero Banner Card */}
        <div className="relative rounded-[32px] overflow-hidden bg-[#171717] text-white p-6 sm:p-10 md:p-12 shadow-xl">
          <img
            src={project.image}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
          />
          <div className="relative z-10 flex flex-col gap-5">
            <span className="self-start px-4 py-1.5 rounded-full bg-[#fd853a] text-white text-xs sm:text-sm font-semibold tracking-wide">
              {project.category}
            </span>

            <h1 className="text-[30px] sm:text-[42px] md:text-[52px] font-bold leading-[1.12] tracking-[-0.8px]">
              {project.subtitle}
            </h1>

            <p className="text-[16px] md:text-[18px] text-white/85 leading-[1.6] max-w-[860px]">
              {project.fullDescription}
            </p>

            {/* All Available Links */}
            {project.links.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#fd853a] hover:bg-[#fb6514] text-white font-semibold text-sm sm:text-base transition-colors"
                  >
                    <span>{link.label}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quantified Impact & Key Engineering Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quantified Impact */}
          <div className="rounded-[28px] bg-[#f2f4f7] p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#fd853a]/15 text-[#fb6514] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </span>
              <h2 className="text-[22px] sm:text-[26px] font-bold text-[#344054]">
                Quantified Impact
              </h2>
            </div>

            <ul className="flex flex-col gap-3.5">
              {project.quantifiedImpact.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-[15px] md:text-[16px] text-[#344054] leading-[1.55]"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#fd853a] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Engineering Actions */}
          <div className="rounded-[28px] border border-[#e4e7ec] bg-white p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full bg-[#171717] text-white flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </span>
              <h2 className="text-[22px] sm:text-[26px] font-bold text-[#344054]">
                Architecture &amp; Engineering
              </h2>
            </div>

            <ul className="flex flex-col gap-3.5">
              {project.coreActions.map((action, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-[15px] md:text-[16px] text-[#667085] leading-[1.55]"
                >
                  <span className="mt-2 w-2 h-2 rounded-full bg-[#171717] shrink-0" />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="rounded-[24px] border border-[#e4e7ec] bg-white p-6 sm:p-7 flex flex-col gap-4">
          <h3 className="text-[18px] font-semibold text-[#344054]">
            Technologies Used
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {project.tech.map((item) => (
              <span
                key={item}
                className="px-4 py-1.5 rounded-full bg-[#ffead5] text-[#fb6514] text-sm font-semibold"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
