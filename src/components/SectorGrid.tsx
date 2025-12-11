import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useIsMobile } from "@/hooks/use-mobile";
import spatialBg from "@/assets/spatial-intelligence-bg.jpg";
import brandBg from "@/assets/brand-systems-bg.jpg";
import personalBg from "@/assets/personal-monopolies-bg.jpg";

interface SectorCardProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  bgImage: string;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  hasFlashlight?: boolean;
}

const SectorCard = ({
  id,
  title,
  subtitle,
  description,
  bgImage,
  isHovered,
  onHover,
  onLeave,
  hasFlashlight = false,
}: SectorCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const isMobile = useIsMobile();

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || !hasFlashlight) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onHover}
      onMouseMove={handleMouseMove}
      className="group relative overflow-hidden cursor-pointer border-b border-white/20 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 w-full md:w-auto"
      animate={!isMobile ? { flex: isHovered ? 2.5 : 1 } : undefined}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        minHeight: isMobile ? '350px' : 'auto', 
      }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <div 
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${isMobile ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
          style={{ backgroundImage: `url(${bgImage})` }} 
        />
        
        {isMobile && <div className="absolute inset-0 bg-black/60" />}

        {hasFlashlight && isHovered && !isMobile && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(circle 150px at ${mousePos.x}px ${mousePos.y}px, transparent 0%, rgba(0,0,0,0.85) 100%)`,
            }}
          />
        )}
      </div>

      {/* Default Dark Background (Desktop Only) */}
      {!isMobile && (
        <div className="absolute inset-0 bg-[#050505] group-hover:opacity-0 transition-opacity duration-500" />
      )}

      {/* Content - Mobile centered/gapped, Desktop original bottom/left */}
      <div 
        className="relative z-10 h-full flex flex-col p-8 md:p-12 
                   justify-center items-center text-center 
                   md:justify-end md:items-start md:text-left"
      >
        <span
          className="absolute top-6 left-6 font-serif text-6xl md:text-8xl text-transparent opacity-30 pointer-events-none"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}
        >
          {id}
        </span>

        {/* Title - FIX: mb-6 on mobile, mb-3 on desktop */}
        <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 md:mb-3 text-white">
           {title}
        </h3>

        {/* Mobile Description (Always Visible) */}
        {isMobile && (
          <div className="block max-w-sm">
            <p className="text-[#facc15] font-mono text-xs uppercase tracking-widest mb-2">
              {subtitle}
            </p>
            <p className="text-gray-400 font-mono text-xs">
              {description}
            </p>
          </div>
        )}

        {/* Desktop Description (Animated) */}
        {!isMobile && (
          <AnimatePresence>
            {isHovered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-[#facc15] font-mono text-sm uppercase tracking-widest mb-2">
                  {subtitle}
                </p>
                <p className="text-gray-400 font-mono text-sm max-w-md">
                  {description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
      
      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent-yellow to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
};

const SectorGrid = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const sectors = [
    {
      id: "01",
      title: "BRAND SYSTEMS",
      subtitle: "Tech, Fashion, SaaS",
      description: "Identity architecture for the digital era. We build brands that scale.",
      bgImage: brandBg,
      hasFlashlight: false,
    },
    {
      id: "02",
      title: "SPATIAL INTELLIGENCE",
      subtitle: "Real Estate & Architecture",
      description: "Engineering perception for the built world. Turning square footage into digital assets.",
      bgImage: spatialBg,
      hasFlashlight: true,
    },
    {
      id: "03",
      title: "PERSONAL MONOPOLIES",
      subtitle: "Founders & Creators",
      description: "Audience growth & viral engineering. Building your unfair advantage.",
      bgImage: personalBg,
      hasFlashlight: false,
    },
  ];

  return (
    // FIX: Added pt-16 for mobile spacing, md:pt-0 to maintain desktop padding logic
    <section className="sector-grid-section bg-black border-b border-white/20 pt-16 md:py-24">
      <div className="flex flex-col md:flex-row h-auto md:h-[70vh] w-full max-w-[1800px] mx-auto">
        {sectors.map((sector, index) => (
          <SectorCard
            key={sector.id}
            {...sector}
            isHovered={hoveredIndex === index}
            onHover={() => setHoveredIndex(index)}
            onLeave={() => setHoveredIndex(null)}
          />
        ))}
      </div>
    </section>
  );
};

export default SectorGrid;