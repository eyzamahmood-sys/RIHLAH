import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { 
  MapPin, 
  BookOpen, 
  CheckSquare, 
  History,
  ArrowRight
} from "lucide-react";
import { BackgroundScene } from "./illustrations/BackgroundScene";
import { useLanguage } from "../contexts/LanguageContext";
import imgJourneyMap from "figma:asset/151a8eeae43dcb42aeacfb1ba65668d1a47bd88e.png";
import imgDuaLibrary from "figma:asset/7766c8e280f3367e8b8f5b0f38d96168bdfd7a40.png";
import imgManasik from "figma:asset/f2ab1a3fe463fef07acc55c3c605ca305cca04f3.png";
import imgHistoricalFigures from "figma:asset/c7184ebcf4793640d61a957819d879b32355e1b1.png";

interface LearningHubProps {
  onNavigate: (view: string) => void;
}

export function LearningHub({ onNavigate }: LearningHubProps) {
  const { t } = useLanguage();

  const learningModules = [
    {
      id: "learn-site",
      title: "Journey Map",
      description: "Interactive map of Kaaba, Masjid al-Haram, and other sacred locations",
      icon: MapPin,
      gradient: "from-[#8b7fd3] to-[#6b5fbf]",
      bgColor: "bg-[#35315a]",
      image: imgJourneyMap,
      badge: "Sacred Places",
      color: "#8B7FD3"
    },
    {
      id: "dua-library",
      title: "Dua Library",
      description: "Essential duas from Quran & Hadith with Arabic, transliteration, and translation",
      icon: BookOpen,
      gradient: "from-[#f4a460] to-[#e07b39]",
      bgColor: "bg-[#702e00]",
      image: imgDuaLibrary,
      badge: "Authentic",
      color: "#F4A460"
    },
    {
      id: "manasik",
      title: "Manasik Guide",
      description: "Step-by-step guide for performing Umrah rituals: Ihram, Tawaf, Sa'i, Halq",
      icon: CheckSquare,
      gradient: "from-[#d4af37] to-[#c19a6b]",
      bgColor: "bg-[#775b00]",
      image: imgManasik,
      badge: "Interactive",
      color: "#D4AF37"
    },
    {
      id: "rihlah-heroes",
      title: "Historical Figures Profile",
      description: "Prophets Ibrahim & Siti Hajar: Their stories and connection to the rituals",
      icon: History,
      gradient: "from-[#7fb8c9] to-[#5f98a9]",
      bgColor: "#456274",
      badge: "Inspiring",
      image: "https://images.unsplash.com/photo-1700981757030-56a3dc656329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW1wbGUlMjBhbmNpZW50JTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2MzUzMjk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      color: "#D4AF37"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2e3c46] via-[#1a2838] to-[#1a1410] pb-24 relative overflow-hidden">
      {/* Illustrative Hero Header */}
      <div className="relative h-[288px] overflow-hidden rounded-b-[48px]">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1c2e] via-[#1a2840] to-[#243548]" />
        
        {/* Background decorative elements */}
        <BackgroundScene variant="journey" className="absolute inset-0 text-white/20" />

        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => {
            const positions = [
              { left: '37.25%', top: '20.7%', opacity: 0.415 },
              { left: '81.4%', top: '43.8%', opacity: 0.344 },
              { left: '17.1%', top: '45.5%', opacity: 0.398 },
              { left: '75.4%', top: '49.4%', opacity: 0.437 },
              { left: '24.8%', top: '41.2%', opacity: 0.48 },
              { left: '18.7%', top: '65.1%', opacity: 0.632 },
              { left: '41.5%', top: '37.2%', opacity: 0.37 },
              { left: '82.7%', top: '48.5%', opacity: 0.67 }
            ];
            return (
              <div
                key={`particle-${i}`}
                className="absolute w-1 h-1 bg-[#d4af37] rounded-full"
                style={{
                  left: positions[i].left,
                  top: positions[i].top,
                  opacity: positions[i].opacity
                }}
              />
            );
          })}
        </div>

        {/* Content */}
        <div className="relative z-10 px-6 pt-12 flex flex-col items-center text-center">
          {/* Icon container */}
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-gradient-to-b from-[#d4af37] to-[#c19a6b] rounded-[24px] blur-2xl opacity-50" />
            <div className="relative w-20 h-20 rounded-[24px] bg-gradient-to-b from-[#d4af37] to-[#c19a6b] flex items-center justify-center shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]">
              <BookOpen className="w-10 h-10 text-white" strokeWidth={2} />
            </div>
          </div>

          {/* Badge */}
          <div className="flex items-center gap-2 mb-3">
            <Badge className="bg-[rgba(212,175,55,0.2)] text-[#d4af37] border border-[rgba(212,175,55,0.3)] backdrop-blur-sm px-[8.7px] py-[2.7px] h-[21.4px] text-[12px]">
              4 Main Sections
            </Badge>
          </div>

          <h1 className="text-white text-[30px] leading-[36px] mb-2 tracking-[0.4px]">Learning Hub</h1>
          <p className="text-[rgba(255,255,255,0.8)] text-[14px] leading-[20px] max-w-[325px] tracking-[-0.15px]">
            Comprehensive spiritual education for your sacred journey
          </p>
        </div>
      </div>

      {/* Learning Modules */}
      <div className="px-6 mt-8 space-y-6">
        {learningModules.map((module, index) => {
          const Icon = module.icon;
          return (
            <Card
              key={module.id}
              className={`p-0 cursor-pointer hover:shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] ${module.bgColor} border-none shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] rounded-[32px] overflow-hidden group animate-slide-up`}
              onClick={() => onNavigate(module.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col">
                {/* Image Section */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={module.image}
                    alt={module.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-b ${module.gradient} opacity-80 group-hover:opacity-70 transition-opacity`} />

                  {/* Decorative radial gradient pattern */}
                  <div 
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `radial-gradient(circle at center, white 2.89%, rgba(191,191,191,0.75) 2.17%, rgba(128,128,128,0.5) 1.45%, rgba(64,64,64,0.25) 0.72%, rgba(0,0,0,0) 0%)`
                    }}
                  />

                  {/* Badge */}
                  <div className="absolute top-[18.9px] right-4">
                    <Badge className="bg-[rgba(255,255,255,0.2)] backdrop-blur-md text-white border border-[rgba(255,255,255,0.3)] px-[8.7px] py-[2.7px] h-[21.4px] text-[12px]">
                      {module.badge}
                    </Badge>
                  </div>

                  {/* Icon */}
                  <div className="absolute top-4 left-4">
                    <div className="w-14 h-14 rounded-[16px] bg-[rgba(255,255,255,0.2)] backdrop-blur-md border border-[rgba(255,255,255,0.3)] flex items-center justify-center">
                      <Icon className="w-7 h-7 text-white" strokeWidth={2} />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="px-6 pt-6 pb-6 relative">
                  <h3 className="text-[#e8dcc8] text-[20px] leading-[28px] mb-2 tracking-[-0.45px]">{module.title}</h3>
                  <p className="text-[#a89176] text-[14px] leading-[20px] tracking-[-0.15px] mb-2">{module.description}</p>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-[#d4af37] text-[14px] leading-[20px] tracking-[-0.15px]">Explore</span>
                    <ArrowRight className="w-4 h-4 text-[#d4af37]" strokeWidth={1.33} />
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}