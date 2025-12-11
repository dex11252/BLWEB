// src/components/BlogPostPage.tsx
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { blogPosts } from "./blogData";
import { useEffect } from "react";

// Component for the yellow highlight box
const InteractiveHighlight = ({ text }: { text: string }) => (
  <motion.div
    initial={{ opacity: 0.9 }}
    whileHover={{ 
      scale: 1.02,
      backgroundColor: "rgba(250, 204, 21, 0.1)", // Slight yellow tint on hover
    }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="my-8 p-6 border-l-4 border-accent-yellow bg-zinc-900/50 cursor-pointer rounded-r-lg transition-colors duration-300"
  >
    <p className="text-xl md:text-2xl font-bold text-accent-yellow/90 italic leading-relaxed">
      "{text}"
    </p>
  </motion.div>
);

// NEW: Component for images inside the blog post
const BlogImage = ({ src, caption }: { src: string, caption: string }) => (
  <div className="my-12">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      className="rounded-lg overflow-hidden border border-white/10"
    >
      <img src={src} alt={caption} className="w-full h-auto" />
    </motion.div>
    <p className="mt-3 text-sm font-mono text-muted-foreground text-center">
      // {caption}
    </p>
  </div>
);


const BlogPostPage = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!post) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center text-white font-mono">
        404: FILE CORRUPTED OR REDACTED.
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen text-foreground font-sans selection:bg-accent-yellow selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-background/80 backdrop-blur-md border-b border-white/10 z-50">
        <Link 
          to="/" 
          className="font-mono text-sm text-muted-foreground hover:text-accent-yellow transition-colors"
        >
          ← RETURN TO TERMINAL
        </Link>
        <span className="font-mono text-xs text-accent-yellow border border-accent-yellow px-2 py-1 uppercase">
          {post.classification}
        </span>
      </nav>

      {/* Hero Image */}
      <div className="relative h-[60vh] w-full overflow-hidden">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        
        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="font-mono text-accent-yellow text-sm mb-4 block tracking-widest uppercase">
                // {post.category} :: {post.date}
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase max-w-5xl leading-[0.9] text-white">
                {post.title}
              </h1>
            </motion.div>
        </div>
      </div>

      {/* Content Body */}
      <div className="max-w-3xl mx-auto px-6 py-24">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-8"
        >
            {post.contentBlocks.map((block, index) => {
              switch (block.type) {
                case "header":
                  return (
                    <h3 key={index} className="text-white font-bold text-2xl mt-12 mb-4 font-mono tracking-wide uppercase border-b border-white/10 pb-2">
                      {block.text}
                    </h3>
                  );
                case "paragraph":
                  return (
                    <p key={index} className="text-muted-foreground text-lg leading-8">
                      {block.text}
                    </p>
                  );
                case "highlight":
                  return <InteractiveHighlight key={index} text={block.text} />;
                case "list":
                  return (
                    <ul key={index} className="space-y-3 my-6 pl-4 border-l border-white/20 bg-white/5 p-4 rounded-r-lg">
                      {block.items.map((item, i) => (
                        <li key={i} className="text-white/90 font-mono text-sm flex gap-3">
                          <span className="text-accent-yellow">[0{i+1}]</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  );
                // NEW CASE FOR IMAGES
                case "image":
                  return <BlogImage key={index} src={block.src} caption={block.caption} />;
                default:
                  return null;
              }
            })}
            
            {/* Footer Signature */}
            <div className="mt-20 pt-8 border-t border-white/10 font-mono text-xs text-muted-foreground flex justify-between uppercase">
                <span>AUTHOR: BLACKLEEF_INTEL</span>
                <span>LOG_ID: {post.id}</span>
            </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BlogPostPage;