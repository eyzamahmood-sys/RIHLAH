import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  ChevronLeft,
  MapPin,
  Star,
  Sparkles,
  Clock,
  Users,
  Heart,
  MessageCircle,
  Navigation,
  Info
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { LeafletMap } from "./LeafletMap";
import { useState, useRef } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { motion, useScroll, useTransform } from "motion/react";
import { locations, getLocationsByCategory } from "../data/locations";
import imgMasjidNabawi from "figma:asset/901956ce8e8c5cef718687e22874fbd33d542582.png";
import imgArRawdah from "figma:asset/9272e74c6474a90756caf1c613bc1d1153699f57.png";
import imgMasjidQuba from "figma:asset/0a31faa1253c2124ce47ab01c10a6e318c8e4a09.png";
import imgJannatAlBaqi from "figma:asset/f96982ea85fc941eda1eb207c1551a1887c3bb69.png";
import imgKaabah from "figma:asset/14a3fe2564e90326f2fa54d8f1428484c07169d6.png";
import imgMasjidHaram from "figma:asset/06010556978dbccfc61a8a401010d5cb1c0964d5.png";
import imgBlackStone from "figma:asset/d379991cf42fbf38559dd81e31f9664feb132654.png";
import imgSafaMarwah from "figma:asset/9fd498991095f015831454770374e28588977c3a.png";
import imgArafat from "figma:asset/969909b1fdfaa817aacf9070bf69cb3e1ca1bfe9.png";
import imgMina from "figma:asset/5562c7acd41b7605c44c4aa4571d3b4b538a7869.png";

