import { Home, BookOpen, Leaf, Users, User } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useState, useEffect } from "react";

interface BottomNavProps {
  activeView: string;
  onNavigate: (view: string) => void;
}

export function BottomNav({ activeView, onNavigate }: BottomNavProps) {
  const { t } = useLanguage();
  const [indicatorPosition, setIndicatorPosition] = useState(0);

  const navItems = [
    { 
      id: "dashboard", 
      icon: Home, 
      label: t.bottomNav.home,
      subItems: ["Dashboard", "Statistics", "Quick Access"]
    },
    { 
      id: "learning", 
      icon: BookOpen, 
      label: t.bottomNav.learning,
      subItems: ["Manasik Guide", "AI Buddy", "Dua Library", "Prophets History", "Places", "Amalan"]
    },
    { 
      id: "camera", 
      icon: Leaf, 
      label: t.bottomNav.camera,
      isCenter: true,
      subItems: ["AR Navigation", "History Overlay", "Ritual Guide"]
    },
    { 
      id: "community", 
      icon: Users, 
      label: t.bottomNav.community,
      subItems: ["Live Tracking", "Group Chat", "Locket"]
    },
    { 
      id: "more", 
      icon: User, 
      label: t.bottomNav.profile,
      subItems: ["Profile", "Features", "Settings"]
    },
  ];

  // Calculate indicator position based on active view
  useEffect(() => {
    const activeIndex = navItems.findIndex(item => {
      if (activeView === "dashboard") return item.id === "dashboard";
      if (["learning", "manasik", "ai-buddy", "dua-library", "visual-map", "learn-site", "rihlah-heroes"].includes(activeView)) return item.id === "learning";
      if (["footprint", "ar-guide", "ar-navigation"].includes(activeView)) return item.id === "camera";
      if (["community", "group"].includes(activeView)) return item.id === "community";
      if (["more", "journey-keeper", "profile", "notifications", "favorites", "settings", "privacy", "help"].includes(activeView)) return item.id === "more";
      return item.id === activeView;
    });
    
    if (activeIndex !== -1) {
      // Calculate position: each item takes 20% width
      setIndicatorPosition(activeIndex * 20);
    }
  }, [activeView, navItems]);

  const handleNavClick = (item: typeof navItems[0]) => {
    if (item.id === "dashboard") {
      onNavigate("dashboard");
    } else if (item.id === "learning") {
      onNavigate("learning");
    } else if (item.id === "camera") {
      onNavigate("footprint");
    } else if (item.id === "community") {
      onNavigate("community");
    } else if (item.id === "more") {
      onNavigate("more");
    }
  };

  const getActiveState = (itemId: string) => {
    if (itemId === "dashboard") return activeView === "dashboard";
    if (itemId === "learning") return ["learning", "manasik", "ai-buddy", "dua-library", "visual-map", "learn-site", "rihlah-heroes"].includes(activeView);
    if (itemId === "camera") return ["footprint", "ar-guide", "ar-navigation"].includes(activeView);
    if (itemId === "community") return ["community", "group"].includes(activeView);
    if (itemId === "more") return ["more", "journey-keeper", "profile", "notifications", "favorites", "settings", "privacy", "help"].includes(activeView);
    return false;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pb-safe">
      {/* Main Navigation Bar */}
      <div className="relative bg-card/95 backdrop-blur-xl border-t border-border shadow-[0_-10px_40px_-10px_rgba(45,24,16,0.15)] dark:shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.5)]">
        {/* Animated Sliding Indicator */}
        <div 
          className="absolute top-0 h-1 bg-gradient-to-r from-[#D4AF37] via-[#C19A6B] to-[#D4AF37] transition-all duration-500 ease-out rounded-full"
          style={{ 
            left: `${indicatorPosition}%`, 
            width: '20%',
            boxShadow: '0 0 20px rgba(212, 175, 55, 0.6)'
          }}
        />

        {/* Glowing Top Border Effect */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

        <div className="relative flex items-end justify-around h-20 max-w-screen-xl mx-auto px-2">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = getActiveState(item.id);
            const isCenter = item.isCenter;
            
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`flex flex-col items-center justify-center relative transition-all duration-300 ${
                  isCenter ? 'flex-shrink-0' : 'flex-1'
                }`}
              >
                {/* Center Camera Button - Enlarged & Elevated */}
                {isCenter ? (
                  <div className="relative">
                    {/* Outer Glow Ring */}
                    <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
                      isActive 
                        ? 'bg-gradient-to-br from-[#D4AF37]/30 to-[#C19A6B]/30 scale-110 blur-xl' 
                        : 'bg-gradient-to-br from-[#D4AF37]/20 to-[#C19A6B]/20 scale-100 blur-lg'
                    }`} />
                    
                    {/* Camera Button Container */}
                    <div className={`relative w-20 h-20 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#2D1810] via-[#4A2F1F] to-[#2D1810] shadow-[0_10px_40px_-5px_rgba(45,24,16,0.5)] scale-105'
                        : 'bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] shadow-[0_8px_30px_-5px_rgba(212,175,55,0.4)] hover:scale-105'
                    }`}>
                      {/* Inner Shine Effect */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent opacity-50" />
                      
                      {/* Camera Icon */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className={`w-9 h-9 transition-all duration-300 ${
                          isActive ? 'text-[#D4AF37]' : 'text-white'
                        }`} />
                      </div>

                      {/* Decorative Ring */}
                      <div className={`absolute inset-0 rounded-full border-2 transition-all duration-300 ${
                        isActive 
                          ? 'border-[#D4AF37]/50 scale-110' 
                          : 'border-white/30 scale-100'
                      }`} />
                    </div>

                    {/* Label below camera */}
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <span className={`text-[10px] transition-all duration-300 ${
                        isActive 
                          ? 'text-[#2D1810] dark:text-[#D4AF37] font-semibold' 
                          : 'text-[#8B7355]'
                      }`}>
                        {item.label}
                      </span>
                    </div>

                    {/* Active Indicator Dots */}
                    {isActive && (
                      <div className="absolute top-full mt-6 left-1/2 -translate-x-1/2 flex gap-1">
                        <div className="w-1 h-1 rounded-full bg-[#D4AF37] animate-pulse" />
                        <div className="w-1 h-1 rounded-full bg-[#D4AF37] animate-pulse" style={{ animationDelay: '0.2s' }} />
                        <div className="w-1 h-1 rounded-full bg-[#D4AF37] animate-pulse" style={{ animationDelay: '0.4s' }} />
                      </div>
                    )}
                  </div>
                ) : (
                  /* Regular Navigation Items */
                  <>
                    {/* Icon Container */}
                    <div className={`relative transition-all duration-300 ${
                      isActive ? '-translate-y-1' : 'translate-y-0'
                    }`}>
                      {/* Background Glow for Active */}
                      {isActive && (
                        <div className="absolute inset-0 -m-3 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#C19A6B]/20 blur-lg" />
                      )}
                      
                      {/* Icon Circle */}
                      <div className={`relative w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                        isActive
                          ? 'bg-gradient-to-br from-[#2D1810] to-[#4A2F1F] shadow-lg scale-110'
                          : 'bg-transparent hover:bg-[#F5EFE6]/50 dark:hover:bg-white/5 scale-100'
                      }`}>
                        <Icon className={`w-6 h-6 transition-all duration-300 ${
                          isActive ? 'text-[#D4AF37]' : 'text-[#8B7355] dark:text-[#C19A6B]'
                        }`} />
                      </div>
                    </div>

                    {/* Label */}
                    <span className={`text-[10px] mt-1 transition-all duration-300 ${
                      isActive 
                        ? 'text-[#2D1810] dark:text-[#D4AF37] font-semibold scale-105' 
                        : 'text-[#8B7355] dark:text-[#C19A6B] scale-100'
                    }`}>
                      {item.label}
                    </span>

                    {/* Active Dot Indicator */}
                    {isActive && (
                      <div className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom Safe Area Gradient */}
        <div className="h-2 bg-gradient-to-b from-transparent to-white/50 dark:to-black/50" />
      </div>

      {/* Decorative Bottom Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent blur-sm" />
    </div>
  );
}