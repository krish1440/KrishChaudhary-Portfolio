import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const ROLES = ['AI/ML Engineer', 'Python Developer'];

const HeroDoodles: React.FC<{ visible: boolean }> = ({ visible }) => (
  <svg
    viewBox="0 0 960 560"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`pointer-events-none select-none absolute -top-24 left-1/2 -translate-x-1/2 w-[135%] max-w-[960px] h-auto z-0 transition-all duration-500 ease-out ${
      visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
    }`}
  >
    {/* Top hearts */}
    <path
      d="M448 56c-10-18-32-12-30 6 2 16 24 28 30 34 6-6 28-18 30-34 2-18-20-24-30-6Z"
      stroke="#6B46C1"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M475 74c-6-12-21-8-20 4 1 11 16 19 20 23 4-4 19-12 20-23 1-12-14-16-20-4Z"
      stroke="#6B46C1"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Cloud */}
    <path
      d="M578 104c-12-22 10-44 30-32 10-18 42-14 48 8 18 2 24 26 8 36H586c-6 0-8-6-8-12Z"
      stroke="#6B46C1"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M594 128l-6 12M614 128l-6 12M634 128l-6 12"
      stroke="#6B46C1"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Swirl */}
    <path
      d="M352 135c-28 0-48-16-44-32 4-16 32-24 62-16 24 6 38 22 28 36-10 14-42 18-68 8"
      stroke="#6B46C1"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    {/* Shooting star right */}
    <path
      d="M664 196l11 22 24 4-17 17 4 24-22-11-22 11 4-24-17-17 24-4 11-22Z"
      stroke="#6B46C1"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M624 252l30-16M630 272l28-14"
      stroke="#6B46C1"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {/* Saturn planet */}
    <circle cx="852" cy="276" r="20" stroke="#6B46C1" strokeWidth="3.5" />
    <ellipse
      cx="852"
      cy="276"
      rx="40"
      ry="11"
      transform="rotate(24 852 276)"
      stroke="#6B46C1"
      strokeWidth="3.2"
    />
    {/* Left heart balloon */}
    <path
      d="M238 265c-12-20-38-12-35 9 3 19 28 31 35 38 7-7 32-19 35-38 3-21-23-29-35-9Z"
      stroke="#6B46C1"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M250 315c8 24 26 24 46 22"
      stroke="#6B46C1"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Left stars & squiggle */}
    <path
      d="M226 176l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2 5-10Z"
      stroke="#6B46C1"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M150 435l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2 5-10Z"
      stroke="#6B46C1"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M64 498c24-18 42 18 66 0s42 18 66 0"
      stroke="#6B46C1"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M214 480l14-26 16 24 18-24 14 26"
      stroke="#6B46C1"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Constellation dashed lines */}
    <path
      d="M188 370l52 14-30 34 62 6"
      stroke="#6B46C1"
      strokeWidth="2.5"
      strokeDasharray="6 6"
      strokeLinecap="round"
    />
    {/* Right paper plane & swirls */}
    <path
      d="M846 420l44-16-24 38-8-14-12-8Z"
      stroke="#6B46C1"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M712 465c28 16 58 24 92 6"
      stroke="#6B46C1"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M744 334l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2 5-10Z"
      stroke="#6B46C1"
      strokeWidth="3"
      strokeLinejoin="round"
    />
  </svg>
);

