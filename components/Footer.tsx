import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import BrandLogo from './BrandLogo.tsx';

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/krish-chaudhary-krc8252',
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/krish1440/',
    icon: Github,
  },
  {
    label: 'Email',
    href: 'mailto:krishchaudhary144@gmail.com',
    icon: Mail,
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="w-full max-w-[1440px] mx-auto bg-[#272727] rounded-t-[24px] px-5 sm:px-10 lg:px-[71px] pt-8 pb-6 text-[#fcfcfd]">
      <div className="flex flex-col gap-7 md:gap-9">
        {/* Top CTA Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-[32px] sm:text-[42px] md:text-[52px] font-semibold leading-none tracking-[-0.9px]">
            Lets Connect there
          </h2>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-[#fd853a] hover:bg-[#fb6514] transition-colors rounded-[60px] px-6 py-3 text-white text-[18px] md:text-[22px] font-medium tracking-[-0.3px] self-start sm:self-center shrink-0"
          >
            <span>Hire me</span>
            <img
              src="/assets/figma/arrow-up-right-white.svg"
              alt=""
              className="w-7 h-7 md:w-9 md:h-9"
            />
          </a>
        </div>

        <hr className="border-white/20" />

        {/* Middle Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Brand + Bio + 3 Social Links */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            <BrandLogo size="sm" />

            <p className="text-[15px] md:text-[17px] leading-[1.45] tracking-[-0.25px] text-[#fcfcfd]/85 max-w-[520px]">
              AI/ML Engineer &amp; Python Developer passionate about building
              intelligent web applications, RAG systems, and data-driven
              products.
            </p>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-[#fcfcfd]/80 hover:text-[#fd853a] hover:border-[#fd853a]/60 hover:-translate-y-0.5 transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-[18px] font-semibold tracking-[-0.25px] text-[#fd853a]">
              Navigation
            </h3>
            <ul className="flex flex-col gap-2.5 text-[15px] tracking-[-0.2px] text-[#fcfcfd]/90">
              <li>
                <a href="#home" className="hover:text-[#fd853a] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#fd853a] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#fd853a] transition-colors">
                  Service
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#fd853a] transition-colors">
                  Resume
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#fd853a] transition-colors">
                  Project
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-[18px] font-semibold tracking-[-0.25px] text-[#fd853a]">
              Contact
            </h3>
            <ul className="flex flex-col gap-2.5 text-[15px] tracking-[-0.2px] text-[#fcfcfd]/90">
              <li>
                <a
                  href="tel:+916353160662"
                  className="hover:text-[#fd853a] transition-colors"
                >
                  +91 6353160662
                </a>
              </li>
              <li>
                <a
                  href="mailto:krishchaudhary144@gmail.com"
                  className="hover:text-[#fd853a] transition-colors"
                >
                  krishchaudhary144@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://portfolio-krish-chaudhary.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#fd853a] transition-colors"
                >
                  portfolio-krish-chaudhary.vercel.app
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-white/20" />

        {/* Bottom Copyright Row */}
        <div className="flex items-center justify-between text-[14px] md:text-[16px] tracking-[-0.2px] text-white/90">
          <p>Copyright&copy; 2026 Krish Chaudhary. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
