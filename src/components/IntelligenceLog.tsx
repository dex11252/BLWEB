// src/components/IntelligenceLog.tsx
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { blogPosts, BlogPost } from "./blogData";

const TerminalCard = ({ post }: { post: BlogPost; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <Link to={`/blog/${post.id}`} className="block h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateY, rotateX, transformStyle: "preserve-3d" }}
        className="group relative h-full w-full bg-zinc-900 border border-white/10 overflow-hidden"
      >
        <div style={{ transform: "translateZ(50px)" }} className="absolute inset-0 z-0">
          <img src={post.image} alt={post.title} className="h-full w-full object-cover opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105" />
          <div className="absolute inset-0 bg-black/20 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 group-hover:opacity-40 transition-opacity duration-500" />
        </div>

        <div style={{ transform: "translateZ(75px)" }} className="relative z-10 h-full flex flex-col justify-between p-5 md:p-6 pointer-events-none">
          <div className="flex justify-between items-start">
            <span className="font-mono text-[10px] text-accent-yellow border border-accent-yellow/50 bg-black/50 px-2 py-1 backdrop-blur-md">LOG_{post.id}</span>
            <span className={`font-mono text-[10px] uppercase tracking-widest ${post.classification === "CLASSIFIED" ? "text-red-500" : "text-green-500"}`}>[{post.classification}]</span>
          </div>
          <div>
             <div className="w-8 h-1 bg-accent-yellow mb-3 md:mb-4 group-hover:w-full transition-all duration-300" />
            <span className="font-mono text-[10px] md:text-xs text-muted-foreground block mb-2">// {post.category}</span>
            <h3 className="text-xl md:text-2xl font-bold text-white uppercase leading-none tracking-tighter group-hover:text-accent-yellow transition-colors">{post.title}</h3>
            <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-300 hidden md:block">
               <p className="font-mono text-[10px] text-white/70 mt-4 leading-relaxed border-l border-white/20 pl-3">ACCESS GRANTED. CLICK TO DECRYPT.</p>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 border-2 border-accent-yellow/0 group-hover:border-accent-yellow/50 transition-colors duration-300 pointer-events-none" />
      </motion.div>
    </Link>
  );
};

const IntelligenceLog = () => {
  return (
    <section className="relative py-20 md:py-32 bg-zinc-950 border-b border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="relative z-10 max-w-[1600px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 md:mb-20 border-b border-white/10 pb-6 md:pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3 md:mb-4">
               <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="font-mono text-xs text-green-500 tracking-[0.2em]">SYSTEM_STATUS: ONLINE</span>
            </div>
            <h2 className="text-4xl md:text-8xl font-bold tracking-tighter text-white">DATA TERMINAL</h2>
          </div>
          <div className="hidden md:block text-right">
             <p className="font-mono text-xs text-muted-foreground mb-1">ENCRYPTED CONNECTION ESTABLISHED</p>
             <p className="font-mono text-xs text-accent-yellow">IP: 192.168.0.X // PORT: 8080</p>
          </div>
        </div>

        {/* BENTO GRID: Adjusted row height for mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[400px]">
          {blogPosts.map((post, index) => (
            <div key={post.id} className={`${index === 0 || index === 3 ? "md:col-span-2" : ""}`}>
              <TerminalCard post={post} index={index} />
            </div>
          ))}
          <div className="relative h-full w-full bg-zinc-900/30 border border-white/5 flex items-center justify-center overflow-hidden min-h-[200px]">
              <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#000_10px,#000_20px)] opacity-20" />
              <div className="text-center">
                  <div className="text-4xl mb-2 opacity-20">🔒</div>
                  <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest opacity-50">ACCESS DENIED</p>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntelligenceLog;