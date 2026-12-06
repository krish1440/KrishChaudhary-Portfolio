import React, { useEffect } from 'react';
import { ArrowLeft, Download, ExternalLink } from 'lucide-react';

interface ResumePageProps {
  onBack: () => void;
}

const RESUME_URL = '/assets/KrishChaudhary-Resume.pdf';

const ResumePage: React.FC<ResumePageProps> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen w-full bg-white text-[#171717] pt-8 md:pt-12 pb-16 px-4 sm:px-8 lg:px-[71px]">
      <div className="max-w-[1100px] mx-auto flex flex-col gap-6 md:gap-8">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#f2f4f7] hover:bg-[#171717] text-[#171717] hover:text-white font-medium text-sm transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#171717] text-[#171717] hover:bg-[#171717] hover:text-white font-medium text-sm transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open in New Tab</span>
            </a>

            <a
              href={RESUME_URL}
              download="KrishChaudhary-AIML-Resume.pdf"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#fd853a] hover:bg-[#fb6514] text-white font-semibold text-sm transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Header */}
        <div className="flex flex-col gap-1">
          <h1 className="text-[30px] sm:text-[40px] font-bold tracking-[-0.7px] text-[#344054]">
            Krish Chaudhary — <span className="text-[#fd853a]">Resume</span>
          </h1>
          <p className="text-[15px] sm:text-[17px] text-[#667085]">
            AI/ML Engineer &amp; Python Developer
          </p>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="w-full h-[65vh] sm:h-[75vh] md:h-[78vh] min-h-[440px] sm:min-h-[600px] rounded-[24px] overflow-hidden border border-[#e4e7ec] bg-[#f2f4f7] shadow-lg">
          <iframe
            src={`${RESUME_URL}#view=FitH`}
            title="Krish Chaudhary Resume"
            className="w-full h-full border-0"
          />
        </div>
        <p className="sm:hidden text-xs text-center text-[#667085]">
          On mobile browsers, use <strong>Open in New Tab</strong> or{' '}
          <strong>Download Resume</strong> above if the inline PDF preview does
          not scroll.
        </p>
      </div>
    </div>
  );
};

export default ResumePage;