// Animated Kaabah Background Illustration
function KaabahBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.15, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity, scale, y }}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Large Kaabah Illustration SVG */}
      <svg
        viewBox="0 0 400 400"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 opacity-20 dark:opacity-10"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Kaabah Cube */}
        <motion.g
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          {/* Back face */}
          <path
            d="M 150 120 L 250 120 L 230 140 L 170 140 Z"
            fill="#2D2D2D"
            stroke="#D4AF37"
            strokeWidth="1"
          />
          
          {/* Left face */}
          <path
            d="M 150 120 L 170 140 L 170 260 L 150 280 Z"
            fill="#1A1A1A"
            stroke="#D4AF37"
            strokeWidth="1"
          />
          
          {/* Right face */}
          <path
            d="M 250 120 L 230 140 L 230 260 L 250 280 Z"
            fill="#262626"
            stroke="#D4AF37"
            strokeWidth="1"
          />
          
          {/* Front face (main) */}
          <path
            d="M 170 140 L 230 140 L 230 260 L 170 260 Z"
            fill="#0D0D0D"
            stroke="#D4AF37"
            strokeWidth="2"
          />
          
          {/* Gold band (Kiswah pattern) */}
          <rect
            x="170"
            y="180"
            width="60"
            height="30"
            fill="#D4AF37"
            opacity="0.3"
          />
          
          {/* Door */}
          <rect
            x="185"
            y="210"
            width="30"
            height="50"
            fill="#8B7355"
            stroke="#D4AF37"
            strokeWidth="1"
          />
          
          {/* Decorative Islamic patterns */}
          {[...Array(3)].map((_, i) => (
            <motion.circle
              key={i}
              cx={190 + i * 10}
              cy={195}
              r="2"
              fill="#D4AF37"
              animate={{
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3
              }}
            />
          ))}
        </motion.g>

        {/* Circling pilgrims */}
        {[...Array(8)].map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const radius = 100;
          const cx = 200 + Math.cos(angle) * radius;
          const cy = 220 + Math.sin(angle) * radius * 0.5;
          
          return (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r="3"
              fill="#D4AF37"
              opacity="0.4"
              animate={{
                cx: 200 + Math.cos(angle + scrollYProgress.get() * Math.PI * 2) * radius,
                cy: 220 + Math.sin(angle + scrollYProgress.get() * Math.PI * 2) * radius * 0.5,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          );
        })}

        {/* Floating stars/sparkles */}
        {[...Array(20)].map((_, i) => (
          <motion.circle
            key={`star-${i}`}
            cx={50 + (i * 17) % 300}
            cy={50 + (i * 23) % 150}
            r="1"
            fill="#D4AF37"
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.2
            }}
          />
        ))}

        {/* Radial light rays */}
        <motion.g
          animate={{
            rotate: [0, 360]
          }}
          transition={{
            duration: 60,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ transformOrigin: "200px 200px" }}
        >
          {[...Array(12)].map((_, i) => {
            const angle = (i / 12) * 360;
            return (
              <line
                key={`ray-${i}`}
                x1="200"
                y1="200"
                x2={200 + Math.cos((angle * Math.PI) / 180) * 150}
                y2={200 + Math.sin((angle * Math.PI) / 180) * 150}
                stroke="#D4AF37"
                strokeWidth="0.5"
                opacity="0.1"
              />
            );
          })}
        </motion.g>
      </svg>

      {/* Decorative corner ornaments */}
      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-10 right-10 w-20 h-20 border-2 border-[#D4AF37]/10 rounded-full"
      />
      <motion.div
        animate={{
          rotate: [360, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-10 left-10 w-16 h-16 border-2 border-[#D4AF37]/10 rounded-full"
      />
    </motion.div>
  );
}

interface JourneyMapProps {
  onBack: () => void;
  onNavigate?: (view: string) => void;
}

export function JourneyMap({ onBack, onNavigate }: JourneyMapProps) {
  const { t } = useLanguage();
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("mecca");

  // Get accurate locations from data
  const makkahLocations = locations.filter(loc => 
    loc.category === 'makkah' || loc.category === 'makkah-historical' || loc.category === 'hajj-specific'
  );
  const madinahLocations = locations.filter(loc => 
    loc.category === 'madinah' || loc.category === 'madinah-historical'
  );

  // Helper function to highlight and make figure names clickable
  const renderHistoryText = (text: string) => {
    const figureMap: Record<string, string> = {
      'Prophet Adam (AS)': 'adam',
      'Prophet Ibrahim (AS)': 'ibrahim',
      'Prophet Ismail (AS)': 'ismail',
      'Prophet Muhammad ﷺ': 'muhammad',
      'Caliph Umar ibn al-Khattab (RA)': 'umar',
      'Abdul-Muttalib': 'abdul-muttalib',
      'Siti Hajar': 'hajar'
    };

    let result = text;
    const parts: { text: string; figureId?: string }[] = [];
    let lastIndex = 0;

    // Find all figure mentions
    const matches: { name: string; id: string; index: number }[] = [];
    Object.entries(figureMap).forEach(([name, id]) => {
      const index = text.indexOf(name);
      if (index !== -1) {
        matches.push({ name, id, index });
      }
    });

    // Sort by index to process in order
    matches.sort((a, b) => a.index - b.index);

    if (matches.length === 0) {
      return <span>{text}</span>;
    }

    // Build parts array
    matches.forEach((match, i) => {
      // Add text before this match
      if (match.index > lastIndex) {
        parts.push({ text: text.substring(lastIndex, match.index) });
      }
      // Add the matched figure name
      parts.push({ text: match.name, figureId: match.id });
      lastIndex = match.index + match.name.length;
    });

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push({ text: text.substring(lastIndex) });
    }

    return (
      <>
        {parts.map((part, i) => 
          part.figureId ? (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                onNavigate?.(`historical-figures-${part.figureId}`);
              }}
              className="text-[#D4AF37] hover:text-[#C19A6B] underline decoration-dotted underline-offset-2 transition-colors font-medium"
            >
              {part.text}
            </button>
          ) : (
            <span key={i}>{part.text}</span>
          )
        )}
      </>
    );
  };

  // Comprehensive location data combining map and detailed info
  const meccaPlaces = [
    {
      id: "kaaba",
      name: t.learnYourSite.kaaba,
      arabic: "الكعبة المشرفة",
      tagline: "The House of Allah",
      description: "The holiest site in Islam and the direction of prayer",
      position: { x: 50, y: 50 },
      icon: "⬛",
      color: "from-[#2D1810] to-[#4A2F1F]",
      image: imgKaabah,
      significance: [
        t.learnYourSite.kaabaDesc,
        "Direction of prayer (Qibla) for over 1.8 billion Muslims worldwide",
        "Rebuilt by Prophet Ibrahim (AS) and his son Ismail (AS) on foundations laid by Prophet Adam (AS)",
        "Covered with the Kiswah, a black and gold silk cloth replaced annually during Hajj"
      ],
      location: {
        city: "Mecca (Makkah al-Mukarramah)",
        country: "Saudi Arabia",
        coordinates: "21.4225° N, 39.8262° E",
        within: "Masjid al-Haram (The Grand Mosque)"
      },
      dimensions: {
        height: "13.1 meters (43 feet)",
        base: "11.03m x 12.86m approximately",
        corners: "Four corners aligned with cardinal directions"
      },
      rituals: [
        "Tawaf: Circling the Kaabah seven times counterclockwise",
        "Touching or kissing the Black Stone (Hajar al-Aswad) if possible",
        "Praying two rak'ahs at Maqam Ibrahim after Tawaf",
        "Making Dua while facing the Kaabah"
      ],
      history: [
        "Originally built by Prophet Adam (AS) according to Islamic tradition",
        "Rebuilt by Prophet Ibrahim (AS) and Ismail (AS) around 2000 BCE",
        "Purified by Prophet Muhammad ﷺ in 630 CE, removing idols",
        "Renovated and maintained throughout Islamic history"
      ]
    },
    {
      id: "masjid-haram",
      name: t.learnYourSite.masjidHaram,
      arabic: "المسجد الحرام",
      tagline: "The Sacred Mosque",
      description: "The most sacred mosque in Islam surrounding the Kaaba",
      position: { x: 48, y: 52 },
      icon: "🕌",
      color: "from-[#4A2F1F] to-[#6B5B4A]",
      image: imgMasjidHaram,
      significance: [
        t.learnYourSite.masjidHaramDesc,
        "The most sacred mosque in Islam where prayers are multiplied 100,000 times",
        "Can accommodate over 4 million worshippers during Hajj season",
        "A place where no violence is permitted and even plants cannot be uprooted"
      ],
      location: {
        city: "Mecca (Makkah al-Mukarramah)",
        country: "Saudi Arabia",
        coordinates: "21.4225° N, 39.8262° E",
        within: "Heart of Mecca, surrounded by hotels and facilities"
      },
      dimensions: {
        area: "400,000 square meters (indoor and outdoor)",
        capacity: "4 million worshippers during Hajj",
        minarets: "13 minarets, each over 89 meters tall",
        expansion: "Continuous expansion projects since 1982"
      },
      rituals: [
        "Entering with right foot and reciting the Dua for entering mosque",
        "Performing Tawaf around the Kaaba",
        "Praying Salah with multiplication of rewards",
        "Drinking Zamzam water",
        "Making Dua and seeking forgiveness"
      ],
      history: [
        "Originally a small open area around the Kaaba",
        "First expanded during the reign of Caliph Umar ibn al-Khattab (RA)",
        "Major expansions by Abbasid and Ottoman caliphs",
        "Modern expansions by Saudi government (1955, 1988, 2007, ongoing)",
        "Site of numerous historical events during the life of Prophet Muhammad ﷺ"
      ]
    },
    {
      id: "blackstone",
      name: "Black Stone",
      arabic: "الحجر الأسود",
      tagline: "The Sacred Stone from Paradise",
      description: "Sacred stone set into the eastern corner of the Kaaba",
      position: { x: 53, y: 48 },
      icon: "⚫",
      color: "from-[#4A2F1F] to-[#2D1810]",
      image: imgBlackStone,
      significance: [
        "Starting point of Tawaf and a blessed stone from Paradise",
        "Marks the beginning and end of each circuit during Tawaf",
        "According to tradition, descended from Paradise as white stone",
        "Turned black from absorbing the sins of those who touch it"
      ],
      location: {
        city: "Mecca (Makkah al-Mukarramah)",
        country: "Saudi Arabia",
        coordinates: "21.4225° N, 39.8262° E",
        within: "Eastern corner of the Kaaba"
      },
      rituals: [
        "Touch or point towards it at the start of each Tawaf circuit",
        "Say 'Bismillah, Allahu Akbar' when passing it",
        "Kiss it if possible without causing harm to others",
        "Point towards it from a distance if unable to reach it"
      ],
      history: [
        "Descended from Paradise according to Islamic tradition",
        "Placed by Prophet Ibrahim (AS) in the corner of the Kaaba",
        "Stolen temporarily in 930 CE and returned 23 years later",
        "Currently set in a silver frame to hold the fragments together"
      ]
    },
    {
      id: "safa",
      name: "Safa",
      arabic: "الصفا",
      tagline: "Starting Point of Sa'i",
      description: "Starting point of Sa'i between Safa and Marwah",
      position: { x: 30, y: 65 },
      icon: "🏔️",
      color: "from-[#B8956A] to-[#A67C52]",
      image: imgSafaMarwah,
      significance: [
        "Part of the symbols of Allah mentioned in the Qur'an",
        "Commemorates Siti Hajar's search for water for baby Ismail",
        "Starting point of the Sa'i ritual during Hajj and Umrah",
        "A place where pilgrims make dua facing the Kaaba"
      ],
      location: {
        city: "Mecca (Makkah al-Mukarramah)",
        country: "Saudi Arabia",
        coordinates: "21.4225° N, 39.8262° E",
        within: "Mas'a gallery in Masjid al-Haram"
      },
      rituals: [
        "Begin Sa'i by facing the Kaaba and making dua",
        "Recite: 'Indeed, Safa and Marwah are among the symbols of Allah'",
        "Walk or run between Safa and Marwah seven times",
        "Make supplications during each circuit"
      ],
      history: [
        "Site where Siti Hajar climbed to search for help and water",
        "Preserved as a sacred site by Prophet Ibrahim (AS)",
        "Incorporated into Islamic pilgrimage by Prophet Muhammad ﷺ",
        "Now part of the enclosed Mas'a gallery in Masjid al-Haram"
      ]
    },
    {
      id: "arafat",
      name: "Mount Arafat",
      arabic: "جبل عرفات",
      tagline: "The Day of Hajj",
      description: "The pinnacle of Hajj where pilgrims gather",
      position: { x: 75, y: 35 },
      icon: "⛰️",
      color: "from-[#8B7355] to-[#6B5B4A]",
      image: imgArafat,
      significance: [
        "The most important day of Hajj (9th of Dhul Hijjah)",
        "Where Prophet Muhammad ﷺ delivered his Farewell Sermon",
        "Place where Adam and Hawwa reunited after descending from Paradise",
        "Standing at Arafat is the essence of Hajj"
      ],
      location: {
        city: "Near Mecca",
        country: "Saudi Arabia",
        coordinates: "21.3547° N, 39.9836° E",
        within: "About 20 km southeast of Mecca"
      },
      rituals: [
        "Stand at Arafat from noon until sunset on 9th Dhul Hijjah",
        "Engage in dua, dhikr, and seeking forgiveness",
        "Listen to the Hajj sermon at Masjid Nimrah",
        "Remain in a state of remembrance and humility"
      ],
      history: [
        "Place where Adam (AS) and Hawwa reunited according to tradition",
        "Site of Prophet Muhammad's ﷺ Farewell Sermon in 632 CE",
        "Central to the Hajj pilgrimage for over 1400 years",
        "Millions gather here annually on the Day of Arafah"
      ]
    },
    {
      id: "mina",
      name: "Mina",
      arabic: "منى",
      tagline: "The City of Tents",
      description: "Where pilgrims spend days during Hajj",
      position: { x: 65, y: 45 },
      icon: "⛺",
      color: "from-[#E8B87E] to-[#D4A574]",
      image: imgMina,
      significance: [
        "Site of stoning the Jamarat (symbolic rejection of Satan)",
        "Where pilgrims perform sacrifice during Eid al-Adha",
        "Commemorates Prophet Ibrahim's (AS) rejection of Satan",
        "Known for the largest tent city in the world"
      ],
      location: {
        city: "Near Mecca",
        country: "Saudi Arabia",
        coordinates: "21.4127° N, 39.8926° E",
        within: "Between Mecca and Muzdalifah"
      },
      rituals: [
        "Stone the Jamarat pillars representing Satan",
        "Perform animal sacrifice or arrange for it",
        "Spend nights during days of Tashriq",
        "Engage in worship and remembrance of Allah"
      ],
      history: [
        "Site where Prophet Ibrahim (AS) was tested by Satan",
        "Used by pilgrims since the time of Prophet Muhammad ﷺ",
        "Modern development includes fire-resistant tents",
        "Home to the world's largest temporary settlement during Hajj"
      ]
    }
  ];

  const madinahPlaces = [
    {
      id: "masjid-nabawi",
      name: "Masjid an-Nabawi",
      arabic: "المسجد النبوي",
      tagline: "The Prophet's Mosque",
      description: "The second holiest mosque in Islam",
      position: { x: 50, y: 45 },
      icon: "🕌",
      color: "from-[#5A8F5F] to-[#3D6E41]",
      image: imgMasjidNabawi,
      significance: [
        "Second holiest mosque in Islam after Masjid al-Haram",
        "Contains the tomb of Prophet Muhammad ﷺ",
        "Built by Prophet Muhammad ﷺ and his companions",
        "Prayers here are worth 1,000 times the reward"
      ],
      location: {
        city: "Medina (Al-Madinah al-Munawwarah)",
        country: "Saudi Arabia",
        coordinates: "24.4672° N, 39.6111° E",
        within: "Heart of Medina"
      },
      rituals: [
        "Pray in the Rawdah (the blessed garden)",
        "Send salutations to the Prophet ﷺ at his tomb",
        "Visit the tombs of Abu Bakr and Umar (RA)",
        "Perform voluntary prayers and worship"
      ],
      history: [
        "Built by Prophet Muhammad ﷺ in 622 CE",
        "Originally served as both mosque and community center",
        "Expanded multiple times throughout Islamic history",
        "Contains Ar-Rawdah, a garden from Paradise"
      ]
    },
    {
      id: "rawdah",
      name: "Ar-Rawdah",
      arabic: "الروضة الشريفة",
      tagline: "A Garden from Paradise",
      description: "The blessed area between the Prophet's ﷺ pulpit and chamber",
      position: { x: 50, y: 50 },
      icon: "🌿",
      color: "from-[#6FB98F] to-[#5A9F7F]",
      image: imgArRawdah,
      significance: [
        "A garden from the gardens of Paradise",
        "Area between the Prophet's ﷺ pulpit and his chamber",
        "One of the most blessed spots on earth",
        "Place where duas are readily accepted"
      ],
      location: {
        city: "Medina",
        country: "Saudi Arabia",
        coordinates: "24.4672° N, 39.6111° E",
        within: "Inside Masjid an-Nabawi"
      },
      rituals: [
        "Pray two rak'ahs of greeting the mosque",
        "Make sincere dua and supplications",
        "Engage in dhikr and Quran recitation",
        "Reflect on the Prophet's ﷺ life and teachings"
      ],
      history: [
        "Designated by Prophet Muhammad ﷺ himself",
        "Preserved throughout Islamic history",
        "Distinguished by green carpet",
        "Visited by millions of pilgrims annually"
      ]
    },
    {
      id: "quba",
      name: "Masjid Quba",
      arabic: "مسجد قباء",
      tagline: "The First Mosque",
      description: "The first mosque built in Islam",
      position: { x: 30, y: 70 },
      icon: "🕌",
      color: "from-[#7FB8C9] to-[#5F98A9]",
      image: imgMasjidQuba,
      significance: [
        "The first mosque built in Islamic history",
        "Founded by Prophet Muhammad ﷺ upon arriving in Medina",
        "Prayer here equals the reward of an Umrah",
        "Mentioned in the Quran as the mosque founded on taqwa"
      ],
      location: {
        city: "Medina (Quba district)",
        country: "Saudi Arabia",
        coordinates: "24.4394° N, 39.6194° E",
        within: "About 5 km south of Masjid an-Nabawi"
      },
      rituals: [
        "Perform two rak'ahs of prayer (equals Umrah reward)",
        "Visit on Saturdays following the Prophet's ﷺ sunnah",
        "Make ablution before entering if possible",
        "Engage in worship and reflection"
      ],
      history: [
        "Built by Prophet Muhammad ﷺ in 622 CE",
        "Foundation stone laid by the Prophet ﷺ himself",
        "Continuously renovated and expanded",
        "Visited regularly by Prophet Muhammad ﷺ"
      ]
    },
    {
      id: "baqi",
      name: "Jannat al-Baqi",
      arabic: "جنة البقيع",
      tagline: "The Blessed Cemetery",
      description: "Sacred cemetery containing graves of the Prophet's ﷺ family",
      position: { x: 65, y: 50 },
      icon: "🪦",
      color: "from-[#9B8B7E] to-[#7F6F62]",
      image: imgJannatAlBaqi,
      significance: [
        "Resting place of many companions and family of the Prophet ﷺ",
        "Contains graves of his daughters, wives, and uncle Abbas",
        "Over 10,000 companions are buried here",
        "Blessed cemetery visited by the Prophet ﷺ regularly"
      ],
      location: {
        city: "Medina",
        country: "Saudi Arabia",
        coordinates: "24.4646° N, 39.6138° E",
        within: "Adjacent to Masjid an-Nabawi"
      },
      rituals: [
        "Visit to send salutations to the deceased",
        "Make dua for those buried there",
        "Reflect on mortality and the afterlife",
        "Follow proper Islamic etiquette when visiting"
      ],
      history: [
        "Burial ground since the time of the Prophet ﷺ",
        "Contains graves of Prophet's family members",
        "Over 10,000 companions are buried here",
        "Visited by the Prophet ﷺ regularly"
      ]
    }
  ];

  const currentPlaces = activeTab === "mecca" ? meccaPlaces : madinahPlaces;
  const selectedPlaceData = currentPlaces.find(p => p.id === selectedPlace);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5E8D8] to-background dark:from-[#0A1628] dark:to-[#1A2838] pb-24">
      {/* Header - Show back button if viewing details, otherwise show standard header */}
      {!selectedPlaceData ? (
        <div className="sticky top-0 z-20 bg-card/95 backdrop-blur-xl border-b border-border">
          <div className="px-6 py-4 flex items-center gap-4">
            <button 
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-[#F5EFE6] dark:bg-white/10 flex items-center justify-center hover:bg-[#E8D9C0] dark:hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-[#2D1810] dark:text-white" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#D4AF37]" />
                <h1 className="text-xl text-foreground">Journey Map</h1>
              </div>
              <p className="text-sm text-muted-foreground">Discover sacred destinations</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="sticky top-0 z-20 bg-card/95 backdrop-blur-xl border-b border-border">
          <div className="px-6 py-4 flex items-center gap-4">
            <button 
              onClick={() => setSelectedPlace(null)}
              className="w-10 h-10 rounded-xl bg-[#F5EFE6] dark:bg-white/10 flex items-center justify-center hover:bg-[#E8D9C0] dark:hover:bg-white/20 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-[#2D1810] dark:text-white" />
            </button>
            <div>
              <h1 className="text-xl text-foreground">{selectedPlaceData.name}</h1>
              <p className="text-sm text-muted-foreground">{selectedPlaceData.tagline}</p>
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      {!selectedPlaceData ? (
        /* Beautiful Card Grid View */
        <div className="px-6 py-8">
          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
            <TabsList className="grid w-full grid-cols-2 bg-card rounded-3xl p-1 shadow-lg">
              <TabsTrigger 
                value="mecca" 
                className="rounded-2xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#D4AF37] data-[state=active]:to-[#C19A6B] data-[state=active]:text-white"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Mecca
              </TabsTrigger>
              <TabsTrigger 
                value="madinah"
                className="rounded-2xl data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#5A8F5F] data-[state=active]:to-[#3D6E41] data-[state=active]:text-white"
              >
                <MapPin className="w-4 h-4 mr-2" />
                Madinah
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mecca" className="mt-6">
              {/* Interactive Leaflet Map with Accurate Coordinates */}
              <div className="mb-8">
                <LeafletMap
                  locations={makkahLocations.map(loc => ({
                    id: loc.id,
                    name: loc.name,
                    coordinates: {
                      lat: loc.coordinates.lat,
                      lng: loc.coordinates.lng
                    },
                    category: loc.category
                  }))}
                  selectedLocationId={selectedPlace}
                  onLocationClick={(locationId) => setSelectedPlace(locationId)}
                  center={{ lat: 21.4225, lng: 39.8262 }}
                  zoom={12}
                />
              </div>

              {/* Destination Cards Grid - Inspired by reference */}
              <div className="grid grid-cols-2 gap-4">
                {meccaPlaces.map((place, index) => (
                  <button
                    key={place.id}
                    onClick={() => setSelectedPlace(place.id)}
                    className={`relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                      index === 0 ? 'col-span-2 h-72' : 'h-56'
                    }`}
                  >
                    {/* Background Image */}
                    <ImageWithFallback
                      src={place.image}
                      alt={place.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${place.color} opacity-70`} />
                    
                    {/* Decorative Dark Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Content */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-between">
                      {/* Top Badge & Rating */}
                      <div className="flex justify-between items-start">
                        <Badge className="bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30">
                          {t.learnYourSite.sacred}
                        </Badge>
                        <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2 py-1 rounded-full">
                          <Star className="w-3 h-3 text-[#FFD700] fill-[#FFD700]" />
                          <span className="text-white text-xs">5.0</span>
                        </div>
                      </div>
                      
                      {/* Bottom Info */}
                      <div>
                        <h3 className="text-white mb-1 text-left">{place.name}</h3>
                        <p className="text-white/90 text-sm font-arabic mb-2 text-left">{place.arabic}</p>
                        <p className="text-white/80 text-xs text-left line-clamp-2">{place.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="madinah" className="mt-6">
              {/* Interactive Leaflet Map with Accurate Coordinates */}
              <div className="mb-8">
                <LeafletMap
                  locations={madinahLocations.map(loc => ({
                    id: loc.id,
                    name: loc.name,
                    coordinates: {
                      lat: loc.coordinates.lat,
                      lng: loc.coordinates.lng
                    },
                    category: loc.category
                  }))}
                  selectedLocationId={selectedPlace}
                  onLocationClick={(locationId) => setSelectedPlace(locationId)}
                  center={{ lat: 24.4672, lng: 39.6111 }}
                  zoom={13}
                />
              </div>

              {/* Destination Cards Grid */}
              <div className="grid grid-cols-2 gap-4">
                {madinahPlaces.map((place, index) => (
                  <button
                    key={place.id}
                    onClick={() => setSelectedPlace(place.id)}
                    className={`relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                      index === 0 ? 'col-span-2 h-72' : 'h-56'
                    }`}
                  >
                    {/* Background Image */}
                    <ImageWithFallback
                      src={place.image}
                      alt={place.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${place.color} opacity-70`} />
                    
                    {/* Decorative Dark Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    
                    {/* Content */}
                    <div className="absolute inset-0 p-6 flex flex-col justify-between">
                      {/* Top Badge & Rating */}
                      <div className="flex justify-between items-start">
                        <Badge className="bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30">
                          {t.learnYourSite.sacred}
                        </Badge>
                        <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md px-2 py-1 rounded-full">
                          <Star className="w-3 h-3 text-[#FFD700] fill-[#FFD700]" />
                          <span className="text-white text-xs">5.0</span>
                        </div>
                      </div>
                      
                      {/* Bottom Info */}
                      <div>
                        <h3 className="text-white mb-1 text-left">{place.name}</h3>
                        <p className="text-white/90 text-sm font-arabic mb-2 text-left">{place.arabic}</p>
                        <p className="text-white/80 text-xs text-left line-clamp-2">{place.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Ask AI Buddy */}
          <Card 
            className="p-6 mt-6 bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] border-none shadow-lg rounded-3xl cursor-pointer hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
            onClick={() => onNavigate?.("ai-buddy")}
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white mb-1">Ask AI Buddy</h3>
                <p className="text-white/80 text-sm">Get answers from Qur'an & Hadith</p>
              </div>
              <Sparkles className="w-6 h-6 text-white/60" />
            </div>
          </Card>
        </div>
      ) : (
        /* Detailed View */
        <div className="px-6 py-8 space-y-8 relative">
          {/* Animated Kaabah Background Illustration - Only for Kaabah */}
          {selectedPlace === "kaaba" && <KaabahBackground />}
          
          <Card className="overflow-hidden border-none shadow-2xl rounded-[2rem] relative z-10">
            {/* Hero Image */}
            <div className="relative h-64 overflow-hidden">
              {selectedPlace === "kaaba" ? (
                <motion.div
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.2 }}
                  className="h-full"
                >
                  <ImageWithFallback
                    src={selectedPlaceData.image}
                    alt={selectedPlaceData.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ) : (
                <ImageWithFallback
                  src={selectedPlaceData.image}
                  alt={selectedPlaceData.name}
                  className="w-full h-full object-cover"
                />
              )}
              <div className={`absolute inset-0 bg-gradient-to-t ${selectedPlaceData.color} opacity-60`} />
              
              {/* Floating Golden Particles for Kaabah */}
              {selectedPlace === "kaaba" && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(40)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-[#D4AF37] rounded-full shadow-lg"
                      animate={{
                        y: [0, -200],
                        x: [0, (Math.random() - 0.5) * 50],
                        opacity: [0, 1, 1, 0],
                        scale: [0, 1.5, 1.5, 0],
                      }}
                      transition={{
                        duration: 5 + Math.random() * 3,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                        ease: "easeOut"
                      }}
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${70 + Math.random() * 30}%`,
                      }}
                    />
                  ))}
                </div>
              )}
              
              {/* Overlay Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                {selectedPlace === "kaaba" ? (
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                  >
                    <Badge className="w-fit mb-3 bg-white/20 backdrop-blur-md text-white border border-white/30">
                      {t.learnYourSite.sacred}
                    </Badge>
                    <h2 className="text-white text-3xl mb-2">{selectedPlaceData.name}</h2>
                    <p className="text-white/90 text-xl font-arabic mb-2">{selectedPlaceData.arabic}</p>
                    <p className="text-white/80 text-sm">{selectedPlaceData.tagline}</p>
                  </motion.div>
                ) : (
                  <>
                    <Badge className="w-fit mb-3 bg-white/20 backdrop-blur-md text-white border border-white/30">
                      {t.learnYourSite.sacred}
                    </Badge>
                    <h2 className="text-white text-3xl mb-2">{selectedPlaceData.name}</h2>
                    <p className="text-white/90 text-xl font-arabic mb-2">{selectedPlaceData.arabic}</p>
                    <p className="text-white/80 text-sm">{selectedPlaceData.tagline}</p>
                  </>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Overview */}
              {selectedPlace === "kaaba" ? (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-5 h-5 text-[#D4AF37]" />
                    <h3 className="text-lg text-foreground">{t.learnYourSite.overview}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedPlaceData.significance[0]}
                  </p>
                </motion.div>
              ) : (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="w-5 h-5 text-[#D4AF37]" />
                    <h3 className="text-lg text-foreground">{t.learnYourSite.overview}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {selectedPlaceData.significance[0]}
                  </p>
                </div>
              )}

              {/* Significance */}
              {selectedPlaceData.significance.length > 1 && (
                selectedPlace === "kaaba" ? (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                      <h3 className="text-lg text-foreground">{t.learnYourSite.significance}</h3>
                    </div>
                    <ul className="space-y-2">
                      {selectedPlaceData.significance.slice(1).map((point, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className="flex items-start gap-2 text-muted-foreground text-sm"
                        >
                          <Heart className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                          <span>{point}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                      <h3 className="text-lg text-foreground">{t.learnYourSite.significance}</h3>
                    </div>
                    <ul className="space-y-2">
                      {selectedPlaceData.significance.slice(1).map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                          <Heart className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}

              {/* History Timeline */}
              {selectedPlaceData.history && (
                selectedPlace === "kaaba" ? (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Clock className="w-5 h-5 text-[#D4AF37]" />
                      <h3 className="text-lg text-foreground">{t.learnYourSite.history}</h3>
                    </div>
                    <div className="space-y-3">
                      {selectedPlaceData.history.map((event, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                          className="relative pl-8"
                        >
                          {/* Timeline line */}
                          {i !== selectedPlaceData.history.length - 1 && (
                            <motion.div
                              initial={{ scaleY: 0 }}
                              whileInView={{ scaleY: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                              className="absolute left-2 top-6 bottom-0 w-0.5 bg-gradient-to-b from-[#D4AF37] to-[#C19A6B]/30 origin-top"
                            />
                          )}
                          
                          {/* Timeline dot with animation */}
                          <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 260, damping: 20, delay: i * 0.1 }}
                            className="absolute left-0 top-1 w-5 h-5 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center shadow-lg"
                          >
                            <motion.div
                              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                              transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                              className="w-2 h-2 rounded-full bg-white"
                            />
                          </motion.div>
                          
                          {/* Event card */}
                          <div className="bg-gradient-to-br from-[#F5EFE6] to-[#E8DCC8] dark:from-[#1A2838] dark:to-[#243548] rounded-xl p-3 hover:shadow-md transition-all group">
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {renderHistoryText(event)}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Tip */}
                    <div className="mt-4 flex items-start gap-2 bg-[#D4AF37]/10 dark:bg-[#D4AF37]/5 rounded-xl p-3">
                      <Sparkles className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-muted-foreground">
                        Tap on timeline events to learn more about the historical figures mentioned
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <Clock className="w-5 h-5 text-[#D4AF37]" />
                      <h3 className="text-lg text-foreground">{t.learnYourSite.history}</h3>
                    </div>
                    <div className="space-y-3">
                      {selectedPlaceData.history.map((event, i) => (
                        <div key={i} className="relative pl-8">
                          {/* Timeline line */}
                          {i !== selectedPlaceData.history.length - 1 && (
                            <div className="absolute left-2 top-6 bottom-0 w-0.5 bg-gradient-to-b from-[#D4AF37] to-[#C19A6B]/30" />
                          )}
                          
                          {/* Timeline dot with animation */}
                          <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center shadow-lg animate-pulse-slow">
                            <div className="w-2 h-2 rounded-full bg-white" />
                          </div>
                          
                          {/* Event card */}
                          <div className="bg-gradient-to-br from-[#F5EFE6] to-[#E8DCC8] dark:from-[#1A2838] dark:to-[#243548] rounded-xl p-3 hover:shadow-md transition-all group">
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {renderHistoryText(event)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Tip */}
                    <div className="mt-4 flex items-start gap-2 bg-[#D4AF37]/10 dark:bg-[#D4AF37]/5 rounded-xl p-3">
                      <Sparkles className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-muted-foreground">
                        Tap on timeline events to learn more about the historical figures mentioned
                      </p>
                    </div>
                  </div>
                )
              )}

              {/* Rituals */}
              {selectedPlaceData.rituals && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-5 h-5 text-[#D4AF37]" />
                    <h3 className="text-lg text-foreground">{t.learnYourSite.rituals}</h3>
                  </div>
                  <div className="space-y-2">
                    {selectedPlaceData.rituals.map((ritual, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 bg-gradient-to-r from-[#F5EFE6] to-[#E8DCC8] dark:from-[#1A2838] dark:to-[#243548] rounded-xl">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center flex-shrink-0">
                          <span className="text-white text-xs">{i + 1}</span>
                        </div>
                        <p className="text-muted-foreground text-sm flex-1">{ritual}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Location Info */}
              {selectedPlaceData.location && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                    <h3 className="text-lg text-foreground">{t.learnYourSite.location}</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-gradient-to-br from-[#F5EFE6] to-[#E8DCC8] dark:from-[#1A2838] dark:to-[#243548] rounded-xl">
                      <p className="text-xs text-muted-foreground mb-1">City</p>
                      <p className="text-sm text-foreground">{selectedPlaceData.location.city}</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-[#F5EFE6] to-[#E8DCC8] dark:from-[#1A2838] dark:to-[#243548] rounded-xl">
                      <p className="text-xs text-muted-foreground mb-1">Country</p>
                      <p className="text-sm text-foreground">{selectedPlaceData.location.country}</p>
                    </div>
                    <div className="col-span-2 p-3 bg-gradient-to-br from-[#F5EFE6] to-[#E8DCC8] dark:from-[#1A2838] dark:to-[#243548] rounded-xl">
                      <p className="text-xs text-muted-foreground mb-1">Coordinates</p>
                      <p className="text-sm text-foreground font-mono">{selectedPlaceData.location.coordinates}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Navigation to AR Guide */}
          <Button 
            onClick={() => onNavigate?.("ar-guide")}
            className="w-full h-14 bg-gradient-to-r from-[#D4AF37] to-[#C19A6B] hover:from-[#C19A6B] hover:to-[#B8956A] text-white rounded-2xl shadow-lg"
          >
            <Navigation className="w-5 h-5 mr-2" />
            Navigate with AR
          </Button>
        </div>
      )}
    </div>
  );
}