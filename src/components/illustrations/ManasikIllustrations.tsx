import { motion } from "motion/react";

// Ihram Illustration
export function IhramIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background Circle */}
      <motion.circle
        cx="100"
        cy="100"
        r="90"
        fill="#F5EFE6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      />
      
      {/* Person in Ihram */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {/* Body - White Ihram cloth */}
        <rect x="70" y="90" width="60" height="80" rx="5" fill="white" stroke="#D4AF37" strokeWidth="2" />
        <rect x="75" y="70" width="50" height="25" rx="5" fill="white" stroke="#D4AF37" strokeWidth="2" />
        
        {/* Head */}
        <circle cx="100" cy="50" r="18" fill="#C19A6B" />
        
        {/* Beard */}
        <path d="M 85 60 Q 100 70 115 60" fill="#8B7355" />
        
        {/* Eyes */}
        <circle cx="95" cy="48" r="2" fill="#2D1810" />
        <circle cx="105" cy="48" r="2" fill="#2D1810" />
        
        {/* Smile */}
        <path d="M 92 55 Q 100 58 108 55" stroke="#2D1810" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        
        {/* Golden trim lines */}
        <line x1="75" y1="95" x2="125" y2="95" stroke="#D4AF37" strokeWidth="1" />
        <line x1="70" y1="120" x2="130" y2="120" stroke="#D4AF37" strokeWidth="1" />
      </motion.g>
      
      {/* Sparkles */}
      {[...Array(3)].map((_, i) => (
        <motion.circle
          key={i}
          cx={60 + i * 40}
          cy={30 + i * 10}
          r="2"
          fill="#D4AF37"
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}
    </svg>
  );
}

// Tawaf Illustration - Circling the Kaaba
export function TawafIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <motion.circle
        cx="100"
        cy="100"
        r="90"
        fill="#F5EFE6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      />
      
      {/* Kaaba in center */}
      <motion.g
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Kaaba body */}
        <rect x="75" y="75" width="50" height="50" fill="#1a1a1a" stroke="#D4AF37" strokeWidth="2" />
        
        {/* Gold band */}
        <rect x="75" y="95" width="50" height="15" fill="#D4AF37" opacity="0.5" />
        
        {/* Door */}
        <rect x="90" y="105" width="20" height="20" fill="#8B7355" />
      </motion.g>
      
      {/* Circular path */}
      <motion.circle
        cx="100"
        cy="100"
        r="70"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="2"
        strokeDasharray="5,5"
        opacity="0.4"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* People doing Tawaf */}
      {[0, 90, 180, 270].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = 100 + 70 * Math.cos(rad);
        const y = 100 + 70 * Math.sin(rad);
        
        return (
          <motion.g
            key={i}
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
            style={{ transformOrigin: "100px 100px" }}
          >
            <circle cx={x} cy={y} r="6" fill="#C19A6B" />
            <circle cx={x} cy={y + 10} r="8" fill="white" stroke="#D4AF37" strokeWidth="1" />
          </motion.g>
        );
      })}
      
      {/* Arrow indicating direction */}
      <motion.path
        d="M 140 100 L 150 100 L 145 95 M 150 100 L 145 105"
        stroke="#D4AF37"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        animate={{
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
      />
    </svg>
  );
}

