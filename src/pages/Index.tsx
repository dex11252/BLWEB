import { useEffect, useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import SectorGrid from "@/components/SectorGrid";
import CaseVault from "@/components/CaseVault";
import IntelligenceLog from "@/components/IntelligenceLog";
import SpecsAccordion from "@/components/SpecsAccordion";
import ContactForm from "@/components/ContactForm";
import TrustGrid from "@/components/TrustGrid"; 
import BrandStrip from "@/components/BrandStrip";
import BrandAchievements from "@/components/BrandAchievements";
import { useIsMobile } from "@/hooks/use-mobile"; 

import heroVideo from "@/assets/hero-loop.mp4"; 
import strategyBg from "@/assets/strategy-bg.png";
import visualBg from "@/assets/visual-bg.png";

const Index = () => {
  useLenis();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeSplit, setActiveSplit] = useState<null | 'strategy' | 'visual'>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    }, observerOptions);

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSplitActivation = (side: 'strategy' | 'visual') => {
    if (isMobile) {
      setActiveSplit(activeSplit === side ? null : side); 
    }
  };

  const isStrategyActive = activeSplit === 'strategy';
  const isVisualActive = activeSplit === 'visual';

  return (
    <>
      <div className="noise-overlay"></div>
      <div className="film-grain"></div>
      <ContactForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />

      {/* HERO SECTION - HEIGHT FIX: h-[70dvh] on mobile, h-[100dvh] on desktop */}
      <section className="hero-section relative h-[70dvh] md:h-[100dvh] w-full overflow-hidden flex flex-col justify-center items-center">
        <div className="absolute inset-0 z-0">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/60 z-10" />
        </div>

        <div className="hero-content relative z-20 text-center px-4 md:px-6 mt-[-50px] md:mt-0">
          <h1 className="glitch-text text-5xl md:text-9xl font-bold tracking-tighter text-white mb-6 leading-[0.9]" data-text="WE ENGINEER PERCEPTION.">
            WE ENGINEER PERCEPTION.
          </h1>
          <p className="sub-headline text-sm md:text-2xl text-white/80 font-mono max-w-xs md:max-w-2xl mx-auto">
            The full-stack growth partner for ambitious brands. From Strategy to Scale.
          </p>
        </div>

        <div className="ticker-wrap absolute bottom-0 left-0 w-full z-20 border-t border-white/10 bg-black/50 backdrop-blur-sm">
          <div className="ticker">
            <div className="ticker__item text-[10px] md:text-sm font-mono py-3 text-white/70">
              MONTHLY REACH: 3.8M+ /// FOLLOWERS GAINED: +12K /// ENGAGEMENT RATE: 10.4% /// STATUS: ONLINE ///
            </div>
            <div className="ticker__item text-[10px] md:text-sm font-mono py-3 text-white/70">
              MONTHLY REACH: 3.8M+ /// FOLLOWERS GAINED: +12K /// ENGAGEMENT RATE: 10.4% /// STATUS: ONLINE ///
            </div>
          </div>
        </div>
      </section>

      {/* HYBRID ENGINE - HIDDEN ENTIRELY ON MOBILE */}
      <section className="hybrid-engine reveal-on-scroll hidden md:flex flex-col md:flex-row h-auto md:h-screen">
        <div className="split-container flex flex-col md:flex-row w-full h-full relative">
          
          {/* LEFT: STRATEGY */}
          <div 
            className={`split-side left relative group h-auto w-full md:flex-1 border-b md:border-b-0 md:border-r border-white/10 overflow-hidden transition-all duration-500`}
            onMouseEnter={() => setActiveSplit('strategy')}
            onMouseLeave={() => setActiveSplit(null)}
            style={{ flex: isStrategyActive ? 1.5 : 1 }} 
          >
            <div className="absolute inset-0 z-0">
              <img 
                src={strategyBg} 
                alt="Data Driven" 
                className={`w-full h-full object-cover transition-opacity duration-700 ${isStrategyActive ? 'opacity-50 grayscale-0' : 'opacity-30 grayscale'}`} 
              />
              <div 
                className={`absolute inset-0 bg-black/60 transition-colors duration-700 ${isStrategyActive ? 'bg-black/40' : 'bg-black/60'}`} 
              />
            </div>
            <div className="relative z-10 grid-lines"></div>
            <h2 className="relative z-10 text-3xl md:text-5xl font-bold pointer-events-none">DATA-DRIVEN STRATEGY.</h2>
          </div>

          {/* RIGHT: VISUAL */}
          <div 
            className={`split-side right relative group h-auto w-full md:flex-1 overflow-hidden transition-all duration-500`}
            onMouseEnter={() => setActiveSplit('visual')}
            onMouseLeave={() => setActiveSplit(null)}
            style={{ flex: isVisualActive ? 1.5 : 1 }} 
          >
            <div className="absolute inset-0 z-0">
              <img 
                src={visualBg} 
                alt="Visual Eng" 
                className={`w-full h-full object-cover transition-opacity duration-700 ${isVisualActive ? 'opacity-50 grayscale-0' : 'opacity-30 grayscale'}`} 
              />
              <div 
                className={`absolute inset-0 bg-black/60 transition-colors duration-700 ${isVisualActive ? 'bg-black/40' : 'bg-black/60'}`} 
              />
            </div>
            <div className="relative z-10 image-overlay"></div>
            <h2 className="relative z-10 text-3xl md:text-5xl font-bold pointer-events-none">VISUAL ENGINEERING.</h2>
          </div>

          {/* Floating Overlay - VISIBLE ONLY ON DESKTOP */}
          <div className="floating-overlay w-[90%] max-w-xs md:max-w-md absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
            <p className="text-xs md:text-base p-4 md:p-6">
              We don't choose between Data and Design. We use AI to analyze the market, and Humans to capture the heart.{" "}
              <br className="hidden md:block" /> <span className="highlight">This is Marketing 2.0.</span>
            </p>
          </div>
        </div>
      </section>

      <SectorGrid />
      <CaseVault />
      <BrandAchievements />
      <IntelligenceLog />
      <SpecsAccordion />
      <TrustGrid />
      <BrandStrip />

      <footer className="main-footer py-12 md:py-24 px-6">
        <div className="footer-content">
          <h2 className="huge-text text-4xl md:text-8xl">READY TO SCALE?</h2>
          <p className="mono subtext text-xs md:text-sm">Strategic systems designed by humans, enhanced by modern tools.</p>
          <button onClick={() => setIsFormOpen(true)} className="cta-button bg-transparent border border-white/50 text-white hover:bg-white hover:text-black transition-all cursor-pointer mt-8 px-6 py-4 text-sm md:text-lg">
            AUDIT YOUR INFRASTRUCTURE
          </button>
          <div className="footer-links flex flex-col md:flex-row gap-4 justify-center items-center text-sm mt-12">
            <a href="https://www.instagram.com/blackleef.labs/">Instagram (Blackleef.labs)</a>
            <span className="separator hidden md:inline">/</span>
            <a href="https://wa.me/919503540363">WhatsApp</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Index;