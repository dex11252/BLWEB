// src/components/BrandAchievements.tsx
import { motion } from "framer-motion";

import ajImg from "@/assets/ajfilms-poster1.png";
import knightImg from "@/assets/kk.jpg";
import emaarImg from "@/assets/emaar-main.jpg";
import amulImg from "@/assets/amul-hero.jpg";
import techImg from "@/assets/tb.jpg"; 
import vertexImg from "@/assets/vertex.png";
import ambillImg from "@/assets/ambill.jpg";
import originsImg from "@/assets/hoo.jpg";

const achievements = [
  {
    brand: "AMBILL AI",
    service: "COGNITIVE INTERFACE DESIGN",
    summary: "Designed the visual cortex for enterprise AI, translating complex neural outputs into intuitive, human-centric user experiences.",
    image: ambillImg,
  },
  {
    brand: "HOUSE OF ORIGINS",
    service: "HERITAGE MODERNIZATION",
    summary: "Bridged the gap between archival luxury and digital velocity, scaling D2C revenue by 300% without diluting brand equity.",
    image: originsImg,
  },
  {
    brand: "AJFILMS",
    service: "VIRAL VISUAL SYNC",
    summary: "Engineered high-velocity visual hooks that sync audio with viral trends, generating 1M+ views and driving massive stream lifts.",
    image: ajImg,
  },
  {
    brand: "KNIGHT KAVALIER",
    service: "SURREALIST REBRANDING",
    summary: "Shifted the narrative from commodity to 'Ascension' using surrealist 3D motion, achieving 400% ad recall and viral cultural relevance.",
    image: knightImg,
  },
  {
    brand: "EMAAR",
    service: "LIFESTYLE ARCHITECTURE",
    summary: "Defined the 'Lifestyle' asset class with master-planned identity systems, supporting a record-breaking AED 70.3B sales cycle.",
    image: emaarImg,
  },
  {
    brand: "AMUL",
    service: "TOPICAL NEWSJACKING",
    summary: "Executed the 'Infinite Campaign' strategy via real-time newsjacking, maintaining 58 years of market dominance and ubiquity.",
    image: amulImg,
  },
  {
    brand: "TECHBLEED",
    service: "INFRASTRUCTURE AUDIT",
    summary: "Audited and restructured digital infrastructure to eliminate efficiency leaks, optimizing system performance for scale.",
    image: techImg,
  },
  {
    brand: "VERTEX LABS",
    service: "GROWTH ECOSYSTEMS",
    summary: "Constructed end-to-end growth ecosystems that converted passive traffic into active community equity, securing Series B confidence.",
    image: vertexImg,
  },
];

const AchievementCard = ({ item }: { item: typeof achievements[0] }) => (
  // RESPONSIVE WIDTH: w-[85vw] for Mobile, md:w-[500px] for Desktop
  <div className="relative w-[85vw] md:w-[500px] h-[450px] md:h-[600px] flex-shrink-0 group overflow-hidden border-r border-white/10">
    <div className="absolute inset-0">
      <img
        src={item.image}
        alt={item.brand}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
      />
      <div className="absolute inset-0 bg-black/80 group-hover:bg-black/40 transition-colors duration-500" />
    </div>

    <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
      <div className="absolute top-6 left-6 md:top-8 md:left-8">
        <span className="font-mono text-[10px] md:text-xs text-accent-yellow border border-accent-yellow px-2 py-1 uppercase tracking-widest bg-black/50 backdrop-blur-md">
          // {item.service}
        </span>
      </div>

      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 md:mb-4 tracking-tighter">
          {item.brand}
        </h3>
        
        <div className="h-px w-12 bg-accent-yellow mb-3 md:mb-4 group-hover:w-full transition-all duration-700" />
        
        <p className="text-white/80 text-xs md:text-base leading-relaxed font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {item.summary}
        </p>
      </div>
    </div>
  </div>
);

const BrandAchievements = () => {
  return (
    <section className="py-16 md:py-24 bg-black border-b border-white/10 overflow-hidden relative z-20">
      <div className="max-w-[1400px] mx-auto px-6 mb-12 md:mb-16">
        <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="w-3 h-3 bg-accent-yellow" />
            <span className="font-mono text-xs md:text-sm text-muted-foreground uppercase tracking-widest">
              // PROVEN_RESULTS
            </span>
        </div>
        <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white mb-4">
          BRAND ACHIEVEMENTS
        </h2>
        <p className="text-muted-foreground font-mono text-xs md:text-base max-w-xl">
          A collection of strategic victories and deployed campaigns.
        </p>
      </div>

      <div className="w-full border-y border-white/10 bg-zinc-900/50 backdrop-blur-sm py-3 md:py-4 px-6 flex justify-between items-center z-30 relative">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-accent-yellow animate-pulse" />
          <span className="font-mono text-[10px] md:text-xs text-muted-foreground uppercase tracking-[0.2em]">
            DEPLOYED STRATEGIES
          </span>
        </div>
        <span className="font-mono text-[10px] md:text-xs text-muted-foreground hidden md:block">
          SCROLL_VELOCITY: 100%
        </span>
      </div>

      <div className="relative w-full flex">
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 50 }}
        >
          {[...achievements, ...achievements].map((item, index) => (
            <AchievementCard key={`${item.brand}-${index}`} item={item} />
          ))}
        </motion.div>

        <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-black to-transparent pointer-events-none z-10" />
        <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-black to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
};

export default BrandAchievements;