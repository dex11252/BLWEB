// src/components/BrandStrip.tsx
const brands = [
  "EMAAR",
  "SLOUCH",
  "KNIGHT KAVALIER",
  "PARLE-G",
  "TECHBLEED",
  "AJFILMS",
  "VERTEX",
  "NEXGEN",
  "BLACKLEEF",
];

const BrandStrip = () => {
  return (
    <div className="w-full bg-black border-y border-white/5 py-8 overflow-hidden relative z-20">
      {/* Gradient Fades for Smooth Edges */}
      <div className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-black to-transparent z-10" />

      {/* The Scrolling Track */}
      <div className="flex w-max animate-infinite-scroll">
        {/* Render the list twice to create the seamless loop */}
        {[...brands, ...brands, ...brands, ...brands].map((brand, index) => (
          <div
            key={index}
            className="flex items-center mx-8 md:mx-16 select-none"
          >
            <span className="text-4xl md:text-6xl font-bold tracking-tighter text-zinc-800 uppercase font-mono whitespace-nowrap hover:text-zinc-600 transition-colors duration-300 cursor-default">
              [{brand}]
            </span>
          </div>
        ))}
      </div>

      {/* Inline Styles for the specific Keyframe Animation */}
      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default BrandStrip;