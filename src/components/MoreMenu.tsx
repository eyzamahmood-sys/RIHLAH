import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { 
  Settings, User, Bell, Heart, Shield, HelpCircle, LogOut, ChevronRight, 
  Moon, Sun, Star, Leaf, BookHeart, MapPin, Book, Users, MessageCircle,
  Camera, Map, Lightbulb, History, Compass
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { LanguageSelector } from "./LanguageSelector";
import { useLanguage } from "../contexts/LanguageContext";
import { useTheme } from "../contexts/ThemeContext";
import { Switch } from "./ui/switch";
import { BackgroundScene } from "./illustrations/BackgroundScene";
import profileImage from "figma:asset/9a60b8f394d6197b07eedb1c96ca024c024ccdad.png";

interface MoreMenuProps {
  onNavigate: (view: string) => void;
}

export function MoreMenu({ onNavigate }: MoreMenuProps) {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const menuSections = [
    {
      title: "My Journey",
      items: [
        { icon: Leaf, label: "Amanah Footprint Tracker", action: "footprint", description: "Track your environmental impact", color: "#6FB98F" },
        { icon: BookHeart, label: "Journey Locket", action: "journey-keeper", description: "Visual memories & reflections", color: "#D4AF37" },
      ],
    },
    {
      title: "Learning & Guidance",
      items: [
        { icon: Book, label: "Manasik Guide", action: "manasik", description: "Interactive ritual instructions", color: "#F4A460" },
        { icon: MessageCircle, label: "AI Buddy", action: "ai-buddy", description: "Q&A from Quran & Hadith", color: "#8B7FD3" },
        { icon: BookHeart, label: "Dua Library", action: "dua-library", description: "Essential prayers & supplications", color: "#7FB8C9" },
        { icon: Map, label: "Visual Map", action: "visual-map", description: "Sacred sites visualization", color: "#E07B39" },
        { icon: Lightbulb, label: "Learn Your Site", action: "learn-site", description: "Location-based learning", color: "#5FB87C" },
        { icon: History, label: "Historical Figures", action: "historical-figures", description: "Prophets & Islamic history", color: "#C19A6B" },
      ],
    },
    {
      title: "AR Features",
      items: [
        { icon: Camera, label: "AR Location Guide", action: "ar-guide", description: "Live visual ritual guidance", color: "#8B7FD3" },
        { icon: Compass, label: "AR Navigation", action: "ar-navigation", description: "Navigate crowded sites", color: "#D4AF37" },
      ],
    },
    {
      title: "Community",
      items: [
        { icon: Users, label: "Group Tracking", action: "group", description: "Live location sharing", color: "#6FB98F" },
        { icon: MessageCircle, label: "Community Hub", action: "community", description: "Connect with fellow pilgrims", color: "#7FB8C9" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5E8D8] via-[#EFE8DC] to-background dark:from-[#0A1628] dark:via-[#1A2838] dark:to-background pb-24 relative overflow-hidden">
      {/* Illustrative Hero Header */}
      <div className="relative h-80 overflow-hidden rounded-b-[3rem]">
        {/* Gradient background - theme aware */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4E4C8] via-[#E8D9C0] to-[#DCC9AC] dark:from-[#0F1C2E] dark:via-[#1A2840] dark:to-[#243548]" />
        
        {/* Illustrated Background Scene */}
        <BackgroundScene variant="night" className="text-white/20" />

        {/* Floating particles - Dark mode */}
        <div className="absolute inset-0 hidden dark:block">
          {[...Array(8)].map((_, i) => (
            <div
              key={`dark-particle-${i}`}
              className="absolute w-1 h-1 bg-[#D4AF37] rounded-full animate-float-slow"
              style={{
                top: `${20 + Math.random() * 60}%`,
                left: `${10 + Math.random() * 80}%`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: 0.3 + Math.random() * 0.4
              }}
            />
          ))}
        </div>

        {/* Floating particles - Light mode */}
        <div className="absolute inset-0 dark:hidden">
          {[...Array(35)].map((_, i) => {
            const colors = ['#FFFFFF', '#FFD700', '#F4D03F', '#E6B800'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            const size = Math.random() > 0.7 ? 'w-2 h-2' : 'w-1.5 h-1.5';
            return (
              <div
                key={`light-particle-${i}`}
                className={`absolute ${size} rounded-full animate-float-slow`}
                style={{
                  backgroundColor: randomColor,
                  top: `${15 + Math.random() * 70}%`,
                  left: `${5 + Math.random() * 90}%`,
                  animationDelay: `${Math.random() * 6}s`,
                  opacity: 0.5 + Math.random() * 0.4
                }}
              />
            );
          })}
        </div>

        {/* Profile Content */}
        <div className="relative z-10 p-6 pt-12 flex flex-col items-center text-center">
          {/* Profile Avatar with glow */}
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700] to-[#F4C430] dark:from-[#D4AF37] dark:to-[#C19A6B] rounded-full blur-2xl opacity-50 animate-pulse scale-125" />
            <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-[#FFD700] dark:border-[#D4AF37] shadow-2xl ring-4 ring-[#FFD700]/20 dark:ring-[#D4AF37]/20">
              <img
                src={profileImage}
                alt="Eyza Mahmood"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Verified Badge */}
            <div className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-gradient-to-br from-[#5FB87C] to-[#4A9F6F] border-4 border-[#DCC9AC] dark:border-[#1A2840] flex items-center justify-center shadow-xl">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          {/* Name and Title */}
          <h2 className="text-[#3D2817] dark:text-white text-3xl mb-3 animate-fade-in">Eyza Mahmood</h2>
          <div className="flex items-center gap-2 mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="px-5 py-2 rounded-full bg-gradient-to-r from-[#FFD700] to-[#F4C430] dark:from-[#D4AF37] dark:to-[#C19A6B] shadow-xl">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-[#3D2817]" />
                <span className="text-[#3D2817]">Premium Member</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Content */}
      <div className="px-6 mt-8 space-y-6">
        {/* Theme & Language Card */}
        <Card className="p-5 bg-card border-none shadow-xl rounded-[2rem] overflow-hidden animate-slide-up">
          <div className="space-y-4">
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/50 hover:bg-muted transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B7FD3] to-[#6B5FBF] flex items-center justify-center shadow-lg">
                  {theme === 'dark' ? (
                    <Moon className="w-6 h-6 text-white" />
                  ) : (
                    <Sun className="w-6 h-6 text-white" />
                  )}
                </div>
                <div>
                  <p className="text-foreground">Dark Mode</p>
                  <p className="text-xs text-muted-foreground">Toggle theme appearance</p>
                </div>
              </div>
              <Switch checked={theme === 'dark'} onCheckedChange={toggleTheme} />
            </div>

            {/* Language Selector */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                </div>
                <div>
                  <p className="text-foreground">Language</p>
                  <p className="text-xs text-muted-foreground">Choose your language</p>
                </div>
              </div>
              <LanguageSelector />
            </div>
          </div>
        </Card>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <div key={section.title} className="animate-slide-up" style={{ animationDelay: `${0.1 + sectionIndex * 0.05}s` }}>
            <h3 className="text-foreground text-sm uppercase tracking-wider mb-3 px-2 opacity-60">{section.title}</h3>
            <Card className="p-2 bg-card border-none shadow-xl rounded-[2rem] overflow-hidden">
              <div className="space-y-1">
                {section.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.action}
                      onClick={() => onNavigate(item.action)}
                      className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-muted transition-all hover:scale-[1.01] active:scale-[0.99] group"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div 
                          className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform flex-shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${item.color}20, ${item.color}10)`
                          }}
                        >
                          <Icon className="w-5 h-5" style={{ color: item.color }} />
                        </div>
                        <div className="text-left flex-1">
                          <p className="text-foreground group-hover:text-[#D4AF37] transition-colors">{item.label}</p>
                          <p className="text-xs text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all flex-shrink-0" />
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>
        ))}

        {/* Logout Button */}
        <div className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
          <Card className="p-2 bg-card border-none shadow-xl rounded-[2rem] overflow-hidden">
            <button className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-red-500/10 transition-all hover:scale-[1.01] active:scale-[0.99] group">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-red-500/10 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <LogOut className="w-5 h-5 text-red-500" />
                </div>
                <div className="text-left">
                  <p className="text-red-500">Logout</p>
                  <p className="text-xs text-red-500/70">Sign out of your account</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-red-500 group-hover:translate-x-1 transition-transform" />
            </button>
          </Card>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
