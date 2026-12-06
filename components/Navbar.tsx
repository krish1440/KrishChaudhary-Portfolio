import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo.tsx';

const LEFT_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Service', href: '#services' },
];

const RIGHT_LINKS = [
  { label: 'Resume', href: '#experience' },
  { label: 'Project', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenResume: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [active, setActive] = useState('Home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const hideTimerRef = useRef<number | null>(null);
  const lastScrollY = useRef<number>(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const showAndScheduleHide = () => {
      const currentY = window.scrollY;
      const scrolled = currentY > 40;
      setIsScrolled(scrolled);
      setVisible(true);

      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }

      if (scrolled && !mobileOpen) {
        hideTimerRef.current = window.setTimeout(() => {
          setVisible(false);
        }, 1000);
      }
    };

    const handleScroll = () => {
      const currentY = window.scrollY;
      // Ignore tiny <10px layout shifts so mobile never enters a hide/show loop
      if (currentY <= 40 || Math.abs(currentY - lastScrollY.current) > 10) {
        lastScrollY.current = currentY;
        showAndScheduleHide();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (e.clientY <= 110 || window.scrollY <= 40) {
        showAndScheduleHide();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    if (isFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (isFinePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
      }
    };
  }, [mobileOpen]);

  const handleNavClick = (label: string, href: string) => {
    setActive(label);
    setMobileOpen(false);
    setVisible(true);
    if (label === 'Resume') {
      onOpenResume();
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full pt-4 md:pt-7 px-4 sm:px-8 lg:px-[71px] z-50 transition-all duration-300 ease-out ${
        visible
          ? 'translate-y-0 opacity-100'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto max-w-[1298px] h-[72px] md:h-[86px] rounded-[50px] px-3 md:px-[10px] flex items-center justify-between transition-all duration-300 ${
          isScrolled
            ? 'bg-[#171717]/60 backdrop-blur-xl border border-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.22)]'
            : 'bg-[#171717] border border-white/90 shadow-sm'
        }`}
      >
        {/* Left Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-2">
          {LEFT_LINKS.map((item) => {
            const isActive = active === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.label, item.href)}
                className={`px-8 xl:px-[40px] py-[18px] rounded-[60px] text-[18px] xl:text-[20px] tracking-[-0.3px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#fd853a] text-white font-bold'
                    : 'text-white hover:text-[#fd853a] font-normal'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Center Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('Home', '#home');
          }}
          className="px-4 lg:px-8 py-3 rounded-[60px] shrink-0"
        >
          <BrandLogo />
        </a>

        {/* Right Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-2">
          {RIGHT_LINKS.map((item) => {
            const isActive = active === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.label, item.href)}
                className={`px-8 xl:px-[40px] py-[18px] rounded-[60px] text-[18px] xl:text-[20px] tracking-[-0.3px] transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#fd853a] text-white font-bold'
                    : 'text-white hover:text-[#fd853a] font-normal'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-3 mr-1 rounded-full text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className={`lg:hidden mt-3 mx-auto max-w-[1298px] rounded-[28px] p-4 flex flex-col gap-2 shadow-xl transition-all ${
            isScrolled
              ? 'bg-[#171717]/75 backdrop-blur-xl border border-white/25'
              : 'bg-[#171717] border border-white/20'
          }`}
        >
          {[...LEFT_LINKS, ...RIGHT_LINKS].map((item) => {
            const isActive = active === item.label;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.label, item.href)}
                className={`w-full text-left px-5 py-3 rounded-[20px] text-[17px] transition-colors ${
                  isActive
                    ? 'bg-[#fd853a] text-white font-bold'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Navbar;
