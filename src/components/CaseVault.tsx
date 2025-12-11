import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { caseStudies } from "./caseData";
// Import the hook to detect mobile screen size
import { useIsMobile } from "@/hooks/use-mobile"; 

const CaseVault = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile(); // Check if we are on mobile

  // On mobile, tapping handles both hover and expand.
  // On desktop, hover handles the preview, tap handles the expand.
  const handleInteraction = (index: number) => {
    if (isMobile) {
      // Mobile: Tap to toggle the expanded state
      setExpandedIndex(expandedIndex === index ? null : index);
      // We also set the 'hover' state so the title turns yellow on mobile tap.
      setHoveredIndex(expandedIndex === index ? null : index);
    } else {
      // Desktop: Tap to toggle expand. Hover is handled by onMouseEnter/onMouseLeave.
      setExpandedIndex(expandedIndex === index ? null : index);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  return (
    <section
      ref={containerRef}
      className="case-vault-section relative py-16 md:py-24 bg-background border-b border-border overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background Dimmer (Desktop Only) */}
      <div className="absolute inset-0 bg-black/80 pointer-events-none transition-opacity duration-300 hidden md:block"
        style={{ opacity: hoveredIndex !== null && expandedIndex === null ? 1 : 0 }} />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 md:px-6">
        <div className="mb-12 md:mb-16">
          <span className="font-mono text-muted-foreground text-xs md:text-sm">// VAULT_ACCESS: GRANTED</span>
          <h2 className="text-4xl md:text-6xl font-bold mt-4 tracking-tight">THE PROJECT ARCHIVE</h2>
        </div>

        <div className="space-y-0">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              className="vault-item group border-t border-border/50 cursor-pointer"
              onMouseEnter={!isMobile ? () => setHoveredIndex(index) : undefined}
              onMouseLeave={!isMobile ? () => setHoveredIndex(null) : undefined}
              onClick={() => handleInteraction(index)}
            >
              <div className="py-4 md:py-8 flex items-center justify-between">
                <div className="flex items-center gap-4 md:gap-8">
                  <span className="font-mono text-muted-foreground text-xs md:text-sm w-4 md:w-8">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="text-xl md:text-5xl font-bold tracking-tight transition-colors duration-200"
                    style={{ color: (hoveredIndex === index || expandedIndex === index) ? "#facc15" : "inherit" }}
                  >
                    [ {study.name} ]
                  </h3>
                </div>
                {/* Tag Visibility: Always show tag on mobile, but smaller */}
                <span className="font-mono text-[8px] md:text-sm text-muted-foreground">
                  {study.tag}
                </span>
              </div>

              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pl-0 md:pl-16 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
                      
                      {/* Mobile/Expanded Media Preview FIX */}
                      <div className="w-full md:w-1/3 h-auto min-h-[150px] md:h-[200px] overflow-hidden rounded-lg border border-border/50">
                          {study.video ? (
                            // CRITICAL: AutoPlay on mobile is restricted. We must rely on playsInline/muted.
                            <video 
                              src={study.video} 
                              autoPlay 
                              loop 
                              muted 
                              playsInline 
                              className="w-full h-full object-cover" 
                              // Use poster image for mobile until video loads/plays
                              poster={study.image || undefined} 
                            />
                          ) : (
                            <img src={study.image} alt={study.name} className="w-full h-full object-cover" />
                          )}
                      </div>
                      
                      {/* Metrics and Link */}
                      <div className="flex flex-col md:flex-row gap-6 md:gap-8 w-full md:w-auto items-start md:items-center">
                          {study.metrics.map((metric) => (
                            <div key={metric.label} className="text-left md:text-center">
                              <p className="text-xl md:text-4xl font-bold text-accent-yellow">{metric.value}</p>
                              <p className="font-mono text-[8px] md:text-xs text-muted-foreground uppercase mt-1">{metric.label}</p>
                            </div>
                          ))}
                          <Link to={`/case/${study.id}`} className="mt-4 md:mt-0 px-4 py-2 border border-foreground text-foreground font-mono text-xs uppercase tracking-wider hover:bg-foreground hover:text-background transition-all duration-300">
                            View Case Study →
                          </Link>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
          <div className="border-t border-border/50" />
        </div>
      </div>

      {/* Floating Preview: Desktop Only */}
      <AnimatePresence>
        {hoveredIndex !== null && expandedIndex === null && !isMobile && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="fixed pointer-events-none z-50 w-[400px] h-[300px] overflow-hidden border border-accent-yellow/50 bg-black rounded-lg shadow-2xl hidden md:block" 
            style={{ left: mousePos.x + 20, top: mousePos.y - 150 }}
          >
            {caseStudies[hoveredIndex].video ? (
              <video src={caseStudies[hoveredIndex].video} autoPlay loop muted playsInline className="w-full h-full object-cover" />
            ) : (
              <img src={caseStudies[hoveredIndex].image} alt={caseStudies[hoveredIndex].name} className="w-full h-full object-cover" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4">
              <span className="font-mono text-[10px] text-accent-yellow border border-accent-yellow px-1 uppercase bg-black/50">
                {caseStudies[hoveredIndex].video ? "PLAYING_PREVIEW" : "IMAGE_ASSET"}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default CaseVault;