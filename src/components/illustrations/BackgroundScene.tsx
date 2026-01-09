import { useTheme } from "../../contexts/ThemeContext";

interface BackgroundSceneProps {
  variant?: 'mosque' | 'desert' | 'night' | 'journey' | 'community';
  className?: string;
}

export function BackgroundScene({ variant = 'night', className = '' }: BackgroundSceneProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scenes = {
    mosque: isDark ? (
      <>
        {/* Dark Mode - Moon */}
        <div className="absolute top-12 right-16 w-20 h-20 rounded-full bg-gradient-to-br from-[#F5E6D3] to-[#E8D5B7] shadow-2xl opacity-80">
          <div className="absolute top-3 left-3 w-3 h-3 rounded-full bg-[#D5C4A8] opacity-40" />
          <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-[#D5C4A8] opacity-30" />
        </div>

        {/* Stars */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              top: `${10 + Math.random() * 40}%`,
              left: `${10 + Math.random() * 80}%`,
              animationDelay: `${Math.random() * 2}s`,
              opacity: 0.3 + Math.random() * 0.7
            }}
          />
        ))}

        {/* Mosque Silhouette */}
        <svg className="absolute bottom-0 left-0 right-0 w-full h-48 opacity-20" viewBox="0 0 400 150" preserveAspectRatio="xMidYMax meet">
          <path d="M180,80 Q180,50 200,50 Q220,50 220,80 L220,150 L180,150 Z" fill="currentColor" />
          <circle cx="200" cy="50" r="8" fill="currentColor" />
          <line x1="200" y1="50" x2="200" y2="35" stroke="currentColor" strokeWidth="2" />
          <rect x="140" y="60" width="15" height="90" fill="currentColor" />
          <path d="M140,60 Q147.5,45 155,60" fill="currentColor" />
          <circle cx="147.5" cy="45" r="4" fill="currentColor" />
          <line x1="147.5" y1="45" x2="147.5" y2="35" stroke="currentColor" strokeWidth="1.5" />
          <rect x="245" y="60" width="15" height="90" fill="currentColor" />
          <path d="M245,60 Q252.5,45 260,60" fill="currentColor" />
          <circle cx="252.5" cy="45" r="4" fill="currentColor" />
          <line x1="252.5" y1="45" x2="252.5" y2="35" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </>
    ) : (
      <>
        {/* Light Mode - Warm Desert Sun */}
        <div className="absolute top-10 right-12 w-28 h-28 rounded-full bg-gradient-to-br from-[#FFD700] via-[#FFA500] to-[#FF8C00] shadow-2xl opacity-50 animate-pulse">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FFE44D] to-transparent opacity-60 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-[-20px] rounded-full bg-[#FFD700] opacity-20 blur-xl animate-pulse" style={{ animationDelay: '0.5s' }} />
          {/* Sun rays - longer and more dramatic */}
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-10 bg-gradient-to-t from-[#FFD700] to-transparent opacity-40 animate-pulse rounded-full"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${i * 30}deg) translateY(-24px)`,
                transformOrigin: 'center',
                animationDelay: `${i * 0.15}s`
              }}
            />
          ))}
        </div>

        {/* Flying sand particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-[#D4AF37] rounded-full animate-sand-drift"
            style={{
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              top: `${30 + Math.random() * 50}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 6}s`,
              opacity: 0.2 + Math.random() * 0.3
            }}
          />
        ))}

        {/* Desert heat waves */}
        <div className="absolute bottom-20 left-0 right-0 opacity-15">
          <svg width="100%" height="40" viewBox="0 0 400 40" preserveAspectRatio="none" className="animate-wave">
            <path d="M0,20 Q50,10 100,20 T200,20 T300,20 T400,20" stroke="#D4AF37" strokeWidth="1" fill="none" opacity="0.3" />
            <path d="M0,25 Q50,15 100,25 T200,25 T300,25 T400,25" stroke="#C19A6B" strokeWidth="1" fill="none" opacity="0.2" />
          </svg>
        </div>

        {/* Mosque Silhouette with sand dunes */}
        <svg className="absolute bottom-0 left-0 right-0 w-full h-48 opacity-12" viewBox="0 0 400 150" preserveAspectRatio="xMidYMax meet">
          {/* Sand dunes */}
          <path d="M0,120 Q100,100 200,120 T400,120 L400,150 L0,150 Z" fill="currentColor" opacity="0.3" />
          <path d="M0,130 Q80,115 160,130 T320,130 T400,140 L400,150 L0,150 Z" fill="currentColor" opacity="0.2" />
          
          {/* Mosque */}
          <path d="M180,80 Q180,50 200,50 Q220,50 220,80 L220,150 L180,150 Z" fill="currentColor" />
          <circle cx="200" cy="50" r="8" fill="currentColor" />
          <line x1="200" y1="50" x2="200" y2="35" stroke="currentColor" strokeWidth="2" />
          <rect x="140" y="60" width="15" height="90" fill="currentColor" />
          <path d="M140,60 Q147.5,45 155,60" fill="currentColor" />
          <circle cx="147.5" cy="45" r="4" fill="currentColor" />
          <line x1="147.5" y1="45" x2="147.5" y2="35" stroke="currentColor" strokeWidth="1.5" />
          <rect x="245" y="60" width="15" height="90" fill="currentColor" />
          <path d="M245,60 Q252.5,45 260,60" fill="currentColor" />
          <circle cx="252.5" cy="45" r="4" fill="currentColor" />
          <line x1="252.5" y1="45" x2="252.5" y2="35" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </>
    ),
    desert: isDark ? (
      <>
        {/* Dark - Moon */}
        <div className="absolute top-20 right-20 w-24 h-24 rounded-full bg-gradient-to-br from-[#F5E6D3] to-[#E8D5B7] opacity-60 blur-sm" />
        <div className="absolute top-20 right-20 w-24 h-24 rounded-full bg-gradient-to-br from-[#F5E6D3] to-[#E8D5B7] opacity-80" />

        {/* Sand Dunes */}
        <svg className="absolute bottom-0 left-0 right-0 w-full h-64 opacity-15" viewBox="0 0 400 200" preserveAspectRatio="none">
          <path d="M0,100 Q100,60 200,100 T400,100 L400,200 L0,200 Z" fill="currentColor" />
          <path d="M0,130 Q80,100 160,130 T320,130 T400,150 L400,200 L0,200 Z" fill="currentColor" opacity="0.7" />
        </svg>

        {/* Palm Trees */}
        <div className="absolute bottom-16 left-8 opacity-20">
          <svg width="30" height="50" viewBox="0 0 30 50">
            <path d="M13,50 L13,25 Q13,23 15,23 Q17,23 17,25 L17,50" fill="currentColor" />
            <path d="M15,25 Q8,20 6,15 Q11,18 15,25" fill="currentColor" />
            <path d="M15,25 Q22,20 24,15 Q19,18 15,25" fill="currentColor" />
            <path d="M15,25 Q13,15 15,8 Q17,15 15,25" fill="currentColor" />
          </svg>
        </div>
      </>
    ) : (
      <>
        {/* Light - Blazing Desert Sun */}
        <div className="absolute top-16 right-16 w-32 h-32 rounded-full bg-gradient-to-br from-[#FFD700] via-[#FFA500] to-[#FF8C00] opacity-35 blur-lg animate-pulse" />
        <div className="absolute top-16 right-16 w-32 h-32 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FFA500] opacity-50 animate-pulse" style={{ animationDelay: '1s' }}>
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FFE44D] to-transparent opacity-70 animate-pulse" style={{ animationDelay: '0.3s' }} />
          {/* Sun rays - desert heat */}
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-12 bg-gradient-to-t from-[#FFD700] to-transparent opacity-35 animate-pulse rounded-full"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${i * 22.5}deg) translateY(-28px)`,
                transformOrigin: 'center',
                animationDelay: `${i * 0.12}s`
              }}
            />
          ))}
        </div>

        {/* Flying sand particles - more dramatic */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-[#D4AF37] rounded-full animate-sand-drift"
            style={{
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
              top: `${20 + Math.random() * 60}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${6 + Math.random() * 8}s`,
              opacity: 0.15 + Math.random() * 0.25
            }}
          />
        ))}

        {/* Heat shimmer waves */}
        <div className="absolute bottom-32 left-0 right-0 opacity-12">
          <svg width="100%" height="50" viewBox="0 0 400 50" preserveAspectRatio="none" className="animate-wave">
            <path d="M0,25 Q50,15 100,25 T200,25 T300,25 T400,25" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.4" />
            <path d="M0,30 Q50,20 100,30 T200,30 T300,30 T400,30" stroke="#C19A6B" strokeWidth="1.5" fill="none" opacity="0.3" />
            <path d="M0,35 Q50,25 100,35 T200,35 T300,35 T400,35" stroke="#B8956A" strokeWidth="1" fill="none" opacity="0.2" />
          </svg>
        </div>

        {/* Sand Dunes - layered */}
        <svg className="absolute bottom-0 left-0 right-0 w-full h-64 opacity-15" viewBox="0 0 400 200" preserveAspectRatio="none">
          <path d="M0,90 Q100,50 200,90 T400,90 L400,200 L0,200 Z" fill="currentColor" opacity="0.4" />
          <path d="M0,110 Q80,80 160,110 T320,110 T400,130 L400,200 L0,200 Z" fill="currentColor" opacity="0.5" />
          <path d="M0,140 Q60,120 120,140 T240,140 T400,160 L400,200 L0,200 Z" fill="currentColor" opacity="0.6" />
        </svg>

        {/* Palm Trees - multiple */}
        <div className="absolute bottom-16 left-8 opacity-15 animate-sway">
          <svg width="30" height="50" viewBox="0 0 30 50">
            <path d="M13,50 L13,25 Q13,23 15,23 Q17,23 17,25 L17,50" fill="currentColor" />
            <path d="M15,25 Q8,20 6,15 Q11,18 15,25" fill="currentColor" />
            <path d="M15,25 Q22,20 24,15 Q19,18 15,25" fill="currentColor" />
            <path d="M15,25 Q13,15 15,8 Q17,15 15,25" fill="currentColor" />
          </svg>
        </div>
        <div className="absolute bottom-12 right-16 opacity-12 animate-sway" style={{ animationDelay: '1s' }}>
          <svg width="25" height="42" viewBox="0 0 25 42">
            <path d="M11,42 L11,21 Q11,19 12.5,19 Q14,19 14,21 L14,42" fill="currentColor" />
            <path d="M12.5,21 Q7,17 5,13 Q9,15 12.5,21" fill="currentColor" />
            <path d="M12.5,21 Q18,17 20,13 Q16,15 12.5,21" fill="currentColor" />
            <path d="M12.5,21 Q11,13 12.5,7 Q14,13 12.5,21" fill="currentColor" />
          </svg>
        </div>
      </>
    ),
    night: isDark ? (
      <>
        {/* Dark - Large Moon */}
        <div className="absolute top-16 right-12 w-28 h-28 rounded-full bg-gradient-to-br from-[#F5E6D3] to-[#E8D5B7] shadow-2xl">
          <div className="absolute top-4 left-5 w-5 h-5 rounded-full bg-[#D5C4A8] opacity-40" />
          <div className="absolute bottom-8 right-6 w-4 h-4 rounded-full bg-[#D5C4A8] opacity-30" />
          <div className="absolute top-12 right-10 w-3 h-3 rounded-full bg-[#D5C4A8] opacity-50" />
        </div>

        {/* Stars */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              width: `${Math.random() > 0.7 ? 2 : 1}px`,
              height: `${Math.random() > 0.7 ? 2 : 1}px`,
              top: `${5 + Math.random() * 50}%`,
              left: `${5 + Math.random() * 90}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: 0.4 + Math.random() * 0.6
            }}
          />
        ))}

        {/* Clouds */}
        <div className="absolute top-32 left-10 opacity-10">
          <svg width="80" height="30" viewBox="0 0 80 30">
            <ellipse cx="20" cy="20" rx="15" ry="8" fill="currentColor" />
            <ellipse cx="35" cy="15" rx="18" ry="10" fill="currentColor" />
            <ellipse cx="55" cy="18" rx="15" ry="8" fill="currentColor" />
          </svg>
        </div>
      </>
    ) : (
      <>
        {/* Light - Radiant Desert Sun */}
        <div className="absolute top-14 right-10 w-36 h-36 rounded-full bg-gradient-to-br from-[#FFD700] via-[#FFA500] to-[#FF8C00] shadow-2xl opacity-45 animate-pulse blur-md" />
        <div className="absolute top-14 right-10 w-36 h-36 rounded-full bg-gradient-to-br from-[#FFD700] to-[#FFA500] opacity-55 animate-pulse">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FFE44D] to-transparent opacity-70 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute inset-[-10px] rounded-full bg-[#FFD700] opacity-25 blur-2xl" />
          {/* Sun rays - intense */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-14 bg-gradient-to-t from-[#FFD700] via-[#FFA500] to-transparent opacity-30 rounded-full animate-pulse"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${i * 18}deg) translateY(-32px)`,
                transformOrigin: 'center',
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>

        {/* Light sparkles - golden shimmer */}
        {[...Array(18)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-[#FFD700] rounded-full animate-pulse"
            style={{
              width: `${Math.random() > 0.6 ? 4 : 2}px`,
              height: `${Math.random() > 0.6 ? 4 : 2}px`,
              top: `${10 + Math.random() * 50}%`,
              left: `${5 + Math.random() * 90}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: 0.2 + Math.random() * 0.35
            }}
          />
        ))}

        {/* Flying sand particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-[#D4AF37] rounded-full animate-sand-drift"
            style={{
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              top: `${25 + Math.random() * 50}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 7}s`,
              animationDuration: `${7 + Math.random() * 5}s`,
              opacity: 0.15 + Math.random() * 0.25
            }}
          />
        ))}

        {/* Desert heat waves */}
        <div className="absolute bottom-24 left-0 right-0 opacity-10">
          <svg width="100%" height="45" viewBox="0 0 400 45" preserveAspectRatio="none" className="animate-wave">
            <path d="M0,20 Q50,10 100,20 T200,20 T300,20 T400,20" stroke="#D4AF37" strokeWidth="1.5" fill="none" opacity="0.5" />
            <path d="M0,25 Q50,15 100,25 T200,25 T300,25 T400,25" stroke="#C19A6B" strokeWidth="1.5" fill="none" opacity="0.4" />
            <path d="M0,30 Q50,20 100,30 T200,30 T300,30 T400,30" stroke="#B8956A" strokeWidth="1" fill="none" opacity="0.3" />
          </svg>
        </div>
      </>
    ),
    journey: isDark ? (
      <>
        {/* Dark - Compass decoration */}
        <div className="absolute top-8 right-8 opacity-10">
          <svg width="60" height="60" viewBox="0 0 60 60" className="animate-spin-slow">
            <circle cx="30" cy="30" r="25" stroke="currentColor" strokeWidth="1" fill="none" />
            <polygon points="30,10 32,28 30,30 28,28" fill="currentColor" />
            <polygon points="50,30 32,32 30,30 32,28" fill="currentColor" />
            <polygon points="30,50 28,32 30,30 32,32" fill="currentColor" />
            <polygon points="10,30 28,28 30,30 28,32" fill="currentColor" />
          </svg>
        </div>

        {/* Path */}
        <svg className="absolute bottom-0 left-0 right-0 w-full h-48 opacity-10" viewBox="0 0 400 150" preserveAspectRatio="none">
          <path d="M150,150 Q180,100 200,80 T250,150" stroke="currentColor" strokeWidth="3" fill="none" strokeDasharray="10,5" />
        </svg>

        {/* Footsteps */}
        <div className="absolute bottom-20 left-1/3 opacity-15">
          {[0, 1, 2].map((i) => (
            <svg key={i} width="20" height="30" viewBox="0 0 20 30" className="inline-block" style={{ transform: `translate(${i * 25}px, ${i * -15}px) rotate(${i % 2 ? 15 : -15}deg)` }}>
              <ellipse cx="10" cy="20" rx="6" ry="9" fill="currentColor" />
              <ellipse cx="8" cy="10" rx="2" ry="3" fill="currentColor" />
              <ellipse cx="12" cy="8" rx="2" ry="3" fill="currentColor" />
            </svg>
          ))}
        </div>
      </>
    ) : (
      <>
        {/* Light - Compass decoration */}
        <div className="absolute top-8 right-8 opacity-15">
          <svg width="60" height="60" viewBox="0 0 60 60" className="animate-spin-slow">
            <circle cx="30" cy="30" r="25" stroke="currentColor" strokeWidth="1.5" fill="none" />
            <polygon points="30,10 32,28 30,30 28,28" fill="currentColor" />
            <polygon points="50,30 32,32 30,30 32,28" fill="currentColor" />
            <polygon points="30,50 28,32 30,30 32,32" fill="currentColor" />
            <polygon points="10,30 28,28 30,30 28,32" fill="currentColor" />
            <circle cx="30" cy="30" r="3" fill="currentColor" className="animate-pulse" />
          </svg>
        </div>

        {/* Birds flying with animation */}
        {[0, 1, 2].map((i) => (
          <svg
            key={i}
            className="absolute opacity-20 animate-bird-fly"
            width="30"
            height="20"
            viewBox="0 0 30 20"
            style={{
              top: `${20 + i * 10}%`,
              left: `${20 + i * 15}%`,
              transform: `scale(${1 - i * 0.2})`,
              animationDelay: `${i * 0.8}s`
            }}
          >
            <path d="M5,10 Q10,5 15,10 Q20,5 25,10" stroke="currentColor" strokeWidth="1.5" fill="none" />
          </svg>
        ))}

        {/* Floating clouds */}
        <div className="absolute top-16 left-8 opacity-12 animate-float-slow">
          <svg width="100" height="40" viewBox="0 0 100 40">
            <ellipse cx="25" cy="25" rx="20" ry="12" fill="currentColor" />
            <ellipse cx="45" cy="22" rx="23" ry="14" fill="currentColor" />
            <ellipse cx="68" cy="24" rx="18" ry="11" fill="currentColor" />
          </svg>
        </div>

        {/* Path */}
        <svg className="absolute bottom-0 left-0 right-0 w-full h-48 opacity-8" viewBox="0 0 400 150" preserveAspectRatio="none">
          <path d="M150,150 Q180,100 200,80 T250,150" stroke="currentColor" strokeWidth="2" fill="none" strokeDasharray="10,5" />
        </svg>
      </>
    ),
    community: isDark ? (
      <>
        {/* Dark - Connected dots pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 400 300">
          <circle cx="100" cy="80" r="3" fill="currentColor" />
          <circle cx="200" cy="100" r="3" fill="currentColor" />
          <circle cx="300" cy="90" r="3" fill="currentColor" />
          <circle cx="150" cy="150" r="3" fill="currentColor" />
          <circle cx="250" cy="160" r="3" fill="currentColor" />
          <line x1="100" y1="80" x2="200" y2="100" stroke="currentColor" strokeWidth="1" />
          <line x1="200" y1="100" x2="300" y2="90" stroke="currentColor" strokeWidth="1" />
          <line x1="100" y1="80" x2="150" y2="150" stroke="currentColor" strokeWidth="1" />
          <line x1="200" y1="100" x2="150" y2="150" stroke="currentColor" strokeWidth="1" />
          <line x1="200" y1="100" x2="250" y2="160" stroke="currentColor" strokeWidth="1" />
          <line x1="300" y1="90" x2="250" y2="160" stroke="currentColor" strokeWidth="1" />
        </svg>

        {/* People silhouettes */}
        <div className="absolute bottom-16 left-1/4 opacity-10">
          {[0, 1, 2].map((i) => (
            <svg key={i} width="30" height="40" viewBox="0 0 30 40" className="inline-block" style={{ transform: `translateX(${i * 20}px)` }}>
              <circle cx="15" cy="8" r="5" fill="currentColor" />
              <path d="M8,35 L8,20 Q8,15 15,15 Q22,15 22,20 L22,35" fill="currentColor" />
            </svg>
          ))}
        </div>
      </>
    ) : (
      <>
        {/* Light - Connected dots pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-8" viewBox="0 0 400 300">
          <circle cx="100" cy="80" r="4" fill="currentColor" />
          <circle cx="200" cy="100" r="4" fill="currentColor" />
          <circle cx="300" cy="90" r="4" fill="currentColor" />
          <circle cx="150" cy="150" r="4" fill="currentColor" />
          <circle cx="250" cy="160" r="4" fill="currentColor" />
          <line x1="100" y1="80" x2="200" y2="100" stroke="currentColor" strokeWidth="1.5" />
          <line x1="200" y1="100" x2="300" y2="90" stroke="currentColor" strokeWidth="1.5" />
          <line x1="100" y1="80" x2="150" y2="150" stroke="currentColor" strokeWidth="1.5" />
          <line x1="200" y1="100" x2="150" y2="150" stroke="currentColor" strokeWidth="1.5" />
          <line x1="200" y1="100" x2="250" y2="160" stroke="currentColor" strokeWidth="1.5" />
          <line x1="300" y1="90" x2="250" y2="160" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        {/* People silhouettes */}
        <div className="absolute bottom-16 left-1/4 opacity-12">
          {[0, 1, 2].map((i) => (
            <svg key={i} width="30" height="40" viewBox="0 0 30 40" className="inline-block" style={{ transform: `translateX(${i * 20}px)` }}>
              <circle cx="15" cy="8" r="5" fill="currentColor" />
              <path d="M8,35 L8,20 Q8,15 15,15 Q22,15 22,20 L22,35" fill="currentColor" />
            </svg>
          ))}
        </div>

        {/* Hearts floating */}
        {[0, 1, 2].map((i) => (
          <svg
            key={i}
            className="absolute opacity-10 animate-float-slow"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{
              top: `${15 + i * 12}%`,
              right: `${10 + i * 15}%`,
              animationDelay: `${i * 0.5}s`
            }}
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        ))}
      </>
    )
  };

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {scenes[variant]}
    </div>
  );
}
