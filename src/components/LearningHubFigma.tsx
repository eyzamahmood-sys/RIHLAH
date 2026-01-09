import { useLanguage } from "../contexts/LanguageContext";
import svgPaths from "../imports/svg-2olhmbuyj6";
import svgPathsCard from "../imports/svg-amlnr9e7o2";
import imgJourneyMap from "figma:asset/151a8eeae43dcb42aeacfb1ba65668d1a47bd88e.png";
import imgDuaLibrary from "figma:asset/7766c8e280f3367e8b8f5b0f38d96168bdfd7a40.png";
import imgManasik from "figma:asset/f2ab1a3fe463fef07acc55c3c605ca305cca04f3.png";
import imgHistoricalFigures from "figma:asset/c7184ebcf4793640d61a957819d879b32355e1b1.png";

interface LearningHubFigmaProps {
  onNavigate: (view: string) => void;
}

// Following the exact Figma design from New-4073-827.tsx
export function LearningHubFigma({ onNavigate }: LearningHubFigmaProps) {
  const { t } = useLanguage();

  const learningCards = [
    {
      id: "learn-site",
      title: "Journey Map",
      description: "Interactive map of Kaaba, Masjid al-Haram, and other sacred locations",
      badge: "Sacred Places",
      image: imgJourneyMap,
      gradient: "from-[#8b7fd3] to-[#6b5fbf]",
      bgColor: "#35315a",
      svgPaths: svgPathsCard,
      icon: (
        <svg viewBox="0 0 28 28" fill="none" className="w-full h-full">
          <path d={svgPathsCard.pf1e0580} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
          <path d={svgPathsCard.p3d0b9200} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
        </svg>
      ),
      arrowPath: svgPathsCard.p108f6fc0
    },
    {
      id: "dua-library",
      title: "Dua Library",
      description: "Essential duas from Quran & Hadith with Arabic, transliteration, and translation",
      badge: "Authentic",
      image: imgDuaLibrary,
      gradient: "from-[#f4a460] to-[#e07b39]",
      bgColor: "#702e00",
      icon: (
        <svg viewBox="0 0 28 28" fill="none">
          <path d="M13.9957 8.16416V24.4925" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
          <path d={svgPaths.p5a4d80} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
        </svg>
      ),
      arrowPath: svgPaths.p108f6fc0
    },
    {
      id: "manasik",
      title: "Manasik Guide",
      description: "Step-by-step guide for performing Umrah rituals: Ihram, Tawaf, Sa'i, Halq",
      badge: "Interactive",
      image: imgManasik,
      gradient: "from-[#d4af37] to-[#c19a6b]",
      bgColor: "#775b00",
      icon: (
        <svg viewBox="0 0 28 28" fill="none">
          <path d={svgPaths.p27d4c000} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
          <path d={svgPaths.p7407e00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
        </svg>
      ),
      arrowPath: svgPaths.p108f6fc0
    },
    {
      id: "rihlah-heroes",
      title: "Historical Figures Profile",
      description: "Prophets Ibrahim & Siti Hajar: Their stories and connection to the rituals",
      badge: "Inspiring",
      image: imgHistoricalFigures,
      gradient: "from-[#7fb8c9] to-[#5f98a9]",
      bgColor: "#2d434a",
      icon: (
        <svg viewBox="0 0 28 28" fill="none">
          <path d={svgPaths.p2ad73f00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
          <path d={svgPaths.p221fb000} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
          <path d={svgPaths.p29bbe000} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33262" />
        </svg>
      ),
      arrowPath: svgPaths.p108f6fc0
    }
  ];

  return (
    <div className="relative w-full min-h-screen bg-[#F5EFE6] dark:bg-[#1a2838]">
      {/* Background gradient layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5EFE6] via-[#E8DCC8] to-[#D4C4A8] dark:from-[#2e3c46] dark:via-[#1a2838] dark:to-[#1a1410]" />
      
      {/* Hero Header */}
      <div className="relative h-[287.996px] overflow-clip rounded-bl-[48px] rounded-br-[48px]">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#8B7355] via-[#A67C52] to-[#C19A6B] dark:from-[#0f1c2e] dark:via-[#1a2840] dark:to-[#243548]" />
        
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <svg className="block w-full h-[192px] absolute top-[96px] left-0" viewBox="0 0 394 192" fill="none" preserveAspectRatio="none">
            <g opacity="0.1">
              <path d={svgPaths.p2dc834c0} stroke="white" strokeOpacity="0.2" strokeWidth="3.36808" strokeDasharray="11.23 5.61" />
            </g>
          </svg>
        </div>

        {/* Golden particles */}
        <div className="absolute inset-0">
          {[
            { left: '37.25%', top: '20.7%', opacity: 0.415 },
            { left: '81.4%', top: '43.8%', opacity: 0.344 },
            { left: '17.1%', top: '45.5%', opacity: 0.398 },
            { left: '75.4%', top: '49.4%', opacity: 0.437 },
            { left: '24.8%', top: '41.2%', opacity: 0.48 },
            { left: '18.7%', top: '65.1%', opacity: 0.632 },
            { left: '41.5%', top: '37.2%', opacity: 0.37 },
            { left: '82.7%', top: '48.5%', opacity: 0.67 }
          ].map((particle, i) => (
            <div
              key={i}
              className="absolute w-[3.997px] h-[3.997px] bg-[#d4af37] rounded-full"
              style={{ left: particle.left, top: particle.top, opacity: particle.opacity }}
            />
          ))}
        </div>

        {/* Decorative compass icon (top right) */}
        <div className="absolute left-[301.9px] top-[32px] w-[59.991px] h-[83.909px] opacity-10">
          <svg viewBox="0 0 72 72" fill="none" className="w-full h-full">
            <path d={svgPaths.p15112c00} stroke="white" strokeOpacity="0.2" strokeWidth="1.39848" />
            <path d={svgPaths.p351cb080} fill="white" fillOpacity="0.2" />
            <path d={svgPaths.p1392a280} fill="white" fillOpacity="0.2" />
            <path d={svgPaths.p17c25f80} fill="white" fillOpacity="0.2" />
            <path d={svgPaths.p14e77200} fill="white" fillOpacity="0.2" />
          </svg>
        </div>

        {/* Decorative mosque minarets (left side) */}
        <div className="absolute left-[23.99px] top-[156px] w-[79.999px] h-[99.996px] opacity-[0.15]">
          <svg viewBox="0 0 80 100" fill="none" className="w-full h-full">
            <path d={svgPaths.p2f0ff080} fill="white" opacity="0.6" />
            <path d={svgPaths.p237e7500} fill="white" opacity="0.8" />
            <path d={svgPaths.p39d42980} fill="white" opacity="0.5" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center pt-[48px] px-6">
          {/* Icon */}
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37] to-[#c19a6b] rounded-[24px] blur-2xl opacity-50" />
            <div className="relative w-[79.999px] h-[79.999px] bg-gradient-to-b from-[#d4af37] to-[#c19a6b] rounded-[24px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] flex items-center justify-center">
              <svg viewBox="0 0 40 40" fill="none" className="w-[39.994px] h-[39.994px]">
                <path d="M19.997 11.6649V34.9947" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33283" />
                <path d={svgPaths.p5238280} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33283" />
              </svg>
            </div>
          </div>

          {/* Badge */}
          <div className="mb-3">
            <div className="h-[21.388px] bg-[rgba(212,175,55,0.2)] border-[0.701px] border-[rgba(212,175,55,0.3)] rounded-[22px] px-[8.701px] py-[2.701px] flex items-center justify-center backdrop-blur-xl">
              <p className="font-medium text-[#d4af37] text-[12px] leading-[16px]">4 Main Sections</p>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-white text-[30px] leading-[36px] tracking-[0.3955px] mb-2">
            Learning Hub
          </h1>

          {/* Description */}
          <p className="text-[rgba(255,255,255,0.8)] text-[14px] leading-[20px] tracking-[-0.1504px] text-center max-w-[325px]">
            Comprehensive spiritual education for your sacred journey
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="relative px-6 space-y-6 mt-8 pb-24">
        {learningCards.map((card, index) => (
          <div
            key={card.id}
            className="overflow-clip rounded-[32px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] cursor-pointer hover:scale-[1.02] transition-transform active:scale-[0.98]"
            style={{ 
              backgroundColor: card.bgColor
            }}
            onClick={() => onNavigate(card.id)}
          >
            {/* Image section */}
            <div className="relative h-[191.997px] overflow-clip">
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-b ${card.gradient} opacity-80`} />

              {/* Radial gradient pattern */}
              <div 
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `radial-gradient(circle at center, white 2.89%, rgba(191,191,191,0.75) 2.17%, rgba(128,128,128,0.5) 1.45%, rgba(64,64,64,0.25) 0.72%, rgba(0,0,0,0) 0%)`
                }}
              />

              {/* Badge */}
              <div className="absolute top-[18.91px] right-4">
                <div className="h-[21.388px] bg-[rgba(255,255,255,0.2)] border-[0.701px] border-[rgba(255,255,255,0.3)] rounded-[22px] overflow-clip px-[8.7px] py-[2.69px]">
                  <p className="font-medium text-white text-[12px] leading-[16px]">{card.badge}</p>
                </div>
              </div>

              {/* Icon */}
              <div className="absolute left-4 top-4">
                <div className="w-[55.994px] h-[55.994px] bg-[rgba(255,255,255,0.2)] border-[0.701px] border-[rgba(255,255,255,0.3)] rounded-[16px] flex items-center justify-center">
                  <div className="w-[27.991px] h-[27.991px]">
                    {card.icon}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="px-6 pt-6 pb-6">
              <h3 className="text-[#e8dcc8] text-[20px] leading-[28px] tracking-[-0.4492px] mb-2">
                {card.title}
              </h3>
              <p className="text-[#a89176] text-[14px] leading-[20px] tracking-[-0.1504px] mb-2">
                {card.description}
              </p>
              <div className="flex items-center gap-2">
                <p className="text-[#d4af37] text-[14px] leading-[20px] tracking-[-0.1504px]">Explore</p>
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                  <path d="M3.33329 7.99989H12.6665" stroke="#D4AF37" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33331" />
                  <path d={card.arrowPath} stroke="#D4AF37" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33331" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}