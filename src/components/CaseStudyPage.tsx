// src/components/CaseStudyPage.tsx
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { caseStudies } from "./caseData"; 
import { useEffect } from "react";

const CaseStudyPage = () => {
  const { id } = useParams();
  const study = caseStudies.find((s) => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!study) {
    return (
        <div className="bg-background min-h-screen flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-4xl font-bold text-accent-yellow mb-4">404: DATA LOSS</h1>
                <Link to="/" className="border border-foreground px-6 py-3 font-mono uppercase hover:bg-foreground hover:text-background transition-colors">
                    Return to Vault
                </Link>
            </div>
        </div>
    );
  }

  return (
    <div className="bg-background min-h-screen text-foreground font-sans selection:bg-accent-yellow selection:text-black">
      {/* Navigation Header */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference text-white">
        <Link to="/" className="font-mono text-sm hover:text-accent-yellow transition-colors tracking-widest">
          ← VAULT
        </Link>
        <span className="font-mono text-xs opacity-60 tracking-widest">CASE_ID: {study.id.toUpperCase()}</span>
      </nav>

      {/* Hero Section */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          src={study.image}
          alt={study.name}
          className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-5xl"
          >
            <span className="font-mono text-accent-yellow text-xs md:text-sm mb-4 block tracking-[0.2em]">
              // {study.tag}
            </span>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter uppercase leading-[0.9] text-white">
              {study.name}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="max-w-[1400px] mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">
        
        {/* LEFT COLUMN: Sidebar (Metrics & Details) */}
        <div className="md:col-span-4 space-y-12">
            {/* Primary Metrics */}
            <div className="border-t border-accent-yellow/50 pt-6">
                <h3 className="font-mono text-xs text-muted-foreground mb-6 tracking-widest">// PERFORMANCE METRICS</h3>
                <div className="space-y-8">
                    {study.metrics.map((metric) => (
                    <div key={metric.label}>
                        <p className="text-4xl md:text-5xl font-bold text-white mb-2">{metric.value}</p>
                        <p className="font-mono text-[10px] md:text-xs text-muted-foreground uppercase tracking-widest">{metric.label}</p>
                    </div>
                    ))}
                </div>
            </div>

            {/* Project DNA */}
            {study.details && (
              <div className="border-t border-border/50 pt-6">
                <h3 className="font-mono text-xs text-muted-foreground mb-6 tracking-widest">// PROJECT DNA</h3>
                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  {study.details.map((detail) => (
                    <div key={detail.label}>
                      <p className="text-white font-semibold text-sm">{detail.value}</p>
                      <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-wider mt-1">{detail.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
        </div>

        {/* RIGHT COLUMN: Main Content & Distributed Images */}
        <div className="md:col-span-8 space-y-16">
            {/* Executive Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <h3 className="font-mono text-accent-yellow text-xs tracking-widest mb-4">[ 01. EXECUTIVE SUMMARY ]</h3>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-light">
                  {study.description}
              </p>
            </motion.div>

            {/* DYNAMIC CONTENT BLOCK RENDERER */}
            <div className="space-y-12">
              <h3 className="font-mono text-accent-yellow text-xs tracking-widest">[ 02. STRATEGIC ANALYSIS ]</h3>
              
              {/* If we have the new contentBlocks, render them */}
              {study.contentBlocks ? (
                study.contentBlocks.map((block, index) => {
                  
                  // Render Headers
                  if (block.type === "header") {
                    return (
                      <motion.h4 
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-white font-bold text-xl md:text-2xl mt-12 pt-8 border-t border-border/20"
                      >
                        {block.content}
                      </motion.h4>
                    );
                  }

                  // Render Text Paragraphs
                  if (block.type === "text") {
                    return (
                      <motion.p 
                        key={index}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-muted-foreground text-lg leading-8 whitespace-pre-line max-w-3xl"
                      >
                        {block.content}
                      </motion.p>
                    );
                  }

                  // Render Images with Animations
                  if (block.type === "image") {
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95, y: 40 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="my-12"
                      >
                        <div className="relative aspect-video overflow-hidden border border-white/10 bg-zinc-900 group">
                          <img 
                            src={block.src} 
                            alt={block.caption}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                        </div>
                        <p className="font-mono text-[10px] text-accent-yellow mt-3 tracking-wider uppercase">
                          // {block.caption}
                        </p>
                      </motion.div>
                    );
                  }

                  // Render Videos (NEW!)
                  if (block.type === "video") {
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.95, y: 40 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="my-12"
                      >
                        <div className="relative aspect-video overflow-hidden border border-white/10 bg-zinc-900 group">
                          <video
                            src={block.src}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors pointer-events-none" />
                        </div>
                        <p className="font-mono text-[10px] text-accent-yellow mt-3 tracking-wider uppercase">
                          // {block.caption}
                        </p>
                      </motion.div>
                    );
                  }

                  return null;
                })
              ) : (
                // Fallback for older case studies
                <p className="text-muted-foreground text-lg leading-8 whitespace-pre-line">
                  {study.execution}
                </p>
              )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyPage;