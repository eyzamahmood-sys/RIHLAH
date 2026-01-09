// Decorative SVG illustrations for the app

export function IslamicPattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <pattern id="islamicPattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M20 0L25 10L20 20L15 10L20 0Z" fill="currentColor" opacity="0.1" />
        <path d="M0 20L10 25L20 20L10 15L0 20Z" fill="currentColor" opacity="0.1" />
        <path d="M20 20L25 30L20 40L15 30L20 20Z" fill="currentColor" opacity="0.1" />
        <path d="M20 20L30 25L40 20L30 15L20 20Z" fill="currentColor" opacity="0.1" />
      </pattern>
      <rect width="200" height="200" fill="url(#islamicPattern)" />
    </svg>
  );
}

export function CrescentMoon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M60 15C60 40.405 40.405 60 15 60C20.5 60 26 59 31 57C51.5 50 65 30 65 15C65 10 64 5 62 0C61 5 60 10 60 15Z" 
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="70" cy="20" r="3" fill="currentColor" opacity="0.7" />
      <circle cx="80" cy="35" r="2" fill="currentColor" opacity="0.5" />
      <circle cx="75" cy="50" r="2.5" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function MosqueIllustration({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main Dome */}
      <ellipse cx="100" cy="80" rx="40" ry="30" fill="currentColor" opacity="0.15" />
      
      {/* Minarets */}
      <rect x="30" y="60" width="12" height="80" fill="currentColor" opacity="0.1" />
      <rect x="158" y="60" width="12" height="80" fill="currentColor" opacity="0.1" />
      
      {/* Minaret Tops */}
      <circle cx="36" cy="55" r="8" fill="currentColor" opacity="0.15" />
      <circle cx="164" cy="55" r="8" fill="currentColor" opacity="0.15" />
      
      {/* Main Building */}
      <rect x="50" y="100" width="100" height="60" fill="currentColor" opacity="0.1" rx="5" />
      
      {/* Entrance Arc */}
      <path d="M 85 130 Q 100 115 115 130 L 115 160 L 85 160 Z" fill="currentColor" opacity="0.05" />
      
      {/* Decorative Stars */}
      <circle cx="70" cy="120" r="2" fill="currentColor" opacity="0.2" />
      <circle cx="130" cy="120" r="2" fill="currentColor" opacity="0.2" />
    </svg>
  );
}

export function KaabaIllustration({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main Kaaba Structure */}
      <rect x="60" y="70" width="80" height="80" fill="currentColor" opacity="0.15" rx="2" />
      
      {/* Gold Band */}
      <rect x="60" y="100" width="80" height="15" fill="currentColor" opacity="0.25" />
      
      {/* Door */}
      <rect x="85" y="110" width="30" height="40" fill="currentColor" opacity="0.1" />
      
      {/* Decorative Corner */}
      <circle cx="135" cy="85" r="5" fill="currentColor" opacity="0.3" />
      
      {/* Surrounding circles (people) */}
      <circle cx="40" cy="120" r="4" fill="currentColor" opacity="0.1" />
      <circle cx="50" cy="135" r="4" fill="currentColor" opacity="0.1" />
      <circle cx="150" cy="125" r="4" fill="currentColor" opacity="0.1" />
      <circle cx="160" cy="140" r="4" fill="currentColor" opacity="0.1" />
    </svg>
  );
}

export function FloatingStars({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <div className="absolute top-12 right-12 w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
      <div className="absolute top-24 right-24 w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
      <div className="absolute top-16 left-16 w-1 h-1 bg-[#C19A6B] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-32 left-32 w-2 h-2 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-20 left-1/2 w-1.5 h-1.5 bg-[#D4AF37]/70 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
    </div>
  );
}

export function GlowingOrb({ className = "", color = "from-[#D4AF37] to-[#C19A6B]" }: { className?: string; color?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${color} rounded-full blur-2xl opacity-20 animate-pulse`} />
      <div className={`relative bg-gradient-to-br ${color} rounded-full`} />
    </div>
  );
}

export function WavePattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 1200 120" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path 
        d="M0,50 Q300,20 600,50 T1200,50 L1200,120 L0,120 Z" 
        fill="currentColor"
        opacity="0.1"
      />
      <path 
        d="M0,60 Q300,30 600,60 T1200,60 L1200,120 L0,120 Z" 
        fill="currentColor"
        opacity="0.05"
      />
    </svg>
  );
}