const Hero: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[71px] pt-3 md:pt-4 overflow-hidden"
    >
      {/* Top Greeting + Headline (sits behind portrait; lifted slightly; slides & fades up on hover/tap) */}
      <div
        className={`relative flex flex-col items-center text-center z-0 transition-all duration-500 ease-out ${
          isHovered
            ? '-translate-y-6 lg:-translate-y-8 opacity-0 pointer-events-none'
            : 'translate-y-0 opacity-100'
        }`}
      >
        {/* Hello! Pill + Spark */}
        <div className="relative inline-flex items-center justify-center mb-1.5">
          <div className="px-[25px] py-[10px] rounded-[38px] border-[1.275px] border-[#171717] bg-white/10">
            <span className="text-[#171717] text-[18px] md:text-[20px] font-medium tracking-[-0.3px]">
              Hello!
            </span>
          </div>
          <img
            src="/assets/figma/hero-hello-spark.svg"
            alt=""
            className="w-[27.5px] h-[28.5px] -mt-8 -ml-1 pointer-events-none select-none"
          />
        </div>

        {/* Main Display Title with One-by-One Rotating Role */}
        <div className="relative max-w-[1040px]">
          <h1 className="font-urbanist font-semibold text-[#171717] text-[38px] sm:text-[56px] md:text-[72px] lg:text-[84px] leading-[1.05] tracking-[-1.4px]">
            I&rsquo;m <span className="text-[#fd853a]">Krish Chaudhary</span>,
            <br />
            <span className="inline-block min-h-[1.1em] overflow-hidden align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>
          <img
            src="/assets/figma/hero-scribble.svg"
            alt=""
            className="hidden md:block absolute -left-8 -bottom-6 w-[72px] h-[75px] -rotate-[167deg] pointer-events-none select-none"
          />
        </div>
      </div>

      {/* Main Hero Stage: Left Quote, Center Portrait + Arch + Doodles, Right Experience */}
      <div className="relative -mt-2 sm:-mt-3 lg:-mt-[28px] grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-0 z-10">
        {/* Left Quote */}
        <div
          className={`lg:col-span-3 flex flex-col items-start gap-5 order-2 lg:order-1 transition-all duration-500 ${
            isHovered ? 'lg:pb-[360px]' : 'lg:pb-[210px]'
          }`}
        >
          <img
            src="/assets/figma/quote-up.svg"
            alt="Quote"
            className="w-9 h-9"
          />
          <p className="text-[#344054] text-[18px] md:text-[20px] font-medium leading-[1.4] tracking-[-0.3px]">
            Turning raw data into intelligent systems—crafting scalable Python
            &amp; AI solutions from idea to production.
          </p>
        </div>

        {/* Center Portrait + Orange Arch + Hover/Tap Doodle Burst + Glass CTA Pill */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => setIsHovered((prev) => !prev)}
          className="lg:col-span-6 relative flex flex-col items-center justify-end order-1 lg:order-2 cursor-pointer"
        >
          {/* Purple Doodle Burst (Reveals on Hover behind portrait) */}
          <HeroDoodles visible={isHovered} />

          {/* Orange Half-Circle Arch */}
          <img
            src="/assets/figma/hero-arch.svg"
            alt=""
            className={`w-[92%] max-w-[812px] h-auto absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none transition-transform duration-500 ${
              isHovered ? 'scale-105' : 'scale-100'
            }`}
          />

          {/* Portrait */}
          <img
            src="/assets/krish-portrait.png"
            alt="Krish Chaudhary"
            className={`relative z-10 w-full max-w-[440px] lg:max-w-[500px] h-auto object-contain object-bottom select-none transition-transform duration-500 ${
              isHovered ? 'scale-[1.03]' : 'scale-100'
            }`}
          />

          {/* Floating Glass Action Pill */}
          <div className="absolute bottom-[18px] sm:bottom-[28px] md:bottom-[42px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 h-[64px] sm:h-[72px] md:h-[82px] p-2 sm:p-[10px] rounded-[50px] bg-white/15 backdrop-blur-md border border-white/30 shadow-lg w-[92%] max-w-[367px]">
            <button
              type="button"
              onClick={() => scrollTo('#portfolio')}
              className="flex items-center justify-center gap-1.5 bg-[#fd853a] hover:bg-[#fb6514] transition-colors border-[0.5px] border-[#d0d5dd] rounded-[60px] h-full px-4 sm:px-5 w-[56%] sm:w-[208px] text-white text-[17px] sm:text-[22px] md:text-[25.69px] font-medium tracking-[-0.38px] cursor-pointer"
            >
              <span>Portfolio</span>
              <img
                src="/assets/figma/arrow-up-right-white.svg"
                alt=""
                className="w-6 h-6 sm:w-8 sm:h-8 md:w-[42px] md:h-[42px]"
              />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="flex-1 flex items-center justify-center h-full rounded-[60px] text-white hover:text-[#fd853a] transition-colors text-[17px] sm:text-[22px] md:text-[25.69px] font-light tracking-[-0.38px] cursor-pointer"
            >
              Hire me
            </button>
          </div>
        </div>

        {/* Right Experience (Minimal Ascending Momentum Bars) */}
        <div
          className={`lg:col-span-3 flex flex-col items-start lg:items-end gap-3 order-3 transition-all duration-500 ${
            isHovered ? 'lg:pb-[360px]' : 'lg:pb-[210px]'
          }`}
        >
          <div className="flex items-end gap-1.5 h-7" aria-hidden="true">
            <span className="w-1.5 h-2.5 rounded-full bg-[#fd853a]/40" />
            <span className="w-1.5 h-4 rounded-full bg-[#fd853a]/65" />
            <span className="w-1.5 h-5.5 rounded-full bg-[#fd853a]/85" />
            <span className="w-1.5 h-7 rounded-full bg-[#fd853a]" />
          </div>
          <div className="flex flex-col items-start lg:items-end leading-none text-[#171717]">
            <span className="font-urbanist font-bold text-[38px] md:text-[47px] tracking-[-0.7px]">
              1 Year
            </span>
            <span className="text-[18px] md:text-[20px] tracking-[-0.3px] mt-1">
              Experience
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
