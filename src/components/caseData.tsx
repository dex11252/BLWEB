// src/components/caseData.ts

// --- IMAGE IMPORTS ---

// 1. EMAAR
import emaarImg from "@/assets/emaar-main.jpg";       
import sandImg from "@/assets/emaar-sand.jpg";        
import sketchImg from "@/assets/emaar-sketch.jpg";    
import empireImg from "@/assets/emaar-empire.jpg";    
import lifestyleImg from "@/assets/emaar-lifestyle.jpg"; 
import empirevid from "@/assets/burj.mp4";
// 2. AJFILMS (NEW)
import ajfilmsPoster1 from "@/assets/ajfilms-poster1.png";
import ajfilmsPoster2 from "@/assets/ajfilms-poster2.png";
import ajfilmsVideo from "@/assets/ajf.mp4";

// 3. KNIGHT KAVALIER
import knightHeroImg from "@/assets/brand-systems-bg-copy.jpg"; // Updated to your filename
import knightViralImg from "@/assets/meme.jpg";                 // Updated to your filename
import knightEduImg from "@/assets/car2.jpg";                   // Updated to your filename
import knightRealImg from "@/assets/knight-reality.png";        // Updated to your filename
import knightHerovid from "@/assets/kkbn.mp4";
// 4. AMUL
import amulHeroImg from "@/assets/amul-hero.jpg";       
import amulConflictImg from "@/assets/amul-conflict.jpg"; 
import amulOriginImg from "@/assets/amul-origin.jpg";     
import amulViralImg from "@/assets/amul-viral.jpg";       
import amulCollageImg from "@/assets/amul-collage.jpg";   
import amulLegacyImg from "@/assets/amul-legacy.jpg";     
import amulHeroVid from "@/assets/amol.mp4"; 
export type ContentBlock = 
  | { type: "header"; content: string }
  | { type: "text"; content: string }
  | { type: "image"; src: string; caption: string }
  | { type: "video"; src: string; caption: string }; // ADDED VIDEO SUPPORT

export interface CaseStudy {
  id: string;
  name: string;
  tag: string;
  image: string;
  video?: string; 
  description: string;
  contentBlocks?: ContentBlock[]; 
  execution?: string; 
  metrics: {
    label: string;
    value: string;
  }[];
  details?: {
    label: string;
    value: string;
  }[];
}

