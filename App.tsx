import React, { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import About from './components/About.tsx';
import Services from './components/Services.tsx';
import Experience from './components/Experience.tsx';
import WhyHireMe from './components/WhyHireMe.tsx';
import Portfolio from './components/Portfolio.tsx';
import ProjectDetailPage from './components/ProjectDetailPage.tsx';
import ResumePage from './components/ResumePage.tsx';
import ContactDiscuss from './components/ContactDiscuss.tsx';
import MarqueeBanner from './components/MarqueeBanner.tsx';
import CertificationsSection from './components/CertificationsSection.tsx';
import Footer from './components/Footer.tsx';
import { PortfolioItem } from './data/portfolioData.ts';

const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );
  const [showResume, setShowResume] = useState(false);
  const [prefilledMessage, setPrefilledMessage] = useState('');
  const savedScrollY = useRef<number>(0);
  const shouldRestoreScroll = useRef<boolean>(false);

  const handleRequestService = (serviceTitle: string) => {
    setPrefilledMessage(
      `Hi Krish, I'm interested in discussing a ${serviceTitle} project.`
    );
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProject = (project: PortfolioItem) => {
    savedScrollY.current = window.scrollY;
    setSelectedProject(project);
  };

  const handleOpenResume = () => {
    savedScrollY.current = window.scrollY;
    setShowResume(true);
  };

  const handleBack = () => {
    shouldRestoreScroll.current = true;
    setSelectedProject(null);
    setShowResume(false);
  };

  useEffect(() => {
    if (!selectedProject && !showResume && shouldRestoreScroll.current) {
      shouldRestoreScroll.current = false;
      window.scrollTo({
        top: savedScrollY.current,
        behavior: 'instant' as ScrollBehavior,
      });
    }
  }, [selectedProject, showResume]);

  if (selectedProject) {
    return <ProjectDetailPage project={selectedProject} onBack={handleBack} />;
  }

  if (showResume) {
    return <ResumePage onBack={handleBack} />;
  }

  return (
    <main className="min-h-screen w-full bg-white text-[#171717] pt-[96px] md:pt-[120px]">
      <Navbar onOpenResume={handleOpenResume} />
      <Hero />
      <About />
      <Services
        onSelectProject={handleSelectProject}
        onRequestService={handleRequestService}
      />
      <Experience />
      <WhyHireMe onOpenResume={handleOpenResume} />
      <Portfolio onSelectProject={handleSelectProject} />
      <ContactDiscuss prefilledMessage={prefilledMessage} />
      <MarqueeBanner />
      <CertificationsSection />
      <Footer />
    </main>
  );
};

export default App;
