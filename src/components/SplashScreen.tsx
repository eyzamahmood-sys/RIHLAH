import { useEffect, useRef, useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { useLanguage } from "../contexts/LanguageContext";
import logoImage from "figma:asset/c9ede5b1664e8c6c7b3b73828907a1363df7ebdb.png";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === 'dark';
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [processedImage, setProcessedImage] = useState<string>("");
  
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      
      canvas.width = img.width;
      canvas.height = img.height;
      
      ctx.drawImage(img, 0, 0);
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      
      // Remove black background (pixels that are very dark)
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // If pixel is very dark (close to black), make it transparent
        if (r < 30 && g < 30 && b < 30) {
          data[i + 3] = 0; // Set alpha to 0 (transparent)
        }
      }
      
      ctx.putImageData(imageData, 0, 0);
      setProcessedImage(canvas.toDataURL());
    };
    img.src = logoImage;
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#0F1A28] flex items-center justify-center z-50 overflow-hidden">
      {/* Hidden canvas for image processing */}
      <canvas ref={canvasRef} className="hidden" />
      
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => {
          const colors = ['#D4AF37', '#6BB2C8', '#E8D5A8', '#5B9FB5'];
          const randomColor = colors[Math.floor(Math.random() * colors.length)];
          return (
            <div
              key={`particle-${i}`}
              className="absolute rounded-full animate-float-slow"
              style={{
                backgroundColor: randomColor,
                width: Math.random() > 0.7 ? '3px' : '2px',
                height: Math.random() > 0.7 ? '3px' : '2px',
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                opacity: 0.3 + Math.random() * 0.4
              }}
            />
          );
        })}
      </div>

      {/* Content Container */}
      <div className="flex flex-col items-center gap-8 animate-fade-in relative z-10">
        {/* Logo with Animated Glow */}
        <div className="relative">
          {/* Outer Glow Ring - Golden */}
          <div className="absolute inset-0 rounded-full animate-glow-pulse">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#D4AF37]/30 to-[#E8D5A8]/20 blur-3xl scale-150" />
          </div>
          
          {/* Secondary Glow Ring - Teal */}
          <div className="absolute inset-0 rounded-full animate-glow-pulse-delayed">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#6BB2C8]/20 to-[#5B9FB5]/10 blur-2xl scale-125" />
          </div>

          {/* Logo Image */}
          <div className="relative animate-logo-entrance">
            {processedImage ? (
              <img
                src={processedImage}
                alt="Rihlah Logo"
                className="w-72 h-72 object-contain"
                style={{
                  filter: 'drop-shadow(0 0 40px rgba(212, 175, 55, 0.4)) drop-shadow(0 0 80px rgba(107, 178, 200, 0.2))'
                }}
              />
            ) : (
              <div className="w-72 h-72" />
            )}
          </div>

          {/* Rotating Accent Ring */}
          <div className="absolute inset-0 flex items-center justify-center animate-rotate-slow">
            <div className="w-[320px] h-[320px] rounded-full border border-[#D4AF37]/20 border-dashed" />
          </div>
        </div>

        {/* Rihlah Text - Elegant Styling */}
        <div className="flex flex-col items-center gap-4 animate-text-entrance">
          <h1 
            className="text-7xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#E8D5A8] via-[#D4AF37] to-[#6BB2C8] animate-text-shimmer"
            style={{ 
              fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
              letterSpacing: '0.15em',
              textShadow: '0 0 60px rgba(212, 175, 55, 0.5), 0 0 90px rgba(107, 178, 200, 0.3)',
              fontWeight: '700',
              backgroundSize: '200% auto'
            }}
          >
            RIHLAH
          </h1>
          
          {/* Decorative Underline with Gradient */}
          <div className="flex items-center gap-3 animate-fade-in-delay-2">
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-[#6BB2C8] animate-expand-line" />
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#6BB2C8] animate-pulse-gold" />
            <div className="w-16 h-[2px] bg-gradient-to-l from-transparent via-[#6BB2C8] to-[#D4AF37] animate-expand-line" />
          </div>

          <p 
            className="text-sm tracking-[0.4em] text-[#C19A6B] animate-fade-in-delay-2 uppercase"
            style={{ 
              fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
              letterSpacing: '0.4em',
              textShadow: '0 0 20px rgba(212, 175, 55, 0.3)',
              fontWeight: '400'
            }}
          >
            {t.splash.yourSacredJourney}
          </p>
        </div>

        {/* Elegant loading dots with dual colors */}
        <div className="flex gap-3 animate-fade-in-delay-3">
          <div className="w-2.5 h-2.5 bg-gradient-to-r from-[#D4AF37] to-[#E8D5A8] rounded-full animate-bounce-dot" style={{ animationDelay: '0ms' }} />
          <div className="w-2.5 h-2.5 bg-gradient-to-r from-[#E8D5A8] to-[#6BB2C8] rounded-full animate-bounce-dot" style={{ animationDelay: '200ms' }} />
          <div className="w-2.5 h-2.5 bg-gradient-to-r from-[#6BB2C8] to-[#5B9FB5] rounded-full animate-bounce-dot" style={{ animationDelay: '400ms' }} />
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes logo-entrance {
          0% { 
            opacity: 0;
            transform: scale(0.5) rotate(-10deg);
            filter: blur(10px);
          }
          60% {
            transform: scale(1.1) rotate(2deg);
          }
          100% { 
            opacity: 1;
            transform: scale(1) rotate(0deg);
            filter: blur(0px);
          }
        }

        @keyframes glow-pulse {
          0%, 100% { 
            opacity: 0.4;
            transform: scale(1);
          }
          50% { 
            opacity: 0.8;
            transform: scale(1.2);
          }
        }

        @keyframes glow-pulse-delayed {
          0%, 100% { 
            opacity: 0.3;
            transform: scale(1) rotate(0deg);
          }
          50% { 
            opacity: 0.6;
            transform: scale(1.15) rotate(180deg);
          }
        }

        @keyframes rotate-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes text-entrance {
          0% { 
            opacity: 0;
            transform: translateY(20px);
            filter: blur(8px);
          }
          100% { 
            opacity: 1;
            transform: translateY(0);
            filter: blur(0px);
          }
        }

        @keyframes text-shimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }

        @keyframes expand-line {
          0% { 
            transform: scaleX(0);
            opacity: 0;
          }
          100% { 
            transform: scaleX(1);
            opacity: 1;
          }
        }

        @keyframes pulse-gold {
          0%, 100% { 
            opacity: 0.7;
            transform: scale(1);
          }
          50% { 
            opacity: 1;
            transform: scale(1.3);
          }
        }

        @keyframes bounce-dot {
          0%, 100% { 
            transform: translateY(0);
            opacity: 0.7;
          }
          50% { 
            transform: translateY(-8px);
            opacity: 1;
          }
        }

        .animate-fade-in {
          animation: fade-in 1.2s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-in-delay-2 {
          animation: fade-in 1s ease-out 0.8s forwards;
          opacity: 0;
        }

        .animate-fade-in-delay-3 {
          animation: fade-in 1s ease-out 1.2s forwards;
          opacity: 0;
        }

        .animate-logo-entrance {
          animation: logo-entrance 1.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
          opacity: 0;
        }

        .animate-glow-pulse {
          animation: glow-pulse 3s ease-in-out infinite;
        }

        .animate-glow-pulse-delayed {
          animation: glow-pulse-delayed 4s ease-in-out infinite;
        }

        .animate-rotate-slow {
          animation: rotate-slow 20s linear infinite;
        }

        .animate-text-entrance {
          animation: text-entrance 1.2s ease-out 0.5s forwards;
          opacity: 0;
        }

        .animate-text-shimmer {
          animation: text-shimmer 3s ease-in-out infinite;
        }

        .animate-expand-line {
          animation: expand-line 1s ease-out 0.9s forwards;
          transform-origin: center;
          transform: scaleX(0);
        }

        .animate-pulse-gold {
          animation: pulse-gold 2s ease-in-out infinite;
        }

        .animate-bounce-dot {
          animation: bounce-dot 1.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
