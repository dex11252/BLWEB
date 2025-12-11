// src/components/blogData.ts

import blogMistake from "@/assets/blog-mistake.jpg";
import blogScale from "@/assets/blog-scale.jpg";

import blogTruth from "@/assets/perception.png";
import blogAlgorithmic from "@/assets/blog-algorithmic.jpg";
import ViralE from "@/assets/viral-eng.png";

// --- NEW IMAGES FOR BLOG 1 ---
// Make sure you saved the images from the instructions above!
import scaleBlindnessImg from "@/assets/scale-blindness.png";
import truthObjectImg from "@/assets/truth-object.png";


export type BlogBlock = 
  | { type: "header"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "highlight"; text: string }
  | { type: "list"; items: string[] }
  // Adding a new block type for images inside the blog content
  | { type: "image"; src: string; caption: string };

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  classification: string;
  contentBlocks: BlogBlock[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "001",
    title: "THE $5 MILLION MISTAKE",
    category: "PSYCHOLOGY",
    date: "2024.12.01",
    image: blogMistake, 
    classification: "CLASSIFIED",
    contentBlocks: [
      { type: "header", text: "THE GLITCH: SCALE BLINDNESS" },
      { type: "paragraph", text: "There is a glitch in the human brain called 'Scale Blindness.' It is the most expensive mistake hiding in your camera roll right now." },
      { type: "highlight", text: "On Instagram, a 500 sq. ft. studio apartment and a 20,000 sq. ft. mega-mansion occupy the exact same amount of physical space on your screen (about 3 inches)." },
      
      // --- NEW IMAGE 1: SCALE BLINDNESS ---
      { 
        type: "image", 
        src: scaleBlindnessImg, 
        caption: "FIG 1: Without context, the brain cannot distinguish magnitude."
      },

      { type: "header", text: "THE COST OF CONTEXT" },
      { type: "paragraph", text: "Without context, your brain defaults to 'Average.' It assumes the luxury villa is just a normal room. It assumes the high-ticket service is just a commodity. It assumes the brand is small. You are losing millions in perceived value simply because you didn’t provide a reference point." },

      { type: "header", text: "THE SOLUTION: THE 'TRUTH OBJECT'" },
      { type: "paragraph", text: "In architecture, we insert a human (1.8m tall) into the frame. The moment the eye sees the person, the brain instantly runs the trigonometry: 'If he is that small... then this room must be a Palace.' Suddenly, the 'Empty Space' becomes 'Grandeur.' The price tag justifies itself." },
      
      // --- NEW IMAGE 2: TRUTH OBJECT ---
      { 
        type: "image", 
        src: truthObjectImg, 
        caption: "FIG 2: The 'Truth Object' (the person) instantly reveals the scale."
      },

      { type: "header", text: "ANCHORING VALUE" },
      { type: "paragraph", text: "This rule doesn’t just apply to buildings. It applies to Value. If you don’t anchor your brand against something 'Normal,' clients won’t understand why you are 'Premium.'" },
      { type: "list", items: [
        "In Real Estate: Anchor the volume.",
        "In Tech: Anchor the speed.",
        "In Consulting: Anchor the ROI."
      ]},
      { type: "highlight", text: "Don’t let the screen shrink your value. We help ambitious brands translate their magnitude into visuals. Whether you build skyscrapers or software, we build the infrastructure that sells it." }
    ]
  },
  {
    id: "002",
    title: "SCALE IS CURRENCY",
    category: "GROWTH",
    date: "2024.11.15",
    image: blogScale,
    classification: "RESTRICTED",
    contentBlocks: [
      { type: "header", text: "THE PREMISE" },
      { type: "paragraph", text: "There is a romanticized notion in the startup world that 'small is beautiful.' We are told to stay boutique, stay agile. In the modern economy, this is a lie. Size is not just a metric of vanity; it is a defensive moat. Small players get eaten. Mid-sized players get squeezed. Giants set the rules." },
      
      { type: "header", text: "THE MECHANIC: BUYING THE AIR" },
      { type: "paragraph", text: "When pitching a large-scale vision, you are not selling the current reality. You are selling the magnitude of the future. As the adage goes: 'Clients don't buy the floor. They buy the air above it.'" },
      { type: "highlight", text: "If you don't show the scale, you can't charge for the magnitude. You must project an image of inevitability." },

      { type: "header", text: "DATA DENSITY AS A WEAPON" },
      { type: "paragraph", text: "Why does scale matter? Data Density. If you have 1,000 users, you have a puddle of data. If you have 1,000,000 users, you have an ocean. This ocean allows you to train algorithms and predict behavior with a precision smaller competitors cannot match." },
      { type: "header", text: "THE STRATEGY: UBIQUITY" },
      { type: "paragraph", text: "Do not optimize for profit in the early stages; optimize for ubiquity. Capture the 'Default Status.' You want to be the noun and the verb. You 'Google' it. You 'Uber' there. Once you achieve default status, the market does your advertising for you." }
    ]
  },
  {
    id: "003",
    title: "ALGORITHMIC STORYTELLING",
    category: "CONTENT",
    date: "2024.11.02",
    image: blogAlgorithmic,
    classification: "PUBLIC",
    contentBlocks: [
      { type: "header", text: "THE DEATH OF THE FOLLOWER COUNT" },
      { type: "paragraph", text: "For the first decade of social media (2010–2020), the dominant mechanism was the 'Social Graph.' If you followed someone, you saw their posts. The game was simple: Accumulate followers. That era is dead. We now live in the era of the 'Interest Graph.'" },
      { type: "highlight", text: "The algorithm (TikTok, Reels, X) does not care who you follow. It cares what you watch. There is no tenure in the algorithmic age; you have to re-earn attention every single day." },

      { type: "header", text: "THE TACTIC: RETENTION ENGINEERING" },
      { type: "paragraph", text: "To win in this environment, you must stop acting like a 'Creator' and start thinking like an 'Editor.' We developed a framework called 'Algorithmic Storytelling' that prioritizes optical retention above narrative arc." },
      { type: "list", items: [
        "The Hook (0-3s): Visual disruption is key. Never start with an intro. Start in the middle of the action.",
        "The Open Loop (3-15s): Create a 'Knowledge Gap.' Ask a question the brain needs to answer.",
        "Visual Pacing: The modern brain requires a 'State Change' every 3-5 seconds (B-roll, text overlay, zoom).",
        "The Payoff: Deliver the value and end instantly. No 'Like and Subscribe' outros. They kill retention."
      ]},
      { type: "highlight", text: "Content is no longer art; it is a battle for optical retention. If you bore them for one second, they scroll. And if they scroll, you die." }
    ]
  },
  {
    id: "004",
    title: "THE PERCEPTION PLAYBOOK",
    category: "BRANDING",
    date: "2024.10.20",
    image: blogTruth, 
    classification: "CLASSIFIED",
    contentBlocks: [
      { type: "header", text: "THE PREMISE: VALUE IS HALLUCINATED" },
      { type: "paragraph", text: "There is no such thing as objective value. Why does a Rolex cost $10,000 and a Casio cost $20? They both tell time. The difference is entirely hallucinated. It is a construct of 'Perception Engineering.'" },
      { type: "highlight", text: "If you look expensive, you can charge expensive prices. If you look cheap, you will fight a war on margins until you die." },

      { type: "header", text: "THE MECHANIC: VOID DESIGN" },
      { type: "paragraph", text: "Cheap brands scream. They fill every pixel with text, offers, and buttons. They are terrified of silence. Luxury brands whisper. They utilize 'Void Design'—massive amounts of negative space." },
      { type: "paragraph", text: "Look at the image above. It looks empty, but it costs millions. The emptiness signals confidence. It says, 'The product is so good, it stands alone.' We audit websites and remove 50% of the elements to double the perceived value." },

      { type: "header", text: "FRICTION AS A FEATURE" },
      { type: "paragraph", text: "Convenience is for commodities. Exclusivity requires friction. If you can buy it instantly on Amazon, it's a utility. If you have to 'Request an Invite,' it's an asset. We advise clients to add steps to their onboarding. 'Apply to work with us' signals higher status than 'Hire us.'" }
    ]
  },
  {
    id: "005",
    title: "VIRAL ENGINEERING 101",
    category: "VIRAL",
    date: "2024.10.08",
    image: ViralE,
    classification: "RESTRICTED",
    contentBlocks: [
      { type: "header", text: "THE MYTH: 'VIRALITY IS LUCK'" },
      { type: "paragraph", text: "Ask a novice why a video went viral, and they will say 'Luck' or 'The Algorithm.' Ask a pro, and they will show you the spreadsheet. Virality is not magic; it is engineering. It is a sociological formula that can be replicated." },
      
      { type: "header", text: "THE MECHANIC: HIGH AROUSAL EMOTIONS" },
      { type: "paragraph", text: "Content spreads only when it triggers a state of 'High Physiological Arousal.' Contentment doesn't share. You must hit specific buttons:" },
      { type: "list", items: [
        "Awe/Wonder: 'I can't believe this exists.' (SpaceX landings)",
        "Anger/Anxiety: 'I can't believe they said this.' (Political takes)",
        "Ego/Identity: 'This is so ME.' (Spotify Wrapped)"
      ]},

      { type: "header", text: "THE UTILITY FACTOR: SOCIAL CURRENCY" },
      { type: "highlight", text: "People do not share content to help you; they share content to help themselves. Every share is an act of identity signaling." },
      { type: "paragraph", text: "When someone shares a smart article, they are saying 'Look how smart I am.' Your content must provide the user with Social Currency. Stop trying to be 'nice.' Nice doesn't spread. Be amazing, be infuriating, or be hilarious." }
    ]
  }
];