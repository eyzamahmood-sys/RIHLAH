import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { MapPin, Book, Users, Leaf, MessageCircle, Camera, Search, Sparkles, Star, Moon, Sun, X, BookOpen, CheckSquare, User, Image, Heart, BookHeart, Settings, History } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { interpolate } from "../translations";
import { BackgroundScene } from "./illustrations/BackgroundScene";
import profileImage from "figma:asset/9a60b8f394d6197b07eedb1c96ca024c024ccdad.png";
import logoImage from "figma:asset/c9ede5b1664e8c6c7b3b73828907a1363df7ebdb.png";
import { useState } from "react";

interface DashboardProps {
  onNavigate: (view: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { t } = useLanguage();
  const [showFeaturesOverlay, setShowFeaturesOverlay] = useState(false);
  const currentDay = 3;
  const totalDays = 7;
  const journeyProgress = Math.round((currentDay / totalDays) * 100);

  const quickActions = [
    {
      id: "ar-guide",
      icon: MapPin,
      title: t.dashboard.arGuide,
      description: t.dashboard.arGuideDesc,
      gradient: "from-[#8B7FD3] to-[#6B5FBF]",
      iconColor: "text-[#8B7FD3]",
    },
    {
      id: "manasik",
      icon: Book,
      title: t.dashboard.manasik,
      description: t.dashboard.manasikDesc,
      gradient: "from-[#F4A460] to-[#E07B39]",
      iconColor: "text-[#F4A460]",
    },
    {
      id: "group",
      icon: Users,
      title: t.dashboard.myGroup,
      description: t.dashboard.myGroupDesc,
      gradient: "from-[#6FB98F] to-[#5A9F7F]",
      iconColor: "text-[#6FB98F]",
    },
    {
      id: "footprint",
      icon: Leaf,
      title: t.dashboard.footprint,
      description: t.dashboard.footprintDesc,
      gradient: "from-[#7FB8C9] to-[#5F98A9]",
      iconColor: "text-[#7FB8C9]",
    },
  ];

  const appFeatures = [
    { id: "ar-guide", icon: Camera, gradient: "from-[#8B7FD3] to-[#6B5FBF]" },
    { id: "learning", icon: BookOpen, gradient: "from-[#F4A460] to-[#E07B39]" },
    { id: "manasik", icon: CheckSquare, gradient: "from-[#D4AF37] to-[#C19A6B]" },
    { id: "dua-library", icon: Book, gradient: "from-[#7FB8C9] to-[#5F98A9]" },
    { id: "historical-figures", icon: History, gradient: "from-[#C19A6B] to-[#B8956A]" },
    { id: "ai-buddy", icon: MessageCircle, gradient: "from-[#6FB98F] to-[#5A9F7F]" },
    { id: "community", icon: Users, gradient: "from-[#8B7FD3] to-[#6B5FBF]" },
    { id: "footprint", icon: Leaf, gradient: "from-[#7FB8C9] to-[#5F98A9]" },
    { id: "journey-keeper", icon: BookHeart, gradient: "from-[#F4A460] to-[#E07B39]" },
    { id: "learn-site", icon: MapPin, gradient: "from-[#D4AF37] to-[#C19A6B]" },
    { id: "more", icon: Settings, gradient: "from-[#8B7FD3] to-[#6B5FBF]" },
    { id: "group", icon: Heart, gradient: "from-[#6FB98F] to-[#5A9F7F]" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5E8D8] via-[#EFE8DC] to-background dark:from-[#2e3c46] dark:via-[#1a2838] dark:to-[#1a1410] pb-24 relative overflow-hidden">
      {/* Illustrated Hero Section */}
      <div className="relative h-[400px] overflow-hidden rounded-b-[3rem]">
        {/* Gradient background - exact Figma colors */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4E4C8] via-[#E8D9C0] to-[#DCC9AC] dark:from-[#0f1c2e] dark:via-[#1a2840] dark:to-[#243548]" />
        
        {/* Light mode floating particles */}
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
        
        {/* Illustrated Background Scene */}
        <BackgroundScene variant="mosque" className="text-white/20" />

        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-[#D4AF37] dark:bg-[#D4AF37] bg-[#FFD700] rounded-full animate-float-slow"
            style={{
              top: `${20 + Math.random() * 40}%`,
              left: `${10 + Math.random() * 80}%`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: 0.3 + Math.random() * 0.4
            }}
          />
        ))}

        {/* Top Navigation */}
        <div className="absolute top-0 left-0 right-0 p-6 z-10">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => onNavigate("more")} 
              className="relative cursor-pointer group"
            >
              <div className="absolute inset-0 bg-[#FFD700] dark:bg-[#D4AF37] rounded-full blur-md opacity-50 animate-pulse group-hover:opacity-70 transition-opacity" />
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-3 border-[#FFD700] dark:border-[#D4AF37] shadow-2xl group-hover:scale-110 transition-transform">
                <img
                  src={profileImage}
                  alt="Eyza Mahmood"
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowFeaturesOverlay(true)}
              className="rounded-full bg-white/10 dark:bg-white/10 bg-white/50 backdrop-blur-md shadow-md hover:bg-white/20 dark:hover:bg-white/20 hover:bg-white/70 border border-white/20 dark:border-white/20 border-white/40 hover:scale-110 transition-transform"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#5D4431] dark:text-white">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Welcome Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 pb-8 z-10">
          <div className="relative">
            {/* Glowing effect behind text */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#D4AF37]/20 to-transparent blur-2xl rounded-3xl" />
            
            <div className="relative">
              <div className="flex items-center gap-2 mb-3 animate-fade-in">
                <div className="p-2 rounded-full bg-white/10 dark:bg-white/10 bg-white/50 backdrop-blur-md border border-white/20 dark:border-white/20 border-white/40">
                  <Star className="w-4 h-4 text-[#D4AF37] dark:text-[#D4AF37]" />
                </div>
                <p className="text-[#3D2817] dark:text-white/90 text-sm text-[20px]">Assalamualaikum</p>
              </div>
              <h1 className="text-[#3D2817] dark:text-white text-4xl mb-3 animate-fade-in" style={{ animationDelay: '0.1s' }}>
                Start your rihlah
              </h1>
              <p className="text-[#5D4431] dark:text-white/80 text-sm max-w-xs animate-fade-in" style={{ animationDelay: '0.2s' }}>
                Rihlah means journey and right now you are on your own journey in this sacred place.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-6 -mt-6 relative z-20 space-y-6 bg-gradient-to-b from-[#E8D9C0] via-[#EFE8DC] to-background dark:from-transparent dark:via-transparent dark:to-transparent pb-6">
        {/* Search Bar with illustration */}
        <div className="relative animate-slide-up">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4AF37] to-[#C19A6B] rounded-3xl blur opacity-20" />
          <div className="relative bg-card rounded-3xl shadow-2xl">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder={t.dashboard.searchPlaceholder}
              className="pl-14 pr-4 bg-transparent border-none rounded-3xl h-16 text-base"
            />
          </div>
        </div>

        {/* Journey Progress Card - Illustrated */}
        <Card className="p-6 bg-[#2D1810] dark:bg-[#4d4a61] text-white border-none shadow-2xl rounded-[2rem] relative overflow-hidden animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#C19A6B]/10 rounded-full blur-2xl" />
          
          {/* Compass decoration in corner */}
          <div className="absolute top-4 right-4 opacity-10">
            <svg width="40" height="40" viewBox="0 0 40 40" className="animate-spin-very-slow">
              <circle cx="20" cy="20" r="18" stroke="white" strokeWidth="1" fill="none" />
              <polygon points="20,5 21,18 20,20 19,18" fill="white" />
              <polygon points="35,20 22,21 20,20 22,19" fill="white" />
              <polygon points="20,35 19,22 20,20 21,22" fill="white" />
              <polygon points="5,20 18,19 20,20 18,21" fill="white" />
            </svg>
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1.5 rounded-full bg-[#D4AF37]/20 backdrop-blur-sm">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                  <p className="text-[#D4AF37] text-sm">
                    {t.dashboard.yourSacredJourney}
                  </p>
                </div>
                <h3 className="text-white text-2xl">{interpolate(t.dashboard.dayOf, { current: currentDay, total: totalDays })}</h3>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] rounded-3xl blur-lg opacity-50 animate-pulse" />
                <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center shadow-2xl">
                  <span className="text-3xl">{journeyProgress}%</span>
                </div>
              </div>
            </div>
            
            {/* Illustrated progress bar */}
            <div className="relative">
              <Progress value={journeyProgress} className="h-4 bg-white/10 [&>div]:bg-gradient-to-r [&>div]:from-[#D4AF37] [&>div]:via-[#F4D03F] [&>div]:to-[#D4AF37] rounded-full shadow-inner" />
              {/* Footsteps on progress */}
              {[25, 50, 75].map((step, i) => (
                <div
                  key={i}
                  className="absolute top-1/2 -translate-y-1/2 transition-opacity"
                  style={{ 
                    left: `${step}%`,
                    opacity: journeyProgress >= step ? 1 : 0.3
                  }}
                >
                  <div className="w-3 h-3 bg-[#D4AF37] rounded-full border-2 border-white shadow-lg" />
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2 text-white/90 text-sm">
              <div className="w-2 h-2 bg-[#5FB87C] rounded-full animate-pulse" />
              {t.dashboard.nextTask}
            </div>
          </div>
        </Card>

        {/* Quick Actions - Illustrated Cards */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-foreground text-lg">{t.dashboard.trendingCategories}</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Card
                  key={action.id}
                  className="p-5 cursor-pointer hover:shadow-2xl transition-all hover:scale-[1.03] active:scale-[0.98] bg-card border-none shadow-lg rounded-[1.5rem] relative overflow-hidden group"
                  onClick={() => onNavigate(action.id)}
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#D4AF37]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Decorative corner element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent rounded-bl-3xl" />

                  <div className="relative">
                    {/* Icon with glow */}
                    <div className="relative mb-4 inline-block">
                      <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} rounded-2xl blur-md opacity-50 group-hover:opacity-70 transition-opacity`} />
                      <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${action.gradient} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                    </div>

                    <h4 className="mb-1 text-foreground group-hover:text-[#D4AF37] transition-colors">{action.title}</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">{action.description}</p>

                    {/* Arrow indicator */}
                    <div className="absolute bottom-4 right-4 w-6 h-6 rounded-full bg-gradient-to-br from-muted to-muted-foreground/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg className="w-3 h-3 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Daily Reminder - Illustrated Card */}
        <Card className="p-6 bg-gradient-to-r from-[#5F98A9] to-[#7FB8C9] text-white border-none shadow-xl rounded-[2rem] relative overflow-hidden animate-slide-up" style={{ animationDelay: '0.3s' }}>
          {/* Illustrated moon and stars */}
          <div className="absolute top-4 right-4 opacity-20">
            <Moon className="w-12 h-12" />
          </div>
          <div className="absolute bottom-4 left-4 opacity-10">
            {[0, 1, 2].map((i) => (
              <Star
                key={i}
                className="w-3 h-3 inline-block animate-pulse"
                style={{
                  animationDelay: `${i * 0.3}s`,
                  marginRight: '4px'
                }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-full bg-white/20 backdrop-blur-sm">
                <Book className="w-4 h-4" />
              </div>
              <h4 className="text-sm opacity-90">Daily Spiritual Reminder</h4>
            </div>
            <p className="text-white/95 leading-relaxed">
              "And proclaim to the people the Hajj; they will come to you on foot and on every lean camel..." (Quran 22:27)
            </p>
          </div>
        </Card>
      </div>

      {/* Features Overlay */}
      {showFeaturesOverlay && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] animate-fade-in"
          onClick={() => setShowFeaturesOverlay(false)}
        >
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div 
              className="relative bg-gradient-to-br from-[#F5E8D8] to-[#EFE8DC] dark:from-[#1A2838] dark:to-[#0A1628] rounded-[3rem] p-8 max-w-md w-full shadow-2xl animate-scale-up"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowFeaturesOverlay(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 dark:bg-white/10 backdrop-blur-md border border-white/20 dark:border-white/20 flex items-center justify-center hover:bg-white/20 dark:hover:bg-white/20 transition-all hover:scale-110"
              >
                <X className="w-5 h-5 text-[#5D4431] dark:text-white" />
              </button>

              {/* Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] mb-4 shadow-xl">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl text-[#2D1810] dark:text-white mb-2">App Features</h2>
                <p className="text-sm text-[#8B7355] dark:text-white/70">Tap any icon to explore</p>
              </div>

              {/* Feature Icons Grid */}
              <div className="grid grid-cols-4 gap-4">
                {appFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <button
                      key={feature.id}
                      onClick={() => {
                        setShowFeaturesOverlay(false);
                        onNavigate(feature.id);
                      }}
                      className="group flex flex-col items-center gap-2 p-3 rounded-2xl hover:bg-white/50 dark:hover:bg-white/10 transition-all hover:scale-110 active:scale-95 animate-pop-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      {/* Icon Circle */}
                      <div className="relative">
                        <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-md opacity-50 group-hover:opacity-70 transition-opacity`} />
                        <div className={`relative w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#C19A6B]/5 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      )}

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

        @keyframes spin-very-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes scale-up {
          from { 
            opacity: 0; 
            transform: scale(0.8);
          }
          to { 
            opacity: 1; 
            transform: scale(1);
          }
        }

        @keyframes pop-in {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes gradient-shift {
          0%, 100% { 
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          50% { 
            transform: translate(10px, -10px) scale(1.1);
            opacity: 0.8;
          }
        }

        @keyframes gradient-shift-slow {
          0%, 100% { 
            transform: translate(0, 0) rotate(0deg);
            opacity: 0.8;
          }
          50% { 
            transform: translate(-15px, 15px) rotate(5deg);
            opacity: 1;
          }
        }

        @keyframes shimmer-slow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }

        @keyframes pulse-slow {
          0%, 100% { 
            opacity: 0.3;
            transform: scale(1);
          }
          50% { 
            opacity: 0.6;
            transform: scale(1.05);
          }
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

        .animate-spin-very-slow {
          animation: spin-very-slow 120s linear infinite;
        }

        .animate-scale-up {
          animation: scale-up 0.3s ease-out forwards;
        }

        .animate-pop-in {
          animation: pop-in 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
          opacity: 0;
        }

        .animate-gradient-shift {
          animation: gradient-shift 8s ease-in-out infinite;
        }

        .animate-gradient-shift-slow {
          animation: gradient-shift-slow 12s ease-in-out infinite;
        }

        .animate-shimmer-slow {
          animation: shimmer-slow 8s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}