import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";

interface FigureCardProps {
  id: string;
  name: string;
  title: string;
  category: string;
  onClick: () => void;
  index: number;
}

export function FigureCard({ id, name, title, category, onClick, index }: FigureCardProps) {
  // Prophet Muhammad - Staff with divine light
  if (id === "muhammad") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        onClick={onClick}
        className="relative h-44 rounded-[2rem] overflow-hidden cursor-pointer group"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2332] via-[#243040] to-[#2a3848]" />
        
        {/* Starry background */}
        <div className="absolute inset-0">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#D4AF37] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.3 + Math.random() * 0.4,
              }}
              animate={{
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Glowing crescent moon */}
        <motion.div
          className="absolute top-8 right-24 w-12 h-12 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(212,175,55,0.6) 0%, rgba(212,175,55,0.2) 50%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
        />
        <div className="absolute top-10 right-26 w-10 h-10 rounded-full bg-[#D4AF37] opacity-70" />

        {/* Divine Staff Illustration */}
        <svg
          className="absolute right-8 top-0 bottom-0 w-32 h-full opacity-80"
          viewBox="0 0 100 180"
          fill="none"
        >
          {/* Staff */}
          <motion.path
            d="M 50 30 Q 52 90 50 160"
            stroke="#D4AF37"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
          
          {/* Glowing top */}
          <motion.circle
            cx="50"
            cy="25"
            r="8"
            fill="#D4AF37"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.7 }}
          />
          <motion.circle
            cx="50"
            cy="25"
            r="12"
            fill="#D4AF37"
            opacity="0.3"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </svg>

        {/* Content */}
        <div className="relative h-full p-6 flex flex-col justify-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-[#E8DCC8] text-2xl mb-1">{name}</h3>
            <p className="text-[#D4AF37] text-sm">{title}</p>
          </motion.div>
        </div>

        {/* Arrow */}
        <motion.div
          className="absolute right-6 top-1/2 -translate-y-1/2"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronRight className="w-6 h-6 text-[#D4AF37]" />
        </motion.div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/5 to-[#D4AF37]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.div>
    );
  }

  // Prophet Ibrahim - Fire/Flame
  if (id === "ibrahim") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        onClick={onClick}
        className="relative h-44 rounded-[2rem] overflow-hidden cursor-pointer group"
      >
        {/* Background gradient - earthy/fire tones */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#4a3428] via-[#5a4438] to-[#6a5448]" />
        
        {/* Fire particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-[#D4AF37]"
              style={{
                left: `${20 + Math.random() * 30}%`,
                bottom: `${10 + Math.random() * 20}%`,
              }}
              animate={{
                y: [-20, -80],
                opacity: [1, 0],
                scale: [1, 0.5],
              }}
              transition={{
                duration: 1.5 + Math.random(),
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Fire Illustration */}
        <div className="absolute left-8 bottom-8 w-28 h-32">
          {/* Fire base */}
          <svg viewBox="0 0 100 120" className="w-full h-full">
            {/* Main flame */}
            <motion.path
              d="M 50 100 Q 30 80, 35 50 Q 40 30, 50 10 Q 60 30, 65 50 Q 70 80, 50 100 Z"
              fill="url(#fireGradient1)"
              animate={{
                d: [
                  "M 50 100 Q 30 80, 35 50 Q 40 30, 50 10 Q 60 30, 65 50 Q 70 80, 50 100 Z",
                  "M 50 100 Q 28 75, 33 48 Q 38 25, 50 5 Q 62 25, 67 48 Q 72 75, 50 100 Z",
                  "M 50 100 Q 30 80, 35 50 Q 40 30, 50 10 Q 60 30, 65 50 Q 70 80, 50 100 Z",
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
            
            {/* Inner flame */}
            <motion.path
              d="M 50 90 Q 40 75, 42 55 Q 45 40, 50 25 Q 55 40, 58 55 Q 60 75, 50 90 Z"
              fill="url(#fireGradient2)"
              animate={{
                d: [
                  "M 50 90 Q 40 75, 42 55 Q 45 40, 50 25 Q 55 40, 58 55 Q 60 75, 50 90 Z",
                  "M 50 90 Q 38 72, 40 52 Q 43 35, 50 20 Q 57 35, 60 52 Q 62 72, 50 90 Z",
                  "M 50 90 Q 40 75, 42 55 Q 45 40, 50 25 Q 55 40, 58 55 Q 60 75, 50 90 Z",
                ],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
              }}
            />

            {/* Small dove/bird above fire */}
            <motion.path
              d="M 45 5 Q 50 0, 55 5 M 50 5 L 50 8"
              stroke="#E8DCC8"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{
                y: [-2, 2, -2],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />

            <defs>
              <linearGradient id="fireGradient1" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#C19A6B" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#F4D03F" />
              </linearGradient>
              <linearGradient id="fireGradient2" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#F4D03F" />
                <stop offset="100%" stopColor="#FFF8DC" />
              </linearGradient>
            </defs>
          </svg>

          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full blur-2xl"
            style={{
              background: "radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)",
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </div>

        {/* Content */}
        <div className="relative h-full p-6 pl-40 flex flex-col justify-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-[#E8DCC8] text-2xl mb-1">{name}</h3>
            <p className="text-[#D4AF37] text-sm">{title}</p>
          </motion.div>
        </div>

        {/* Arrow */}
        <motion.div
          className="absolute right-6 top-1/2 -translate-y-1/2"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronRight className="w-6 h-6 text-[#D4AF37]" />
        </motion.div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/5 to-[#D4AF37]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.div>
    );
  }

  // Prophet Nuh - Ark/Boat
  if (id === "nuh") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        onClick={onClick}
        className="relative h-44 rounded-[2rem] overflow-hidden cursor-pointer group"
      >
        {/* Background gradient - oceanic */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2a4050] via-[#3a5060] to-[#4a6070]" />
        
        {/* Water waves */}
        <svg className="absolute bottom-0 left-0 right-0 h-24" viewBox="0 0 400 100" preserveAspectRatio="none">
          <motion.path
            d="M0,50 Q100,30 200,50 T400,50 L400,100 L0,100 Z"
            fill="rgba(42, 64, 80, 0.6)"
            animate={{
              d: [
                "M0,50 Q100,30 200,50 T400,50 L400,100 L0,100 Z",
                "M0,50 Q100,70 200,50 T400,50 L400,100 L0,100 Z",
                "M0,50 Q100,30 200,50 T400,50 L400,100 L0,100 Z",
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          />
          <motion.path
            d="M0,60 Q100,40 200,60 T400,60 L400,100 L0,100 Z"
            fill="rgba(58, 80, 96, 0.4)"
            animate={{
              d: [
                "M0,60 Q100,40 200,60 T400,60 L400,100 L0,100 Z",
                "M0,60 Q100,80 200,60 T400,60 L400,100 L0,100 Z",
                "M0,60 Q100,40 200,60 T400,60 L400,100 L0,100 Z",
              ],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: 0.5,
            }}
          />
        </svg>

        {/* Ark Illustration */}
        <div className="absolute right-12 top-12 w-36">
          <svg viewBox="0 0 140 80" className="w-full">
            {/* Ark hull */}
            <motion.path
              d="M 20 50 Q 10 50, 10 40 L 10 30 L 130 30 L 130 40 Q 130 50, 120 50 Z"
              fill="#3a2a1a"
              stroke="#2a1a0a"
              strokeWidth="2"
              initial={{ y: 0 }}
              animate={{ y: [-3, 3, -3] }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
            
            {/* Ark top structure */}
            <motion.rect
              x="30"
              y="15"
              width="80"
              height="15"
              rx="2"
              fill="#4a3a2a"
              stroke="#2a1a0a"
              strokeWidth="1.5"
              initial={{ y: 0 }}
              animate={{ y: [-3, 3, -3] }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />
            
            {/* Windows */}
            <motion.rect
              x="45"
              y="20"
              width="6"
              height="6"
              fill="#D4AF37"
              opacity="0.6"
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.rect
              x="60"
              y="20"
              width="6"
              height="6"
              fill="#D4AF37"
              opacity="0.6"
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
            />
            <motion.rect
              x="75"
              y="20"
              width="6"
              height="6"
              fill="#D4AF37"
              opacity="0.6"
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
            />

            {/* Quran/Book symbol circle on left */}
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <circle
                cx="25"
                cy="50"
                r="18"
                fill="#1a2838"
                stroke="#D4AF37"
                strokeWidth="2"
              />
              <circle
                cx="25"
                cy="50"
                r="13"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="1"
                strokeDasharray="2,2"
              />
              {/* Book icon */}
              <rect
                x="19"
                y="44"
                width="12"
                height="12"
                rx="1"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="1.5"
              />
              <line x1="21" y1="47" x2="29" y2="47" stroke="#D4AF37" strokeWidth="1" />
              <line x1="21" y1="50" x2="29" y2="50" stroke="#D4AF37" strokeWidth="1" />
              <line x1="21" y1="53" x2="27" y2="53" stroke="#D4AF37" strokeWidth="1" />
            </motion.g>
          </svg>
        </div>

        {/* Rain drops */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-3 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${-10 + Math.random() * 50}%`,
            }}
            animate={{
              y: [0, 150],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 1 + Math.random() * 0.5,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}

        {/* Content */}
        <div className="relative h-full p-6 flex flex-col justify-center">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-[#E8DCC8] text-2xl mb-1">{name}</h3>
            <p className="text-[#D4AF37] text-sm">{title}</p>
          </motion.div>
        </div>

        {/* Arrow */}
        <motion.div
          className="absolute right-6 top-1/2 -translate-y-1/2"
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronRight className="w-6 h-6 text-[#D4AF37]" />
        </motion.div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/5 to-[#D4AF37]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.div>
    );
  }

  // Default card for other figures
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={onClick}
      className="relative h-44 rounded-[2rem] overflow-hidden cursor-pointer group"
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 ${
        category === "Prophet" ? "bg-gradient-to-br from-[#1a2332] via-[#243040] to-[#2a3848]" :
        category === "Companion" ? "bg-gradient-to-br from-[#3a2838] via-[#4a3848] to-[#5a4858]" :
        "bg-gradient-to-br from-[#2a3a28] via-[#3a4a38] to-[#4a5a48]"
      }`} />
      
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 right-4 w-32 h-32 border-2 border-[#D4AF37] rounded-full" />
        <div className="absolute bottom-4 right-12 w-20 h-20 border-2 border-[#D4AF37] rounded-full" />
      </div>

      {/* Content */}
      <div className="relative h-full p-6 flex flex-col justify-center">
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-[#E8DCC8] text-2xl mb-1">{name}</h3>
          <p className="text-[#D4AF37] text-sm">{title}</p>
        </motion.div>
      </div>

      {/* Arrow */}
      <motion.div
        className="absolute right-6 top-1/2 -translate-y-1/2"
        animate={{ x: [0, 5, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <ChevronRight className="w-6 h-6 text-[#D4AF37]" />
      </motion.div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37]/0 via-[#D4AF37]/5 to-[#D4AF37]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}