export const caseStudies: CaseStudy[] = [
  // --- 1. EMAAR ---
  {
    id: "emaar",
    name: "EMAAR",
    tag: "THE ALCHEMY OF PLACEMAKING",
    image: emaarImg,
    video:empirevid,
    description: "The transformation of Dubai from a quiet trading outpost into a global metropolis is often cited as one of the most rapid urban developments in history. Central to this is Emaar Properties, an entity that functions less as a developer and more as a master architect of national identity.",
    contentBlocks: [
      { type: "header", content: "1. THE HISTORICAL CONTEXT (1990–2025)" },
      { type: "text", content: "To understand the magnitude of Emaar’s impact, one must first contextualize the baseline environment of the early 1990s. The Sheikh Zayed Road was a solitary stretch of asphalt cutting through an arid landscape. Land was a utilitarian resource, primarily valued for its industrial utility." },
      { type: "image", src: sandImg, caption: "FIG 01: THE BASELINE STATE (1990)" },
      { type: "text", content: "The pivotal moment arrived in 2002 with the 'Freehold Decree,' which allowed foreign nationals to own property. Emaar had positioned itself to be the primary beneficiary of this policy shift." },
      { type: "header", content: "2. THE PHILOSOPHY: 'CREATING LIFESTYLES'" },
      { type: "text", content: "The cornerstone of Emaar’s corporate philosophy is best encapsulated by Chairman Mohamed Alabbar’s assertion: 'We are not in the business of real estate. We are in the business of creating lifestyles.' In a market where concrete and glass are commodities, 'lifestyle' is the value-added product that commands a premium." },
      { type: "image", src: sketchImg, caption: "FIG 02: THE VISION - REAL ESTATE IS A STORY" },
      { type: "header", content: "3. THE 'CITY WITHIN A CITY' MASTER PLAN" },
      { type: "text", content: "Downtown Dubai was built on the site of a former military camp. Anchored by the Burj Khalifa and Dubai Mall, it tiered luxury from the ultra-premium to the core residential towers." },
      { type: "image", src: empireImg, caption: "FIG 03: THE CITY WITHIN A CITY (MASTER PLAN)" },
      { type: "header", content: "4. FINANCIAL JUGGERNAUT" },
      { type: "text", content: "In 2024, the company achieved its highest-ever property sales of AED 70.3 billion (US$ 19 billion), a 72% increase year-on-year." },
      { type: "image", src: lifestyleImg, caption: "FIG 04: THE RESULT - AED 7,500 PSF VALUATION" }
    ],
    metrics: [
      { label: "2024 Sales Record", value: "AED 70.3B" },
      { label: "Revenue Backlog", value: "AED 110B" },
      { label: "Prime Valuation", value: "7.5K AED/ft²" },
    ],
    details: [
      { label: "Entity", value: "Emaar Properties PJSC" },
      { label: "Strategy", value: "Integrated Master Planning" },
      { label: "Key Asset", value: "Burj Khalifa / Downtown" },
      { label: "Status", value: "National Architect" },
    ]
  },

  // --- 2. AJFILMS (REPLACING SLOUCH) ---
  {
    id: "ajfilms",
    name: "AJFILMS",
    tag: "VISUAL AMPLIFICATION",
    image: ajfilmsPoster1, // Uses the first poster as the hero image
    video: ajfilmsVideo,   // Video for hover preview on the main list
    description: "In the saturated music market, a song is only as good as its visibility. AJFilms specializes in turning audio into viral visual moments. The objective was to create high-frequency, high-engagement reels that convert casual scrollers into loyal listeners for newly released tracks.",
    contentBlocks: [
      { 
        type: "header", 
        content: "1. THE CHALLENGE: CUTTING THROUGH NOISE" 
      },
      { 
        type: "text", 
        content: "New releases often get lost in the algorithmic noise. Traditional music videos are too long for the TikTok/Reels generation. We needed to capture attention in the first 3 seconds. The goal was simple: attract more and more viewers towards the product—the newly released songs." 
      },
      { 
        type: "image", 
        src: ajfilmsPoster1, 
        caption: "FIG 01: THE ALBUM ARTWORK - VISUAL IDENTITY" 
      },
      { 
        type: "header", 
        content: "2. THE STRATEGY: ENGAGING REELS" 
      },
      { 
        type: "text", 
        content: "We focused on 'Visual Hooks' – syncing key beats of the song with dynamic, fast-paced edits. We didn't just showcase the song; we created a visual vibe that users wanted to share. By creating high-quality engaging reels, we turned passive scrolling into active listening." 
      },
      { 
        type: "video", 
        src: ajfilmsVideo, 
        caption: "FIG 02: THE VIRAL EDIT - SYNCED TO BEAT" 
      },
      { 
        type: "header", 
        content: "3. THE RESULT: TRACTION & STREAMS" 
      },
      { 
        type: "text", 
        content: "The reels generated massive traction, driving traffic to streaming platforms. The visual engagement directly correlated with a spike in streams. We successfully helped the artists generate significant traction through visual storytelling." 
      },
      { 
        type: "image", 
        src: ajfilmsPoster2, 
        caption: "FIG 03: RELEASED ALBUM - CAMPAIGN SUCCESS" 
      }
    ],
    metrics: [
      { label: "Views Generated", value: "1M+" },
      { label: "Stream Lift", value: "+40%" }, 
      { label: "Strategy", value: "Visual Sync" },
    ],
    details: [
      { label: "Client", value: "AJFilms" },
      { label: "Sector", value: "Music Marketing" },
      { label: "Format", value: "Short-Form Video" },
      { label: "Outcome", value: "Viral Growth" },
    ]
  },

  // --- 3. KNIGHT KAVALIER ---
  {
    id: "knight-kavalier",
    name: "KNIGHT KAVALIER",
    tag: "THE ARCHITECTURE OF SLEEP",
    image: knightHeroImg, 
    video: knightHerovid,
    description: "The bedding industry is traditionally dormant, relying on static metrics like 'thread counts' that consumers don't understand. Knight Kavalier needed to wake it up. The challenge was to bridge the gap between high-end luxury ('Recline in Heaven') and mass-market cultural relevance. We needed to prove that a bedsheet could be both an aspirational asset and a viral moment.",
    contentBlocks: [
      { type: "header", content: "1. THE CONTEXT: THE SLEEP RECESSION" },
      { type: "image", src: knightRealImg, caption: "FIG 00: MARKET OUTLOOK!" },
      { type: "text", content: "For decades, bedding marketing has been a race to the bottom, obsessed with technical specifications like GSM and price-per-meter. The market was asleep, selling commodities rather than experiences. Our analysis showed that while the 'Wellness Economy' was booming (supplements, gym wear), the 'Sleep Economy' was lagging. Knight Kavalier's mandate was to break this apathy. We didn't want to sell 'bedding'; we wanted to sell 'Ascension'." },
      { type: "header", content: "2. STRATEGY A: SURREALIST POSITIONING" },
      { type: "image", src: knightHeroImg, caption: "FIG 01: VISUAL STRATEGY - 'RECLINE IN HEAVEN'" },
      { type: "text", content: "The 'Recline in Heaven' campaign was our answer to the visual noise of e-commerce. While competitors shot tight close-ups of fabric textures in studio lighting, we took the product to the sky. By utilizing 3D motion design, we detached the product from the mundane utility of 'furniture' and attached it to the concept of 'ethereal comfort'. We visualized the feeling, not the fabric." },
      { type: "header", content: "3. STRATEGY B: VELOCITY & CULTURE" },
      { type: "text", content: "High-concept branding often lacks daily relevance. To counter this, we built a 'Newsroom' engine. Luxury usually moves slow; we moved fast. When the Cricket World Cup took over the nation's feed, we executed high-speed trend-jacking. We didn't just post a generic 'Good Luck' graphic. We integrated the product narrative into the cultural moment. 'The only thing smoother than our bedsheets...' became the hook that connected a luxury product to a mass-market event." },
      { type: "image", src: knightViralImg, caption: "FIG 02: TREND-JACKING - 'CHAMPIONS'" },
      { type: "header", content: "4. STRATEGY C: DEMYSTIFYING QUALITY" },
      { type: "text", content: "Finally, we had to address the skepticism of the modern buyer. The term 'luxury' has been diluted by dropshipping brands. To regain trust, we launched an educational vertical: 'What makes a quality bedsheet?' We stripped away the marketing fluff and used raw, split-screen comparisons to visually demonstrate the difference between our Satin/Percale weaves and the cheap synthetics flooding the market. We respected the customer's intelligence, and they rewarded us with loyalty." },
      { type: "image", src: knightEduImg, caption: "FIG 03: THE EDUCATIONAL VERTICAL" }
    ],
    metrics: [
      { label: "Ad Recall", value: "+400%" },
      { label: "Viral Reach", value: "12M+" },
      { label: "Strategy", value: "Surrealism x Trends" },
    ],
    details: [
      { label: "Client", value: "Knight Kavalier" },
      { label: "Sector", value: "Luxury Home" },
      { label: "Tactics", value: "Trend-Jacking" },
      { label: "Status", value: "Viral Success" },
    ]
  },

  // --- 4. AMUL ---
  {
    id: "amul",
    name: "AMUL",
    tag: "THE INFINITE CAMPAIGN",
    image: amulHeroImg,
    video: amulHeroVid,
    description: "Commodities rot; narratives endure. In 1966, the market was dominated by 'polite' branding (Polson). Amul needed to break the noise. The realization was sharp: 'Butter is boring, but current events are viral.' The objective was to decouple the mascot from the product and couple her to the cultural zeitgeist.",
    contentBlocks: [
      { type: "header", content: "1. THE ORIGIN (1966): THE BUTTER WARS" },
      { type: "text", content: "In the post-independence era of the 1960s, the Indian dairy market was stifled by a monopoly. Polson, a colonial-era brand, dominated the shelves with a brand identity that was polite, proper, and distinctly British. Amul, a cooperative owned by farmers, could not outspend Polson on distribution. They had to outsmart them on identity. The agency, daCunha Communications, realized that trying to sell 'creaminess' was a race to the bottom. They needed a voice that was mischievous, local, and unapologetically Indian. They created the 'Amul Girl'—a direct antithesis to the polished Polson girl." },
      { type: "image", src: amulConflictImg, caption: "FIG 01: POLITE POLSON VS. MISCHIEVOUS AMUL" },
      { type: "text", content: "This visual conflict was the first step. Polson represented the old guard; Amul represented the emerging, chaotic, and vibrant voice of independent India." },
      { type: "image", src: amulOriginImg, caption: "FIG 02: CREATED IN 1966 TO BEAT THE GIANT" },
      { type: "header", content: "2. STRATEGIC INSIGHT: NEWSJACKING" },
      { type: "text", content: "The genius of the campaign lay in its operational model, which remains revolutionary even by 2025 standards. The agency realized that nobody wakes up thinking about butter, but everyone wakes up thinking about the news. They engineered a 'Real-Time Marketing' engine decades before social media existed. The strategy, known as 'Topicality', relied on speed. The agency famously secured a mandate where they did not need client approval for the ads. If a political scandal broke on Monday morning, the Amul billboard mocking it was up by Tuesday. This velocity made the brand feel like a living, breathing participant in society." },
      { type: "image", src: amulViralImg, caption: "FIG 03: BUTTER IS BORING. EVENTS ARE VIRAL." },
      { type: "header", content: "3. THE EXECUTION: THE SOCIAL OBSERVER" },
      { type: "text", content: "Whenever India talked about something—films, politics, cricket, or corruption—she spoke first. She was not selling a product; she was offering a commentary. This built a psychological habit: when a major event happened, people looked to the Amul billboard to see 'her take' on it. From the Emergency of 1975 to the Cricket World Cup wins of 2011 and 2024, the campaign created a visual chronicle of modern Indian history. It effectively decoupled the brand equity from the commodity itself." },
      { type: "image", src: amulCollageImg, caption: "FIG 04: A CHRONICLE OF MODERN INDIA" },
      { type: "header", content: "4. THE LEGACY: TRUST COMPOUNDING" },
      { type: "text", content: "Most brands change their positioning every 5 years to stay 'fresh'. Amul has held its ground for 58 years. This consistency has created a 'Lindy Effect' of trust. Today, the Amul Girl is not just a mascot; she is a cultural icon who transcends the dairy aisle. She is 6 years old, yet has 58 years of experience building unshakeable, intergenerational trust. In a world of fleeting digital trends, she is the longest-running outdoor advertising campaign in the world—a Guinness Record holder." },
      { type: "image", src: amulLegacyImg, caption: "FIG 05: 58 YEARS OF NEVER BREAKING CHARACTER" }
    ],
    metrics: [
      { label: "Status", value: "Guinness Record" },
      { label: "Run Time", value: "58+ Years" },
      { label: "Asset", value: "Unshakeable Trust" },
    ],
    details: [
      { label: "Brand", value: "Amul Co-op" },
      { label: "Agency", value: "daCunha Comms" },
      { label: "Strategy", value: "Topical / Newsjacking" },
      { label: "Status", value: "Cultural Icon" },
    ]
  },
];