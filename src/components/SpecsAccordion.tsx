import { useState } from "react";
import { motion } from "framer-motion";
import spatialBg from "@/assets/spatial-intelligence-bg.jpg";
import emaarBg from "@/assets/emaar-empire.jpg";
import blogMistakeBg from "@/assets/blog-mistake.jpg";

interface SpecPanel {
  id: string;
  number: string;
  title: string;
  items: string[];
  image: string;
}

const specs: SpecPanel[] = [
  {
    id: "content",
    number: "01",
    title: "CONTENT INFRA",
    items: ["Visual Storytelling", "Reels Production", "Copywriting", "Brand Voice Development"],
    image: spatialBg,
  },
  {
    id: "growth",
    number: "02",
    title: "GROWTH ENG",
    items: ["Page Management", "Community Engagement", "DM Strategy", "Audience Building"],
    image: emaarBg,
  },
  {
    id: "performance",
    number: "03",
    title: "PERFORMANCE",
    items: ["Paid Ads Management", "Analytics & ROI", "Tracking", "Conversion Optimization"],
    image: blogMistakeBg,
  },
];

const SpecsAccordion = () => {
  const [hoveredPanel, setHoveredPanel] = useState<string | null>(null);

  return (
    <section className="specs-accordion-section reveal-on-scroll">
      <div className="specs-header">
        <span className="mono">SPECIFICATION_SHEET_V.2.0</span>
        <span className="mono">/// SYSTEM ARCHITECTURE</span>
      </div>
      
      <div className="specs-accordion-container">
        {specs.map((spec) => {
          const isHovered = hoveredPanel === spec.id;
          const hasHovered = hoveredPanel !== null;
          
          return (
            <motion.div
              key={spec.id}
              className={`specs-panel ${isHovered ? "active" : ""}`}
              onMouseEnter={() => setHoveredPanel(spec.id)}
              onMouseLeave={() => setHoveredPanel(null)}
              animate={{
                flex: isHovered ? 3 : hasHovered ? 0.5 : 1,
              }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {/* Background Image */}
              <div 
                className="specs-panel-bg"
                style={{ backgroundImage: `url(${spec.image})` }}
              />
              
              {/* Glass Overlay */}
              <motion.div 
                className="specs-panel-overlay"
                animate={{
                  opacity: isHovered ? 0 : 1,
                  backdropFilter: isHovered ? "blur(0px)" : "blur(20px)",
                }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              />
              
              {/* Glow Border */}
              <motion.div 
                className="specs-panel-glow"
                animate={{
                  opacity: isHovered ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Content */}
              <div className="specs-panel-content">
                <motion.span 
                  className={`specs-number font-serif ${isHovered ? "text-accent-yellow" : ""}`}
                  animate={{
                    scale: isHovered ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {spec.number}
                </motion.span>
                
                <motion.h3 
                  className={`specs-title mono ${isHovered ? "text-accent-yellow" : ""}`}
                  animate={{
                    letterSpacing: isHovered ? "0.15em" : "0.05em",
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {spec.title}
                </motion.h3>
                
                {/* Items List - Only visible on hover */}
                <motion.div 
                  className="specs-items-container"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: isHovered ? 1 : 0,
                    y: isHovered ? 0 : 20,
                  }}
                  transition={{ duration: 0.4, delay: isHovered ? 0.2 : 0 }}
                >
                  <div className="specs-items-box">
                    <ul className="specs-items-list">
                      {spec.items.map((item, index) => (
                        <motion.li
                          key={item}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{
                            opacity: isHovered ? 1 : 0,
                            x: isHovered ? 0 : -10,
                          }}
                          transition={{
                            duration: 0.3,
                            delay: isHovered ? 0.3 + index * 0.1 : 0,
                          }}
                        >
                          <span className="item-marker">→</span>
                          {item}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default SpecsAccordion;