// Sa'i Illustration - Walking between Safa and Marwa
export function SaiIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <motion.rect
        width="200"
        height="200"
        fill="#F5EFE6"
        rx="20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
      
      {/* Safa Hill (left) */}
      <motion.g
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <path d="M 20 150 Q 40 100 60 150 Z" fill="#8B7355" />
        <circle cx="40" cy="110" r="3" fill="#D4AF37" />
        <text x="40" y="170" textAnchor="middle" fill="#2D1810" fontSize="12">Safa</text>
      </motion.g>
      
      {/* Marwa Hill (right) */}
      <motion.g
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <path d="M 140 150 Q 160 100 180 150 Z" fill="#8B7355" />
        <circle cx="160" cy="110" r="3" fill="#D4AF37" />
        <text x="160" y="170" textAnchor="middle" fill="#2D1810" fontSize="12">Marwa</text>
      </motion.g>
      
      {/* Path between them */}
      <motion.line
        x1="60"
        y1="140"
        x2="140"
        y2="140"
        stroke="#D4AF37"
        strokeWidth="3"
        strokeDasharray="8,4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      />
      
      {/* Person walking */}
      <motion.g
        animate={{
          x: [0, 80, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <circle cx="60" cy="125" r="8" fill="#C19A6B" />
        <rect x="54" y="133" width="12" height="15" rx="3" fill="white" stroke="#D4AF37" strokeWidth="1" />
        
        {/* Walking indicator - feet */}
        <motion.g
          animate={{
            scaleX: [1, -1, 1],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
          }}
          style={{ transformOrigin: "60px 148px" }}
        >
          <line x1="58" y1="148" x2="56" y2="153" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
          <line x1="62" y1="148" x2="64" y2="153" stroke="#8B7355" strokeWidth="2" strokeLinecap="round" />
        </motion.g>
      </motion.g>
      
      {/* Counter: 7 laps */}
      <motion.g
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <rect x="85" y="40" width="30" height="25" rx="8" fill="white" stroke="#D4AF37" strokeWidth="2" />
        <text x="100" y="58" textAnchor="middle" fill="#D4AF37" fontSize="16">7×</text>
      </motion.g>
    </svg>
  );
}

// Halq Illustration - Shaving/Cutting hair
export function HalqIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <motion.circle
        cx="100"
        cy="100"
        r="90"
        fill="#F5EFE6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
      />
      
      {/* Person */}
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Head */}
        <circle cx="100" cy="90" r="25" fill="#C19A6B" />
        
        {/* Face details */}
        <circle cx="92" cy="85" r="2" fill="#2D1810" />
        <circle cx="108" cy="85" r="2" fill="#2D1810" />
        <path d="M 90 95 Q 100 100 110 95" stroke="#2D1810" strokeWidth="2" fill="none" strokeLinecap="round" />
        
        {/* Body */}
        <rect x="75" y="115" width="50" height="60" rx="5" fill="white" stroke="#D4AF37" strokeWidth="2" />
      </motion.g>
      
      {/* Scissors */}
      <motion.g
        animate={{
          rotate: [0, 20, 0],
          x: [0, -5, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
        style={{ transformOrigin: "130px 70px" }}
      >
        <line x1="130" y1="70" x2="145" y2="60" stroke="#8B7355" strokeWidth="3" strokeLinecap="round" />
        <line x1="130" y1="70" x2="145" y2="80" stroke="#8B7355" strokeWidth="3" strokeLinecap="round" />
        <circle cx="130" cy="70" r="3" fill="#D4AF37" />
      </motion.g>
      
      {/* Falling hair */}
      {[...Array(5)].map((_, i) => (
        <motion.line
          key={i}
          x1={120 + i * 5}
          y1={75}
          x2={120 + i * 5}
          y2={80}
          stroke="#2D1810"
          strokeWidth="1"
          strokeLinecap="round"
          animate={{
            y: [0, 40],
            opacity: [1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
      
      {/* Completion checkmark */}
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <circle cx="150" cy="140" r="20" fill="#4ade80" />
        <path d="M 142 140 L 148 146 L 158 134" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
    </svg>
  );
}

// Prayer Illustration
export function PrayerIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background */}
      <motion.rect
        width="200"
        height="200"
        fill="#F5EFE6"
        rx="20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
      
      {/* Prayer mat */}
      <motion.rect
        x="40"
        y="120"
        width="120"
        height="60"
        rx="5"
        fill="#8B7355"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.2 }}
        style={{ transformOrigin: "100px 150px" }}
      />
      
      {/* Mat pattern */}
      <rect x="40" y="120" width="120" height="60" rx="5" fill="url(#matPattern)" opacity="0.3" />
      
      <defs>
        <pattern id="matPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="10" cy="10" r="2" fill="#D4AF37" />
        </pattern>
      </defs>
      
      {/* Person in sujood (prostration) */}
      <motion.g
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {/* Head on ground */}
        <ellipse cx="100" cy="110" rx="15" ry="8" fill="#C19A6B" />
        
        {/* Back */}
        <path d="M 100 110 Q 90 95 85 85" stroke="#D4AF37" strokeWidth="15" strokeLinecap="round" fill="none" />
        
        {/* Arms */}
        <line x1="85" y1="105" x2="70" y2="115" stroke="#C19A6B" strokeWidth="6" strokeLinecap="round" />
        <line x1="115" y1="105" x2="130" y2="115" stroke="#C19A6B" strokeWidth="6" strokeLinecap="round" />
      </motion.g>
      
      {/* Duas floating up */}
      {[...Array(3)].map((_, i) => (
        <motion.text
          key={i}
          x={90 + i * 10}
          y={60}
          fill="#D4AF37"
          fontSize="20"
          opacity="0.6"
          animate={{
            y: [60, 20],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.8,
          }}
        >
          ✨
        </motion.text>
      ))}
      
      {/* "2 Rak'ah" indicator */}
      <motion.g
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.8 }}
      >
        <circle cx="40" cy="40" r="25" fill="white" stroke="#D4AF37" strokeWidth="2" />
        <text x="40" y="48" textAnchor="middle" fill="#D4AF37" fontSize="18">2</text>
      </motion.g>
    </svg>
  );
}

// Completion/Success Illustration
export function CompletionIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Burst background */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "100px 100px" }}
      >
        {[...Array(12)].map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const x1 = 100 + 60 * Math.cos(angle);
          const y1 = 100 + 60 * Math.sin(angle);
          const x2 = 100 + 90 * Math.cos(angle);
          const y2 = 100 + 90 * Math.sin(angle);
          
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#D4AF37"
              strokeWidth="2"
              opacity="0.3"
            />
          );
        })}
      </motion.g>
      
      {/* Center circle */}
      <motion.circle
        cx="100"
        cy="100"
        r="50"
        fill="#4ade80"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200 }}
      />
      
      {/* Checkmark */}
      <motion.path
        d="M 75 100 L 90 115 L 125 80"
        stroke="white"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      />
      
      {/* Sparkles */}
      {[...Array(8)].map((_, i) => {
        const angle = (i * 45 * Math.PI) / 180;
        const x = 100 + 70 * Math.cos(angle);
        const y = 100 + 70 * Math.sin(angle);
        
        return (
          <motion.text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            fill="#D4AF37"
            fontSize="20"
            animate={{
              scale: [0.8, 1.2, 0.8],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            ✨
          </motion.text>
        );
      })}
    </svg>
  );
}
