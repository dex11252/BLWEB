// src/components/TrustGrid.tsx
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Blackleef doesn't just post content. They engineer complete digital ecosystems.",
    author: "Olivia Ramirez",
    role: "CMO, Vertex Labs",
  },
  {
    quote: "The blend of technical precision and creative chaos is exactly what we needed.",
    author: "Daniel Fischer",
    role: "Founder, TechBleed",
  },
  {
    quote: "Our brand perception shifted overnight. The ROI was immediate and measurable.",
    author: "Sarah Chen",
    role: "Director, Knight Kavalier",
  },
  {
    quote: "They understand scale like no other agency. Pure engineering meets art.",
    author: "Marcus Webb",
    role: "CEO, Slouch",
  },
  {
    quote: "From strategy to execution, everything was flawless. Game-changing partnership.",
    author: "Elena Volkov",
    role: "Brand Lead, EMAAR",
  },
  {
    quote: "The data-driven approach combined with stunning visuals is unmatched.",
    author: "James Torres",
    role: "VP Marketing, Parle-G",
  },
  {
    quote: "They turned our vision into a movement. Engagement metrics through the roof.",
    author: "Priya Sharma",
    role: "Co-founder, NexGen",
  },
  {
    quote: "Working with Blackleef felt like having a tech startup for marketing.",
    author: "Alex Kim",
    role: "Growth Lead, Vertex",
  },
];

const TrustGrid = () => {
  return (
    <section className="py-12 md:py-24 bg-background border-t border-white/5 relative z-10">
      <div className="max-w-[1600px] mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="mb-8 md:mb-12">
          <div className="flex items-center gap-3 mb-4 md:mb-6">
            <div className="w-3 h-3 bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
            <span className="font-mono text-xs md:text-sm text-muted-foreground uppercase tracking-widest">
              // CLIENT_TESTIMONIALS
            </span>
          </div>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-4">
            TRUST GRID
          </h2>
          <p className="text-muted-foreground font-mono text-sm max-w-xl">
            Verified results from partners who scaled with precision.
          </p>
        </div>

        {/* The Grid - FIXED: Uses 2 columns on small screens, 4 on large */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              viewport={{ once: true }}
              // FIXED: Reduced padding and removed fixed height for mobile
              className="group relative bg-zinc-900/20 border border-white/10 p-4 md:p-8 hover:bg-zinc-900/60 hover:border-yellow-500/30 transition-all duration-500 flex flex-col justify-between h-auto md:h-[320px]"
            >
              {/* Top Right Accent Corner */}
              <div className="absolute top-0 right-0 w-4 h-4 md:w-6 md:h-6 border-t border-r border-white/10 group-hover:border-yellow-500/50 transition-colors duration-500" />

              <div>
                {/* Glowing Golden Stars */}
                <div 
                  className="flex gap-1 mb-4 md:mb-6 text-yellow-400 text-base md:text-xl"
                  style={{ textShadow: "0 0 12px rgba(250, 204, 21, 0.4)" }}
                >
                  ★★★★★
                </div>

                {/* Quote - Reduced size for mobile */}
                <p className="text-white/90 text-sm md:text-lg leading-relaxed font-light tracking-wide">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-4 pt-4 md:mt-6 md:pt-6 border-t border-white/5 group-hover:border-white/10 transition-colors">
                <p className="text-white font-bold text-sm md:text-base tracking-wide">
                  {item.author}
                </p>
                <p className="text-zinc-500 text-[10px] md:text-xs font-mono mt-1 uppercase tracking-wider group-hover:text-yellow-500/80 transition-colors">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustGrid;