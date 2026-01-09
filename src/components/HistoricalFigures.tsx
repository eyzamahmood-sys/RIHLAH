import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { 
  ChevronLeft,
  User,
  Star,
  Heart,
  BookOpen,
  MapPin,
  Clock,
  Sparkles,
  MessageCircle,
  Crown,
  Sword,
  Scroll,
  History,
  Search,
  Users,
  Award
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { FigureCard } from "./illustrations/FigureCards";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";

interface HistoricalFiguresProps {
  onBack: () => void;
  onNavigate?: (view: string) => void;
  initialFigure?: string;
}

// Animated Background for the page
function FiguresBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <motion.div
      ref={containerRef}
      style={{ opacity, y }}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Islamic Geometric Pattern */}
      <svg
        viewBox="0 0 800 800"
        className="absolute top-0 left-0 w-full h-full opacity-20 dark:opacity-5"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Repeating star pattern */}
        {[...Array(6)].map((_, row) => (
          [...Array(6)].map((_, col) => {
            const cx = 80 + col * 140;
            const cy = 80 + row * 140;
            return (
              <motion.g
                key={`star-${row}-${col}`}
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 40 + (row + col) * 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ transformOrigin: `${cx}px ${cy}px` }}
              >
                <path
                  d={`M ${cx} ${cy - 20} L ${cx + 6} ${cy - 6} L ${cx + 20} ${cy} L ${cx + 6} ${cy + 6} L ${cx} ${cy + 20} L ${cx - 6} ${cy + 6} L ${cx - 20} ${cy} L ${cx - 6} ${cy - 6} Z`}
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="1"
                  opacity="0.3"
                />
              </motion.g>
            );
          })
        ))}

        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <motion.circle
            key={`particle-${i}`}
            cx={100 + (i * 53) % 700}
            cy={100 + (i * 71) % 700}
            r="2"
            fill="#D4AF37"
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1.5, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.3
            }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

export function HistoricalFigures({ onBack, onNavigate, initialFigure }: HistoricalFiguresProps) {
  const { t } = useLanguage();
  const [selectedFigure, setSelectedFigure] = useState(initialFigure || null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"profile" | "history" | "significance">("profile");
  const [categoryFilter, setCategoryFilter] = useState<"all" | "prophets" | "companions" | "others">("all");
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const figures = [
    {
      id: "muhammad",
      name: "Prophet Muhammad",
      nameShort: "Prophet Muhammad",
      arabic: "محمد صلى الله عليه وسلم",
      title: "The Final Messenger",
      titleArabic: "خاتم الأنبياء",
      subtitle: "Muhammad is the final prophet in Islam, known as the 'Seal of the Prophets'. This means that Muslims regard him as Allah's final messenger.",
      era: "570 - 632 CE",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=800",
      gradient: "from-[#D4AF37] to-[#C19A6B]",
      icon: Star,
      category: "Prophet",
      introduction: "Prophet Muhammad ﷺ is the final messenger of Allah, sent as a mercy to all of mankind. Through him, Allah revealed the Quran and perfected the religion of Islam.",
      biography: [
        {
          title: "Early Life",
          content: "Born in Mecca in 570 CE, Muhammad ﷺ was orphaned at a young age. Known as 'Al-Amin' (the trustworthy) even before prophethood, he was known for his honesty and integrity."
        },
        {
          title: "First Revelation",
          content: "At age 40, while meditating in the Cave of Hira, Angel Jibreel appeared to him with the first revelation of the Quran: 'Read in the name of your Lord who created.'"
        },
        {
          title: "Migration to Madinah",
          content: "In 622 CE, facing persecution in Mecca, the Prophet ﷺ migrated to Madinah, establishing the first Islamic state and the Prophet's Mosque."
        },
        {
          title: "The Farewell Pilgrimage",
          content: "In 632 CE, the Prophet ﷺ performed his only Hajj, teaching Muslims the proper rituals. At Arafat, he delivered the Farewell Sermon, emphasizing equality and human rights."
        }
      ],
      connectionToRituals: [
        {
          ritual: "Tawaf and Hajj Rituals",
          description: "The Prophet ﷺ taught Muslims the proper way to perform Tawaf, Sa'i, and all Hajj rituals, perfecting what Ibrahim (AS) had established.",
          verse: "This day I have perfected for you your religion. (Quran 5:3)"
        },
        {
          ritual: "Prayers at Masjid al-Haram",
          description: "Prayer at Masjid al-Haram was multiplied in reward during his time, and he emphasized its sacred status.",
          verse: "Prayer in this mosque of mine is better than a thousand prayers elsewhere. (Hadith)"
        }
      ],
      qualities: [
        {
          quality: "Mercy (Rahmah)",
          description: "Sent as a mercy to all of mankind"
        },
        {
          quality: "Trustworthiness (Amanah)",
          description: "Known as Al-Amin (the trustworthy)"
        },
        {
          quality: "Patience (Sabr)",
          description: "Endured persecution with patience"
        }
      ],
      significance: [
        "Delivered the final revelation - the Quran",
        "Perfected the rituals of Hajj and Umrah",
        "Established Islam as a complete way of life",
        "His teachings guide over 1.8 billion Muslims today"
      ]
    },
    {
      id: "ibrahim",
      name: "Prophet Ibrahim",
      nameShort: "Prophet Ibrahim",
      arabic: "إبراهيم عليه السلام",
      title: "The Friend of Allah",
      titleArabic: "خليل الله",
      subtitle: "Ibrahim is one of the most revered prophets in Islam, known as Khalilullah - the Friend of Allah",
      era: "~2000 BCE",
      image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=800",
      gradient: "from-[#2D1810] to-[#4A2F1F]",
      icon: Star,
      category: "Prophet",
      introduction: "Prophet Ibrahim (AS) is one of the most revered prophets in Islam. His unwavering faith and submission to Allah's will serve as an eternal example for all believers.",
      biography: [
        {
          title: "Breaking the Idols",
          content: "In a powerful demonstration of Tawhid (monotheism), Ibrahim (AS) destroyed the idols worshipped by his people, leaving only the largest one to prove they had no power."
        },
        {
          title: "The Ultimate Test",
          content: "Ibrahim (AS) was tested with the command to sacrifice his beloved son Ismail. Both father and son submitted to Allah's will, and Allah replaced Ismail with a ram."
        }
      ],
      connectionToRituals: [
        {
          ritual: "Building the Kaaba",
          description: "Ibrahim (AS) and Ismail (AS) rebuilt the Kaaba on the foundations laid by Prophet Adam (AS).",
          verse: "And [mention] when Abraham was raising the foundations of the House. (Quran 2:127)"
        }
      ],
      qualities: [
        {
          quality: "Tawhid (Monotheism)",
          description: "Unwavering belief in One God"
        },
        {
          quality: "Submission (Islam)",
          description: "Complete surrender to Allah's commands"
        }
      ],
      significance: [
        "Built the Kaaba with his son Ismail",
        "Father of monotheism",
        "Established many Hajj rituals",
        "Ancestor of Prophet Muhammad ﷺ"
      ]
    },
    {
      id: "ismail",
      name: "Prophet Ismail",
      nameShort: "Prophet Ismail",
      arabic: "إسماعيل عليه السلام",
      title: "The Patient One",
      titleArabic: "الصابر",
      subtitle: "Ismail is celebrated for his patience and complete submission to Allah's will",
      era: "~1900 BCE",
      image: "https://images.unsplash.com/photo-1612153791801-1bbbc9b1df48?w=800",
      gradient: "from-[#B8956A] to-[#8B7355]",
      icon: Heart,
      category: "Prophet",
      introduction: "Prophet Ismail (AS), son of Ibrahim (AS), is celebrated for his patience and complete submission to Allah's will.",
      biography: [
        {
          title: "The Miracle of Zamzam",
          content: "When water ran out in the desert, baby Ismail's feet struck the ground and the angel Jibreel caused the spring of Zamzam to flow."
        },
        {
          title: "The Ultimate Sacrifice",
          content: "Ismail willingly submitted to being sacrificed, saying: 'O my father, do as you are commanded.'"
        }
      ],
      connectionToRituals: [
        {
          ritual: "Zamzam Well",
          description: "The well sprang forth at baby Ismail's feet, and continues to provide blessed water.",
          verse: "The water of Zamzam is for whatever it is drunk for. (Hadith)"
        }
      ],
      qualities: [
        {
          quality: "Obedience",
          description: "Completely obedient to Allah"
        },
        {
          quality: "Patience (Sabr)",
          description: "Remained patient through all trials"
        }
      ],
      significance: [
        "Ancestor of Prophet Muhammad ﷺ",
        "Helped build the Kaaba",
        "The sacrifice is commemorated in Eid al-Adha",
        "Zamzam water continues to flow"
      ]
    },
    {
      id: "hajar",
      name: "Siti Hajar",
      nameShort: "Hajar",
      arabic: "هاجر عليها السلام",
      title: "Mother of the Arabs",
      titleArabic: "أم العرب",
      subtitle: "Hajar's story of faith and perseverance is commemorated in the sacred ritual of Sa'i",
      era: "~2000 BCE",
      image: "https://images.unsplash.com/photo-1646931826929-97e6951f150f?w=800",
      gradient: "from-[#4A2F1F] to-[#6B5B4A]",
      icon: Heart,
      category: "Prophet",
      introduction: "Siti Hajar was the wife of Prophet Ibrahim (AS) and mother of Prophet Ismail (AS). Her story of faith, trust in Allah, and perseverance is commemorated in Sa'i.",
      biography: [
        {
          title: "Trust in Allah",
          content: "When Ibrahim (AS) prepared to leave them, Siti Hajar asked if Allah had commanded this. Upon hearing yes, she responded: 'Then He will not abandon us.'"
        },
        {
          title: "The Search for Water",
          content: "Siti Hajar ran between the hills of Safa and Marwah seven times, searching for water for her infant. This became a sacred ritual."
        }
      ],
      connectionToRituals: [
        {
          ritual: "Sa'i - Running between Safa and Marwah",
          description: "Every pilgrim retraces Siti Hajar's footsteps, commemorating her search for water and trust in Allah.",
          verse: "Indeed, as-Safa and al-Marwah are among the symbols of Allah. (Quran 2:158)"
        }
      ],
      qualities: [
        {
          quality: "Tawakkul (Trust in Allah)",
          description: "Complete reliance on Allah"
        },
        {
          quality: "Strength",
          description: "Physical and spiritual strength"
        }
      ],
      significance: [
        "Created the sacred ritual of Sa'i",
        "Mother of the Arab people",
        "Example of trust in Allah",
        "Her actions are performed by millions"
      ]
    },
    {
      id: "adam",
      name: "Prophet Adam",
      nameShort: "Prophet Adam",
      arabic: "آدم عليه السلام",
      title: "The First Human and Prophet",
      titleArabic: "أول البشر والأنبياء",
      subtitle: "Adam was the first human created by Allah and the first prophet sent to guide humanity",
      era: "Beginning of Time",
      image: "https://images.unsplash.com/photo-1599396229310-77068222e0db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZGFtJTIwcHJvcGhldCUyMGFuY2llbnQlMjBnYXJkZW58ZW58MXx8fHwxNzYyNjA2NzcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-[#6B8E23] to-[#556B2F]",
      icon: Star,
      category: "Prophet",
      introduction: "Prophet Adam (AS) was the first human being created by Allah and the first prophet. He laid the foundations of the Kaaba and taught humanity to worship Allah alone.",
      biography: [
        {
          title: "Creation by Allah",
          content: "Allah created Adam from clay and breathed into him from His spirit, making him unique among all creation. Angels were commanded to prostrate to him."
        },
        {
          title: "Foundation of the Kaaba",
          content: "According to Islamic tradition, Prophet Adam (AS) laid the first foundations of the Kaaba, which was later rebuilt by Prophet Ibrahim (AS) and Ismail (AS)."
        },
        {
          title: "First Prophet",
          content: "As the first human and prophet, Adam (AS) taught his descendants about worshipping Allah alone and following His guidance."
        }
      ],
      connectionToRituals: [
        {
          ritual: "The Kaaba's Foundation",
          description: "Adam (AS) laid the original foundations of the Kaaba, making it the first house of worship on Earth.",
          verse: "Indeed, the first House [of worship] established for mankind was that at Makkah. (Quran 3:96)"
        }
      ],
      qualities: [
        {
          quality: "Repentance (Tawbah)",
          description: "Sought Allah's forgiveness sincerely"
        },
        {
          quality: "Humility",
          description: "Recognized his mistakes and turned to Allah"
        }
      ],
      significance: [
        "First human and prophet",
        "Laid the foundation of the Kaaba",
        "Father of all humanity",
        "Taught worship of Allah alone"
      ]
    },
    {
      id: "umar",
      name: "Caliph Umar ibn al-Khattab",
      nameShort: "Umar",
      arabic: "عمر بن الخطاب رضي الله عنه",
      title: "Al-Farooq - The One Who Distinguishes",
      titleArabic: "الفاروق",
      subtitle: "The second Caliph of Islam, known for his justice, strength, and expansion of the Islamic state",
      era: "584 - 644 CE",
      image: "https://images.unsplash.com/photo-1756412066387-2b518da6a7d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bWFyJTIwY2FsaXBoJTIwaXNsYW1pYyUyMGxlYWRlcnxlbnwxfHx8fDE3NjI2MDY3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-[#8B4513] to-[#654321]",
      icon: Crown,
      category: "Companion",
      introduction: "Umar ibn al-Khattab (RA) was the second Caliph of Islam and one of the most powerful and just rulers in Islamic history. He expanded Masjid al-Haram significantly.",
      biography: [
        {
          title: "Conversion to Islam",
          content: "Initially a fierce opponent of Islam, Umar's (RA) heart was opened when he heard verses of the Quran. His conversion greatly strengthened the Muslim community."
        },
        {
          title: "The Second Caliph",
          content: "After Abu Bakr (RA), Umar became the second Caliph and led the Islamic state with justice and wisdom, expanding its boundaries tremendously."
        },
        {
          title: "Expansion of Masjid al-Haram",
          content: "Caliph Umar (RA) was the first to expand Masjid al-Haram beyond its original boundaries, purchasing surrounding houses to accommodate more worshippers."
        }
      ],
      connectionToRituals: [
        {
          ritual: "Expansion of Masjid al-Haram",
          description: "Umar (RA) initiated the first major expansion of the Grand Mosque, setting a precedent for future enlargements.",
          verse: "The mosques of Allah are only to be maintained by those who believe in Allah. (Quran 9:18)"
        }
      ],
      qualities: [
        {
          quality: "Justice (Adl)",
          description: "Known for his absolute fairness"
        },
        {
          quality: "Strength",
          description: "Powerful in character and leadership"
        },
        {
          quality: "Humility",
          description: "Despite his power, remained humble"
        }
      ],
      significance: [
        "First to expand Masjid al-Haram",
        "Established many Islamic institutions",
        "Known for his justice and wisdom",
        "Conquered many lands for Islam"
      ]
    },
    {
      id: "abdul-muttalib",
      name: "Abdul-Muttalib",
      nameShort: "Abdul-Muttalib",
      arabic: "عبد المطلب",
      title: "Guardian of the Kaaba",
      titleArabic: "سيد قريش",
      subtitle: "Grandfather of Prophet Muhammad ﷺ and the one who rediscovered the well of Zamzam",
      era: "497 - 578 CE",
      image: "https://images.unsplash.com/photo-1627060770557-e5d4581f6b61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYmR1bCUyMG11dHRhbGliJTIwbWVjY2ElMjBlbGRlcnxlbnwxfHx8fDE3NjI2MDY3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-[#CD853F] to-[#8B6914]",
      icon: Award,
      category: "Historical Figure",
      introduction: "Abdul-Muttalib was the grandfather of Prophet Muhammad ﷺ and a highly respected leader of the Quraysh tribe. He was the guardian of the Kaaba and rediscovered the well of Zamzam.",
      biography: [
        {
          title: "Leader of Quraysh",
          content: "Abdul-Muttalib was the chief of the Quraysh tribe and the custodian of the Kaaba, highly respected throughout Arabia for his wisdom and nobility."
        },
        {
          title: "Rediscovery of Zamzam",
          content: "After the well of Zamzam had been buried for centuries, Abdul-Muttalib had a dream showing him where to dig. He rediscovered this blessed well, restoring it for pilgrims."
        },
        {
          title: "Protection of the Kaaba",
          content: "When Abraha's army came to destroy the Kaaba with elephants, Abdul-Muttalib showed complete trust in Allah, saying 'The House has a Lord who will protect it.' Allah sent birds to defeat the army."
        },
        {
          title: "Grandfather of the Prophet",
          content: "He raised the orphaned Muhammad ﷺ for two years with great love and care, often taking him to important gatherings and showing him special affection."
        }
      ],
      connectionToRituals: [
        {
          ritual: "Zamzam Well",
          description: "Abdul-Muttalib rediscovered and restored the well of Zamzam, which pilgrims drink from to this day.",
          verse: "The water of Zamzam is for whatever it is drunk for. (Hadith)"
        },
        {
          ritual: "Guardianship of the Kaaba",
          description: "As a guardian of the Kaaba, he maintained its sanctity and served the pilgrims who came to visit.",
          verse: "And when We designated for Abraham the site of the House. (Quran 22:26)"
        }
      ],
      qualities: [
        {
          quality: "Trust in Allah (Tawakkul)",
          description: "Complete reliance on Allah's protection"
        },
        {
          quality: "Nobility",
          description: "Known for his noble character"
        },
        {
          quality: "Wisdom",
          description: "Wise leadership of his people"
        }
      ],
      significance: [
        "Rediscovered the well of Zamzam",
        "Grandfather of Prophet Muhammad ﷺ",
        "Guardian and protector of the Kaaba",
        "Defended Mecca from Abraha's army"
      ]
    },
    {
      id: "nuh",
      name: "Prophet Nuh",
      nameShort: "Prophet Nuh",
      arabic: "نوح عليه السلام",
      title: "The Patient Preacher",
      titleArabic: "الصابر",
      subtitle: "Nuh preached for 950 years, showing incredible patience and perseverance",
      era: "Ancient Times",
      image: "https://images.unsplash.com/photo-1644078464625-9d12de83bf1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxOb2FoJTIwYXJrJTIwZmxvb2QlMjBhbmNpZW50fGVufDF8fHx8MTc2MjUzNjkxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-[#2C5F77] to-[#1A3D4F]",
      icon: Scroll,
      category: "Prophet",
      introduction: "Prophet Nuh (AS) preached to his people for 950 years, calling them to worship Allah alone. His patience and perseverance are legendary.",
      biography: [
        {
          title: "The Call to Monotheism",
          content: "For 950 years, Nuh (AS) called his people to abandon idol worship and believe in Allah alone, facing constant rejection."
        },
        {
          title: "Building the Ark",
          content: "Following Allah's command, Nuh (AS) built a great ark. His people mocked him, but he continued with patience and trust in Allah."
        }
      ],
      connectionToRituals: [
        {
          ritual: "Patience in Dawah",
          description: "Nuh's 950 years of preaching teach us patience in calling people to Allah.",
          verse: "Indeed, We sent Noah to his people, and he remained among them a thousand years minus fifty. (Quran 29:14)"
        }
      ],
      qualities: [
        {
          quality: "Patience",
          description: "Preached for 950 years"
        },
        {
          quality: "Perseverance",
          description: "Never gave up despite rejection"
        }
      ],
      significance: [
        "Saved humanity from the flood",
        "Example of patience in adversity",
        "Preached for 950 years",
        "Built the Ark by Allah's command"
      ]
    },
    {
      id: "yunus",
      name: "Prophet Yunus",
      nameShort: "Prophet Yunus",
      arabic: "يونس عليه السلام",
      title: "Companion of the Whale",
      titleArabic: "صاحب الحوت",
      subtitle: "Yunus's story teaches us about repentance and Allah's infinite mercy",
      era: "Ancient Times",
      image: "https://images.unsplash.com/photo-1591735900307-7378525704ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxZdW51cyUyMHdoYWxlJTIwb2NlYW58ZW58MXx8fHwxNzYyNTM2OTIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-[#1E4D5C] to-[#0D2B36]",
      icon: Sparkles,
      category: "Prophet",
      introduction: "Prophet Yunus (AS) is known for his story with the whale and his powerful supplication that teaches us about sincere repentance.",
      biography: [
        {
          title: "Leaving His People",
          content: "When his people rejected his message, Yunus (AS) left them in frustration before receiving Allah's permission."
        },
        {
          title: "In the Belly of the Whale",
          content: "Swallowed by a great whale, Yunus (AS) made sincere repentance in the darkness, calling: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.'"
        }
      ],
      connectionToRituals: [
        {
          ritual: "The Supplication of Yunus",
          description: "His dua in the whale is one of the most powerful supplications for relief from distress.",
          verse: "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin. (Quran 21:87)"
        }
      ],
      qualities: [
        {
          quality: "Repentance",
          description: "Sincere turning back to Allah"
        },
        {
          quality: "Humility",
          description: "Acknowledged his mistake"
        }
      ],
      significance: [
        "His dua is recited by Muslims in distress",
        "Teaches the importance of patience",
        "Example of sincere repentance",
        "Allah's mercy saved him"
      ]
    }
  ];

  const filteredFigures = figures.filter(fig => {
    // Filter by search query
    const matchesSearch = fig.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fig.nameShort.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Filter by category
    let matchesCategory = true;
    if (categoryFilter === "prophets") {
      matchesCategory = fig.category === "Prophet";
    } else if (categoryFilter === "companions") {
      matchesCategory = fig.category === "Companion";
    } else if (categoryFilter === "others") {
      matchesCategory = fig.category === "Historical Figure";
    }
    
    return matchesSearch && matchesCategory;
  });

  const selectedData = selectedFigure ? figures.find(f => f.id === selectedFigure) : null;
  const Icon = selectedData?.icon;

  const handleCardClick = (figureId: string) => {
    setSelectedFigure(figureId);
  };

  const handleNextCard = () => {
    if (currentCardIndex < filteredFigures.length - 1) {
      setDirection(1);
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  const handlePrevCard = () => {
    if (currentCardIndex > 0) {
      setDirection(-1);
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };

  const currentFigure = filteredFigures[currentCardIndex];

  if (!selectedData) {
    // List view - Card Stack Interface
    
    // Extract colors from current figure's gradient for dynamic background
    const getGradientColors = (gradient: string) => {
      const match = gradient.match(/from-\[(#[0-9A-Fa-f]+)\].*to-\[(#[0-9A-Fa-f]+)\]/);
      return match ? { from: match[1], to: match[2] } : { from: '#D4AF37', to: '#C19A6B' };
    };
    
    const currentColors = getGradientColors(currentFigure.gradient);

    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F5E8D8] to-background dark:from-[#0A1628] dark:to-[#1A2838] pb-24 relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="fixed inset-0 pointer-events-none opacity-20 dark:opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="1.5" fill="#D4AF37" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating Particles with dynamic color */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={`${currentCardIndex}-${i}`}
              className="absolute w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: `${currentColors.from}66` }}
              animate={{
                y: [Math.random() * 800, -100],
                x: [0, (Math.random() - 0.5) * 50],
                opacity: [0, 0.6, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut"
              }}
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: `${currentColors.from}66`
              }}
            />
          ))}
        </div>

        {/* Large decorative circles with dynamic colors */}
        <motion.div
          key={`circle1-${currentCardIndex}`}
          initial={{ opacity: 0 }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0, 0.12, 0],
          }}
          transition={{
            opacity: { duration: 0.8 },
            scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
          }}
          className="fixed top-[-20%] right-[-10%] w-96 h-96 rounded-full blur-3xl"
          style={{ backgroundColor: currentColors.from }}
        />
        <motion.div
          key={`circle2-${currentCardIndex}`}
          initial={{ opacity: 0 }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0, 0.1, 0],
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.2 },
            scale: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }
          }}
          className="fixed bottom-[-15%] left-[-10%] w-80 h-80 rounded-full blur-3xl"
          style={{ backgroundColor: currentColors.to }}
        />
        
        {/* Header - Matching other pages */}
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
                <History className="w-5 h-5 text-[#D4AF37]" />
                <h1 className="text-xl text-foreground">Historical Figures</h1>
              </div>
              <p className="text-sm text-muted-foreground">Learn about blessed people</p>
            </div>
          </div>
          
          {/* Category Filter Tabs */}
          <div className="px-6 py-3">
            <div className="flex items-center gap-6 border-b border-border overflow-x-auto">
              {[
                { id: "all", label: "All", count: figures.length },
                { id: "prophets", label: "Prophets", count: figures.filter(f => f.category === "Prophet").length },
                { id: "companions", label: "Companions", count: figures.filter(f => f.category === "Companion").length },
                { id: "others", label: "Other Figures", count: figures.filter(f => f.category === "Historical Figure").length }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setCategoryFilter(tab.id as typeof categoryFilter);
                    setCurrentCardIndex(0);
                  }}
                  className="relative pb-3 transition-colors whitespace-nowrap flex items-center gap-2"
                >
                  <span className={`text-sm ${
                    categoryFilter === tab.id 
                      ? 'text-[#D4AF37] dark:text-[#D4AF37]' 
                      : 'text-muted-foreground hover:text-foreground'
                  }`}>
                    {tab.label}
                  </span>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    categoryFilter === tab.id
                      ? 'bg-[#D4AF37]/20 text-[#D4AF37]'
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    {tab.count}
                  </span>
                  {categoryFilter === tab.id && (
                    <motion.div
                      layoutId="categoryUnderline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37]"
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* List View */}
        <div className="px-6 py-4">
          {filteredFigures.length === 0 ? (
            // Empty state
            <div className="w-full text-center py-12">
              <div className="w-20 h-20 rounded-full bg-[#F5EFE6] dark:bg-white/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-10 h-10 text-[#D4AF37]" />
              </div>
              <h3 className="text-lg text-foreground mb-2">No Figures Found</h3>
              <p className="text-sm text-muted-foreground">
                Try selecting a different category
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFigures.map((figure, index) => (
                <FigureCard
                  key={figure.id}
                  id={figure.id}
                  name={figure.nameShort}
                  title={figure.title}
                  category={figure.category}
                  onClick={() => handleCardClick(figure.id)}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Detail View with Categories
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5E8D8] to-background dark:from-[#0A1628] dark:to-[#1A2838] pb-24 relative">
      <FiguresBackground />
      
      {/* Header */}
      <div className="sticky top-0 z-20 bg-card/95 backdrop-blur-xl border-b border-border">
        <div className="px-6 py-4 flex items-center gap-4">
          <button 
            onClick={() => setSelectedFigure(null)}
            className="w-10 h-10 rounded-xl bg-[#F5EFE6] dark:bg-white/10 flex items-center justify-center hover:bg-[#E8D9C0] dark:hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-[#2D1810] dark:text-white" />
          </button>
          <div>
            <h1 className="text-xl text-foreground">{selectedData.name}</h1>
            <p className="text-sm text-muted-foreground">{selectedData.title}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6 relative z-10">
        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="overflow-hidden border-none shadow-2xl rounded-[2rem]">
            <div className="relative h-80 overflow-hidden">
              <motion.div
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2 }}
              >
                <ImageWithFallback
                  src={selectedData.image}
                  alt={selectedData.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              <div className={`absolute inset-0 bg-gradient-to-t ${selectedData.gradient} opacity-70`} />
              
              {/* Animated particles */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(30)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-[#D4AF37] rounded-full shadow-lg"
                    animate={{
                      y: [0, -150],
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0],
                    }}
                    transition={{
                      duration: 4 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 4,
                    }}
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${70 + Math.random() * 30}%`,
                    }}
                  />
                ))}
              </div>
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <Badge className="w-fit mb-3 bg-white/20 backdrop-blur-md text-white border border-white/30">
                    {Icon && <Icon className="w-3 h-3 mr-1" />}
                    {selectedData.era}
                  </Badge>
                  <h2 className="text-white text-3xl mb-2">{selectedData.name}</h2>
                  <p className="text-white/90 text-xl font-arabic mb-2">{selectedData.arabic}</p>
                  <div className="flex items-center gap-3">
                    <p className="text-white/80">{selectedData.title}</p>
                    <span className="text-white/60">•</span>
                    <p className="text-white/80 font-arabic">{selectedData.titleArabic}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="grid grid-cols-3 gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory("profile")}
              className={`rounded-2xl p-4 flex flex-col items-center gap-2 transition-all ${
                activeCategory === "profile"
                  ? "bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] text-white shadow-lg"
                  : "bg-card text-foreground hover:bg-muted"
              }`}
            >
              <User className="w-6 h-6" />
              <span className="text-sm">Profile</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory("history")}
              className={`rounded-2xl p-4 flex flex-col items-center gap-2 transition-all ${
                activeCategory === "history"
                  ? "bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] text-white shadow-lg"
                  : "bg-card text-foreground hover:bg-muted"
              }`}
            >
              <Clock className="w-6 h-6" />
              <span className="text-sm">History</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory("significance")}
              className={`rounded-2xl p-4 flex flex-col items-center gap-2 transition-all ${
                activeCategory === "significance"
                  ? "bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] text-white shadow-lg"
                  : "bg-card text-foreground hover:bg-muted"
              }`}
            >
              <Star className="w-6 h-6" />
              <span className="text-sm">Significance</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Category Content */}
        {activeCategory === "profile" && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="p-6 bg-gradient-to-br from-[#F5EFE6] to-[#E8DCC8] dark:from-[#1A2838] dark:to-[#243548] border-none shadow-lg rounded-3xl">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className={`w-5 h-5 ${
                    selectedData.category === "Prophet" ? "text-gold" :
                    selectedData.category === "Companion" ? "text-purple" :
                    "text-blue"
                  }`} />
                  <h3 className="text-lg text-foreground">Introduction</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  {selectedData.introduction}
                </p>
              </Card>
            </motion.div>

            {/* Qualities */}
            {selectedData.qualities && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Award className={`w-6 h-6 ${
                    selectedData.category === "Prophet" ? "text-gold" :
                    selectedData.category === "Companion" ? "text-purple" :
                    "text-blue"
                  }`} />
                  <h3 className="text-xl text-foreground">Noble Qualities</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {selectedData.qualities.map((qual, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`p-4 bg-card rounded-2xl shadow-md hover:shadow-xl transition-all cursor-pointer border ${
                        selectedData.category === "Prophet" ? "border-gold/20 hover:border-gold/40" :
                        selectedData.category === "Companion" ? "border-purple/20 hover:border-purple/40" :
                        "border-blue/20 hover:border-blue/40"
                      }`}
                    >
                      <h4 className={`mb-2 ${
                        selectedData.category === "Prophet" ? "text-gold" :
                        selectedData.category === "Companion" ? "text-purple" :
                        "text-blue"
                      }`}>{qual.quality}</h4>
                      <p className="text-muted-foreground text-xs leading-relaxed">{qual.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeCategory === "history" && (
          <motion.div
            key="history"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Biography Timeline */}
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-6 h-6 text-[#D4AF37]" />
              <h3 className="text-xl text-foreground">Life Journey</h3>
            </div>
            
            <div className="space-y-4">
              {selectedData.biography.map((bio, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pl-10"
                >
                  {/* Timeline line */}
                  {i !== selectedData.biography.length - 1 && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                      className="absolute left-3 top-10 bottom-0 w-0.5 bg-gradient-to-b from-[#D4AF37] to-[#C19A6B]/30 origin-top"
                    />
                  )}
                  
                  {/* Animated dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 20, delay: i * 0.1 }}
                    className="absolute left-0 top-2 w-7 h-7 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center shadow-lg"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                      className="w-3 h-3 rounded-full bg-white"
                    />
                  </motion.div>
                  
                  {/* Content card */}
                  <motion.div
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="bg-gradient-to-br from-[#F5EFE6] to-[#E8DCC8] dark:from-[#1A2838] dark:to-[#243548] rounded-2xl p-4 shadow-md hover:shadow-xl transition-all cursor-pointer"
                  >
                    <h4 className="text-foreground mb-2">{bio.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{bio.content}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {activeCategory === "significance" && (
          <motion.div
            key="significance"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Connection to Rituals */}
            {selectedData.connectionToRituals && (
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                  <h3 className="text-xl text-foreground">Connection to Hajj</h3>
                </div>
                
                <div className="space-y-4">
                  {selectedData.connectionToRituals.map((ritual, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className="p-5 bg-gradient-to-br from-card to-muted border-none shadow-lg rounded-2xl hover:shadow-xl transition-all cursor-pointer">
                        <h4 className="text-[#D4AF37] mb-2">{ritual.ritual}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                          {ritual.description}
                        </p>
                        <div className="p-3 bg-[#D4AF37]/10 dark:bg-[#D4AF37]/5 rounded-xl">
                          <p className="text-xs text-muted-foreground italic leading-relaxed">
                            {ritual.verse}
                          </p>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Significance */}
            {selectedData.significance && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Star className="w-6 h-6 text-[#D4AF37]" />
                  <h3 className="text-xl text-foreground">Legacy & Impact</h3>
                </div>
                
                <div className="space-y-3">
                  {selectedData.significance.map((point, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      whileHover={{ x: 10 }}
                      className="flex items-start gap-3 p-4 bg-card rounded-2xl shadow-md hover:shadow-lg transition-all cursor-pointer"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center flex-shrink-0 shadow-md">
                        <Star className="w-4 h-4 text-white" />
                      </div>
                      <p className="text-muted-foreground text-sm flex-1 leading-relaxed pt-1">{point}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Ask AI Buddy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card 
            className="p-6 bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] border-none shadow-xl rounded-3xl cursor-pointer hover:shadow-2xl transition-all hover:scale-[1.02]"
            onClick={() => onNavigate?.("ai-buddy")}
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-white mb-1">Ask AI Buddy</h3>
                <p className="text-white/80 text-sm">Learn more about {selectedData.nameShort} (AS)</p>
              </div>
              <Sparkles className="w-6 h-6 text-white/60" />
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
