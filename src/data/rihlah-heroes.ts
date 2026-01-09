import { Star, Crown, Award, Heart, BookOpen, Scroll, Sparkles, Shield, Scale, Book, Flame, Mountain, Cloud } from "lucide-react";

export type HeroCategory = "prophets" | "companions" | "others";

export interface SymbolicIllustration {
  imageUrl: string; // Symbolic photo URL
  description: string; // What the illustration symbolizes
}

export interface RihlahHero {
  id: string;
  name: string;
  nameShort: string;
  arabic: string;
  title: string;
  titleArabic: string;
  subtitle: string;
  era: string;
  illustration: SymbolicIllustration;
  gradient: string;
  icon: any;
  category: HeroCategory;
  introduction: string;
  biography: Array<{
    title: string;
    content: string;
  }>;
  connectionToRituals?: Array<{
    ritual: string;
    description: string;
    verse: string;
  }>;
  qualities: Array<{
    quality: string;
    description: string;
  }>;
  significance: string[];
}

export const rihlahHeroes: RihlahHero[] = [
  // ============ PROPHETS (Anbiya) ============
  {
    id: "muhammad",
    name: "Prophet Muhammad ﷺ",
    nameShort: "Prophet Muhammad",
    arabic: "النبي محمد صلى الله عليه وسلم",
    title: "The Final Messenger",
    titleArabic: "خاتم الأنبياء",
    subtitle: "The final prophet and mercy to all of mankind",
    era: "570 - 632 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1725360629286-96555b4b4177?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVzY2VudCUyMG1vb24lMjBuaWdodCUyMHNreXxlbnwxfHx8fDE3NjM1MTAwNDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Crescent moon over the night sky, symbolizing the light of guidance brought to humanity"
    },
    gradient: "from-[#D4AF37] to-[#C19A6B]",
    icon: Star,
    category: "prophets",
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
      }
    ],
    qualities: [
      { quality: "Mercy (Rahmah)", description: "Sent as a mercy to all of mankind" },
      { quality: "Trustworthiness (Amanah)", description: "Known as Al-Amin (the trustworthy)" },
      { quality: "Patience (Sabr)", description: "Endured persecution with patience" }
    ],
    significance: [
      "Delivered the final revelation - the Quran",
      "Perfected the rituals of Hajj and Umrah",
      "Established Islam as a complete way of life",
      "His teachings guide over 1.8 billion Muslims today"
    ]
  },
  {
    id: "adam",
    name: "Prophet Adam عليه السلام",
    nameShort: "Prophet Adam",
    arabic: "النبي آدم عليه السلام",
    title: "The First Human and Prophet",
    titleArabic: "أول البشر والأنبياء",
    subtitle: "The first human created by Allah and the first prophet",
    era: "Beginning of Time",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1688334518022-4e35ecef970a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwZ2FyZGVuJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzYzNTMyOTY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Garden of paradise, representing the first creation and divine origins"
    },
    gradient: "from-[#6B8E23] to-[#556B2F]",
    icon: Star,
    category: "prophets",
    introduction: "Prophet Adam (AS) was the first human being created by Allah and the first prophet. He laid the foundations of the Kaaba and taught humanity to worship Allah alone.",
    biography: [
      {
        title: "Creation by Allah",
        content: "Allah created Adam from clay and breathed into him from His spirit, making him unique among all creation. Angels were commanded to prostrate to him."
      },
      {
        title: "Foundation of the Kaaba",
        content: "According to Islamic tradition, Prophet Adam (AS) laid the first foundations of the Kaaba, which was later rebuilt by Prophet Ibrahim (AS) and Ismail (AS)."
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
      { quality: "Repentance (Tawbah)", description: "Sought Allah's forgiveness sincerely" },
      { quality: "Humility", description: "Recognized his mistakes and turned to Allah" }
    ],
    significance: [
      "First human and prophet",
      "Laid the foundation of the Kaaba",
      "Father of all humanity",
      "Taught worship of Allah alone"
    ]
  },
  {
    id: "nuh",
    name: "Prophet Nuh عليه السلام",
    nameShort: "Prophet Nuh",
    arabic: "النبي نوح عليه السلام",
    title: "The Patient Preacher",
    titleArabic: "الصابر",
    subtitle: "Preached for 950 years with incredible patience",
    era: "Ancient Times",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1577566634812-5fac3d769991?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmslMjB3b29kZW4lMjBib2F0JTIwd2F0ZXJ8ZW58MXx8fHwxNzYzNTMyOTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Wooden ark on waters, representing salvation through faith and obedience"
    },
    gradient: "from-[#2C5F77] to-[#1A3D4F]",
    icon: Scroll,
    category: "prophets",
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
    qualities: [
      { quality: "Patience", description: "Preached for 950 years" },
      { quality: "Perseverance", description: "Never gave up despite rejection" }
    ],
    significance: [
      "Saved humanity from the flood",
      "Example of patience in adversity",
      "Preached for 950 years",
      "Built the Ark by Allah's command"
    ]
  },
  {
    id: "ibrahim",
    name: "Prophet Ibrahim عليه السلام",
    nameShort: "Prophet Ibrahim (Abraham)",
    arabic: "النبي إبراهيم عليه السلام",
    title: "The Friend of Allah",
    titleArabic: "خليل الله",
    subtitle: "Builder of the Kaaba and father of monotheism",
    era: "~2000 BCE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1704104501136-8f35402af395?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMG1lY2NhJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2MzUzMjk2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "The Holy Kaaba, which Ibrahim built with his son Ismail"
    },
    gradient: "from-[#2D1810] to-[#4A2F1F]",
    icon: Star,
    category: "prophets",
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
      { quality: "Tawhid (Monotheism)", description: "Unwavering belief in One God" },
      { quality: "Submission (Islam)", description: "Complete surrender to Allah's commands" }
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
    name: "Prophet Ismail عليه السلام",
    nameShort: "Prophet Ismail (Ishmael)",
    arabic: "النبي إسماعيل عليه السلام",
    title: "The Patient One",
    titleArabic: "الصابر",
    subtitle: "Son of Ibrahim, ancestor of Prophet Muhammad ﷺ",
    era: "~1900 BCE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1743842467091-44e9d5fa50b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjB3ZWxsJTIwd2F0ZXJ8ZW58MXx8fHwxNzYzNTMyOTY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Desert well, representing the miracle of Zamzam that sprang forth at his feet"
    },
    gradient: "from-[#B8956A] to-[#8B7355]",
    icon: Heart,
    category: "prophets",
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
    qualities: [
      { quality: "Obedience", description: "Completely obedient to Allah" },
      { quality: "Patience (Sabr)", description: "Remained patient through all trials" }
    ],
    significance: [
      "Ancestor of Prophet Muhammad ﷺ",
      "Helped build the Kaaba",
      "The sacrifice is commemorated in Eid al-Adha",
      "Zamzam water continues to flow"
    ]
  },
  {
    id: "musa",
    name: "Prophet Musa عليه السلام",
    nameShort: "Prophet Musa (Moses)",
    arabic: "النبي موسى عليه السلام",
    title: "Kalimullah - Speaker with Allah",
    titleArabic: "كليم الله",
    subtitle: "Freed his people from tyranny with Allah's miracles",
    era: "~1300 BCE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1723570635693-499417fc7eed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJuaW5nJTIwYnVzaCUyMG1vdW50YWlufGVufDF8fHx8MTc2MzUzMjk2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Mountain landscape, where Allah spoke to Musa from the burning bush"
    },
    gradient: "from-[#8B4513] to-[#654321]",
    icon: Flame,
    category: "prophets",
    introduction: "Prophet Musa (AS) was sent to Pharaoh and freed the Israelites from slavery. He spoke directly with Allah and received the Torah.",
    biography: [
      {
        title: "The Burning Bush",
        content: "Allah spoke to Musa from a burning bush on Mount Sinai, calling him to prophethood and commanding him to free his people."
      },
      {
        title: "Confronting Pharaoh",
        content: "With his brother Harun, Musa confronted the tyrannical Pharaoh, performing miracles by Allah's permission including the parting of the Red Sea."
      }
    ],
    qualities: [
      { quality: "Courage", description: "Stood up to Pharaoh fearlessly" },
      { quality: "Leadership", description: "Led his people to freedom" }
    ],
    significance: [
      "Spoke directly with Allah",
      "Received the Torah",
      "Freed the Israelites from slavery",
      "Performed great miracles"
    ]
  },
  {
    id: "isa",
    name: "Prophet Isa عليه السلام",
    nameShort: "Prophet Isa",
    arabic: "النبي عيسى عليه السلام",
    title: "The Messiah",
    titleArabic: "المسيح",
    subtitle: "Born miraculously and given great miracles by Allah",
    era: "~4 BCE - ~30 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1670251449626-ac88a04cd1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGFyJTIwbWFuZ2VyJTIwbmlnaHR8ZW58MXx8fHwxNzYzNTMyOTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Shining star in the night, symbolizing the miraculous birth and divine light"
    },
    gradient: "from-[#718096] to-[#4A5568]",
    icon: Sparkles,
    category: "prophets",
    introduction: "Prophet Isa (AS) was born miraculously to Maryam and performed many miracles by Allah's permission. He will return before the Day of Judgment.",
    biography: [
      {
        title: "Miraculous Birth",
        content: "Born to the virgin Maryam through Allah's command 'Be, and it is', Isa (AS) spoke from the cradle defending his mother's honor."
      },
      {
        title: "Miracles by Allah's Permission",
        content: "Isa healed the blind and lepers, brought the dead back to life, and performed many miracles - all by Allah's permission to prove his prophethood."
      }
    ],
    qualities: [
      { quality: "Purity", description: "Born pure and sinless" },
      { quality: "Compassion", description: "Showed great mercy to people" }
    ],
    significance: [
      "Born miraculously to virgin Maryam",
      "Performed great miracles",
      "Will return before Day of Judgment",
      "Messenger to the Israelites"
    ]
  },
  {
    id: "yusuf",
    name: "Prophet Yusuf عليه السلام",
    nameShort: "Prophet Yusuf (Joseph)",
    arabic: "النبي يوسف عليه السلام",
    title: "The Truthful",
    titleArabic: "الصديق",
    subtitle: "From slavery to kingship through patience and righteousness",
    era: "~1800 BCE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1721253342940-c98478198335?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWVwJTIwd2VsbCUyMGFuY2llbnR8ZW58MXx8fHwxNzYzNTMyOTY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Deep well, representing the trial when his brothers threw him into the well"
    },
    gradient: "from-[#2C5282] to-[#1A365D]",
    icon: Star,
    category: "prophets",
    introduction: "Prophet Yusuf (AS) endured trials from his brothers' jealousy to slavery and false imprisonment, eventually becoming a ruler through his patience and trust in Allah.",
    biography: [
      {
        title: "The Dream",
        content: "As a young boy, Yusuf saw a dream of eleven stars, the sun and moon prostrating to him - a prophecy of his future greatness."
      },
      {
        title: "Thrown in the Well",
        content: "His jealous brothers threw him into a well, but Allah protected him and he was rescued by a passing caravan."
      },
      {
        title: "From Prison to Palace",
        content: "Through interpreting dreams and maintaining his integrity, Yusuf rose from prison to become the treasurer of Egypt."
      }
    ],
    qualities: [
      { quality: "Patience", description: "Endured trials with grace" },
      { quality: "Chastity", description: "Resisted temptation" },
      { quality: "Forgiveness", description: "Forgave his brothers" }
    ],
    significance: [
      "Example of patience in adversity",
      "Maintained integrity in power",
      "Forgave those who wronged him",
      "His story teaches beautiful lessons"
    ]
  },
  {
    id: "dawud",
    name: "Prophet Dawud عليه السلام",
    nameShort: "Prophet Dawud (David)",
    arabic: "النبي داود عليه السلام",
    title: "King and Prophet",
    titleArabic: "الملك النبي",
    subtitle: "Given the Zabur and defeated Goliath",
    era: "~1000 BCE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1759103570596-f957c99b4668?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXJwJTIwbXVzaWNhbCUyMGluc3RydW1lbnR8ZW58MXx8fHwxNzYzNTMyOTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Musical instrument, representing his beautiful voice in reciting the Zabur (Psalms)"
    },
    gradient: "from-[#6B5B95] to-[#4A3F6B]",
    icon: BookOpen,
    category: "prophets",
    introduction: "Prophet Dawud (AS) was both a king and prophet, given the Zabur (Psalms) and blessed with a beautiful voice that caused birds and mountains to glorify Allah with him.",
    biography: [
      {
        title: "Defeating Goliath",
        content: "As a young man with strong faith, Dawud defeated the giant Goliath with a single stone from his sling."
      },
      {
        title: "The Zabur",
        content: "Allah revealed the Zabur (Psalms) to Dawud, who would recite it with such beauty that birds and mountains would join in glorifying Allah."
      }
    ],
    qualities: [
      { quality: "Devotion", description: "Devoted to worship" },
      { quality: "Justice", description: "Ruled with fairness" }
    ],
    significance: [
      "Received the Zabur (Psalms)",
      "Defeated Goliath",
      "Just and wise ruler",
      "Beautiful voice in worship"
    ]
  },
  {
    id: "sulaiman",
    name: "Prophet Sulaiman عليه السلام",
    nameShort: "Prophet Sulaiman (Solomon)",
    arabic: "النبي سليمان عليه السلام",
    title: "The Wise King",
    titleArabic: "الملك الحكيم",
    subtitle: "Given dominion over humans, jinn, and animals",
    era: "~970 - 931 BCE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1588432273887-7968301a3d2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb2xkZW4lMjB0aHJvbmUlMjBwYWxhY2V8ZW58MXx8fHwxNzYzNTMyOTY4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Majestic palace architecture, representing the magnificent kingdom and wisdom of Sulaiman"
    },
    gradient: "from-[#D4AF37] to-[#AA8A2E]",
    icon: Crown,
    category: "prophets",
    introduction: "Prophet Sulaiman (AS), son of Dawud, was blessed with wisdom and given control over the wind, jinn, and the ability to understand animals.",
    biography: [
      {
        title: "Kingdom and Wisdom",
        content: "Sulaiman prayed for a kingdom unlike any before or after, and Allah granted him power over jinn, humans, animals, and the wind."
      },
      {
        title: "The Queen of Sheba",
        content: "A hoopoe bird brought news of the Queen of Sheba. Sulaiman invited her to Islam, and she eventually accepted after witnessing his wisdom and power."
      }
    ],
    qualities: [
      { quality: "Wisdom", description: "Exceptional wisdom and judgment" },
      { quality: "Gratitude", description: "Always thankful to Allah" }
    ],
    significance: [
      "Built the Temple in Jerusalem",
      "Controlled jinn and animals",
      "Spread the message of Tawhid",
      "Example of wise leadership"
    ]
  },
  {
    id: "yunus",
    name: "Prophet Yunus عليه السلام",
    nameShort: "Prophet Yunus (Jonah)",
    arabic: "النبي يونس عليه السلام",
    title: "Companion of the Whale",
    titleArabic: "صاحب الحوت",
    subtitle: "His story teaches repentance and Allah's infinite mercy",
    era: "Ancient Times",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1761056214773-b8fbd3f12c91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdoYWxlJTIwZGVlcHxlbnwxfHx8fDE3NjM1MzI5Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Deep ocean waters, representing the trial in the belly of the whale"
    },
    gradient: "from-[#1E4D5C] to-[#0D2B36]",
    icon: Sparkles,
    category: "prophets",
    introduction: "Prophet Yunus (AS) is known for his story with the whale and his powerful supplication that teaches us about sincere repentance.",
    biography: [
      {
        title: "In the Belly of the Whale",
        content: "Swallowed by a great whale, Yunus (AS) made sincere repentance in the darkness, calling: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.'"
      }
    ],
    qualities: [
      { quality: "Repentance", description: "Sincere turning back to Allah" },
      { quality: "Humility", description: "Acknowledged his mistake" }
    ],
    significance: [
      "His dua is recited by Muslims in distress",
      "Teaches the importance of patience",
      "Example of sincere repentance",
      "Allah's mercy saved him"
    ]
  },
  {
    id: "ayyub",
    name: "Prophet Ayyub عليه السلام",
    nameShort: "Prophet Ayyub (Job)",
    arabic: "النبي أيوب عليه السلام",
    title: "The Patient",
    titleArabic: "الصابر",
    subtitle: "Example of patience through severe trials",
    era: "Ancient Times",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1723915373131-2ee206896ceb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWVsZCUyMHdoZWF0JTIwbGFuZHNjYXBlfGVufDF8fHx8MTc2MzUzMjk2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Fertile fields, representing restoration after trials and Allah's blessings"
    },
    gradient: "from-[#556B2F] to-[#3A4A21]",
    icon: Scroll,
    category: "prophets",
    introduction: "Prophet Ayyub (AS) endured severe trials of health and wealth with extraordinary patience, never complaining, becoming the ultimate example of patience.",
    biography: [
      {
        title: "Severe Trials",
        content: "Ayyub lost his wealth, children, and health, yet never lost faith in Allah, saying only 'Indeed, adversity has touched me, and you are the Most Merciful.'"
      },
      {
        title: "Restoration",
        content: "After years of patience, Allah restored Ayyub's health, doubled his wealth, and blessed him with children again."
      }
    ],
    qualities: [
      { quality: "Patience", description: "Extraordinary patience in adversity" },
      { quality: "Faith", description: "Unwavering faith despite trials" }
    ],
    significance: [
      "Ultimate example of patience",
      "Never lost faith in trials",
      "Rewarded greatly for patience",
      "His story inspires millions"
    ]
  },

  // ============ COMPANIONS (Sahabah) ============
  {
    id: "abu-bakr",
    name: "Abu Bakr As-Siddiq رضي الله عنه",
    nameShort: "Abu Bakr As-Siddiq",
    arabic: "أبو بكر الصديق رضي الله عنه",
    title: "The Truthful",
    titleArabic: "الصديق",
    subtitle: "First Caliph and closest companion of the Prophet ﷺ",
    era: "573 - 634 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1484198069781-cbb16fdfe3eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBmb290cHJpbnRzJTIwc2FuZHxlbnwxfHx8fDE3NjM1MzI5Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Desert footprints, symbolizing the journey of Hijra with the Prophet ﷺ"
    },
    gradient: "from-[#4299E1] to-[#2B6CB0]",
    icon: Shield,
    category: "companions",
    introduction: "Abu Bakr (RA) was the closest companion of Prophet Muhammad ﷺ and the first adult male to accept Islam. He became the first Caliph after the Prophet's death.",
    biography: [
      {
        title: "First to Believe",
        content: "Abu Bakr was the first adult man to accept Islam, never hesitating when the Prophet told him about his message."
      },
      {
        title: "Companion in Hijra",
        content: "He accompanied the Prophet ﷺ during the migration to Madinah, staying with him in the Cave of Thawr."
      },
      {
        title: "First Caliph",
        content: "After the Prophet's death, Abu Bakr became the first Caliph, preserving the unity of Muslims and compiling the Quran."
      }
    ],
    qualities: [
      { quality: "Truthfulness", description: "Known as As-Siddiq (The Truthful)" },
      { quality: "Generosity", description: "Spent his wealth for Islam" },
      { quality: "Loyalty", description: "Most loyal companion" }
    ],
    significance: [
      "First adult male to accept Islam",
      "Accompanied the Prophet in Hijra",
      "First Caliph of Islam",
      "Compiled the Quran into one book"
    ]
  },
  {
    id: "umar",
    name: "Umar ibn al-Khattab رضي الله عنه",
    nameShort: "Umar ibn al-Khattab",
    arabic: "عمر بن الخطاب رضي الله عنه",
    title: "Al-Farooq",
    titleArabic: "الفاروق",
    subtitle: "Second Caliph known for justice and expansion",
    era: "584 - 644 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1760089449852-e8cade7feb53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FsZXMlMjBqdXN0aWNlJTIwYmFsYW5jZXxlbnwxfHx8fDE3NjM1MDI2MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Scales of justice, symbolizing his renowned fairness and just leadership"
    },
    gradient: "from-[#5A67D8] to-[#434190]",
    icon: Scale,
    category: "companions",
    introduction: "Umar ibn al-Khattab (RA) was the second Caliph of Islam and one of the most powerful and just rulers in Islamic history.",
    biography: [
      {
        title: "Powerful Conversion",
        content: "Initially a fierce opponent, Umar's conversion to Islam greatly strengthened the Muslim community, allowing them to pray openly at the Kaaba."
      },
      {
        title: "Just Leadership",
        content: "As Caliph, Umar established many Islamic institutions, expanded the empire, and was known for his absolute justice and humility."
      },
      {
        title: "Expansion of Masjid al-Haram",
        content: "Umar was the first to expand Masjid al-Haram beyond its original boundaries."
      }
    ],
    qualities: [
      { quality: "Justice", description: "Known for absolute fairness" },
      { quality: "Strength", description: "Powerful leader" },
      { quality: "Humility", description: "Remained humble despite power" }
    ],
    significance: [
      "First to expand Masjid al-Haram",
      "Established many Islamic institutions",
      "Expanded Islamic territories greatly",
      "Known for justice and wisdom"
    ]
  },
  {
    id: "uthman",
    name: "Uthman ibn Affan رضي الله عنه",
    nameShort: "Uthman ibn Affan",
    arabic: "عثمان بن عفان رضي الله عنه",
    title: "Dhun-Nurayn",
    titleArabic: "ذو النورين",
    subtitle: "Third Caliph, married to two daughters of the Prophet ﷺ",
    era: "576 - 656 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1720701575003-51dafcf39cb4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwbWFudXNjcmlwdHMlMjBxdXJhbnxlbnwxfHx8fDE3NjM1MzI5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Ancient manuscripts, representing his compilation and standardization of the Quran"
    },
    gradient: "from-[#667EEA] to-[#4C51BF]",
    icon: Book,
    category: "companions",
    introduction: "Uthman ibn Affan (RA) was the third Caliph, known for his generosity and for standardizing the Quran into one official compilation.",
    biography: [
      {
        title: "The Generous",
        content: "Uthman was extremely generous, funding the army and digging the well of Rumah for public use."
      },
      {
        title: "Standardizing the Quran",
        content: "He compiled the Quran into one standardized text, preventing any variation and preserving it for all time."
      }
    ],
    qualities: [
      { quality: "Generosity", description: "Extremely generous with wealth" },
      { quality: "Modesty", description: "Very modest and humble" }
    ],
    significance: [
      "Standardized the Quranic text",
      "Married to two daughters of the Prophet",
      "Funded many Islamic causes",
      "Expanded the Islamic state"
    ]
  },
  {
    id: "ali",
    name: "Ali ibn Abi Talib رضي الله عنه",
    nameShort: "Ali ibn Abi Talib",
    arabic: "علي بن أبي طالب رضي الله عنه",
    title: "The Lion of Allah",
    titleArabic: "أسد الله",
    subtitle: "Fourth Caliph, cousin and son-in-law of the Prophet ﷺ",
    era: "600 - 661 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1738697216745-ef867de964b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd29yZCUyMHNoaWVsZCUyMGFuY2llbnR8ZW58MXx8fHwxNzYzNTMyOTcxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Sword and shield, representing his courage in defending Islam and knowledge"
    },
    gradient: "from-[#48BB78] to-[#38A169]",
    icon: Shield,
    category: "companions",
    introduction: "Ali ibn Abi Talib (RA) was the fourth Caliph, cousin and son-in-law of Prophet Muhammad ﷺ, known for his knowledge, bravery, and devotion.",
    biography: [
      {
        title: "First Child to Accept Islam",
        content: "Ali was raised in the Prophet's household and was the first child to accept Islam."
      },
      {
        title: "Bravery in Battle",
        content: "Known for his exceptional courage in battles, protecting the Prophet and Islam."
      },
      {
        title: "Gate of Knowledge",
        content: "The Prophet said: 'I am the city of knowledge, and Ali is its gate.'"
      }
    ],
    qualities: [
      { quality: "Knowledge", description: "Deep Islamic knowledge" },
      { quality: "Bravery", description: "Fearless in battle" },
      { quality: "Piety", description: "Devoted worshipper" }
    ],
    significance: [
      "Fourth Caliph of Islam",
      "First child to accept Islam",
      "Known for knowledge and bravery",
      "Married to Fatimah, daughter of the Prophet"
    ]
  },
  {
    id: "bilal",
    name: "Bilal ibn Rabah رضي الله عنه",
    nameShort: "Bilal ibn Rabah",
    arabic: "بلال بن رباح رضي الله عنه",
    title: "The First Muezzin",
    titleArabic: "المؤذن الأول",
    subtitle: "First muezzin of Islam, endured torture for faith",
    era: "580 - 640 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1761427915702-45ec42edbb81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5hcmV0JTIwbW9zcXVlJTIwY2FsbHxlbnwxfHx8fDE3NjM1MzI5NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Mosque minaret, representing the call to prayer (adhan) that he first made"
    },
    gradient: "from-[#2D3748] to-[#1A202C]",
    icon: Star,
    category: "companions",
    introduction: "Bilal (RA) was the first muezzin in Islam, known for his beautiful voice and unwavering faith despite severe torture as a slave.",
    biography: [
      {
        title: "Torture for Faith",
        content: "As a slave, Bilal was tortured severely for accepting Islam, but he only said 'Ahad, Ahad' (One, One)."
      },
      {
        title: "First Muezzin",
        content: "Freed by Abu Bakr, he was chosen by the Prophet to be the first person to call Muslims to prayer."
      }
    ],
    qualities: [
      { quality: "Steadfastness", description: "Never wavered in faith" },
      { quality: "Beautiful Voice", description: "Blessed with melodious voice" }
    ],
    significance: [
      "First muezzin of Islam",
      "Endured severe torture for faith",
      "Freed by Abu Bakr",
      "His adhan echoes through history"
    ]
  },

  // ============ OTHERS (Historical Figures & Prophet's Wives) ============
  {
    id: "hajar",
    name: "Sayyidatina Hajar عليها السلام",
    nameShort: "Sayyidatina Hajar",
    arabic: "سيدتنا هاجر عليها السلام",
    title: "Mother of the Arabs",
    titleArabic: "أم العرب",
    subtitle: "Her faith created the sacred ritual of Sa'i",
    era: "~2000 BCE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1484198069781-cbb16fdfe3eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNlcnQlMjBmb290cHJpbnRzJTIwc2FuZHxlbnwxfHx8fDE3NjM1MzI5Njl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Desert landscape, where she ran between Safa and Marwah seeking water"
    },
    gradient: "from-[#744210] to-[#4A2A0B]",
    icon: Heart,
    category: "others",
    introduction: "Sayyidatina Hajar was the wife of Prophet Ibrahim (AS) and mother of Prophet Ismail (AS). Her story of faith and perseverance is commemorated in Sa'i.",
    biography: [
      {
        title: "Trust in Allah",
        content: "When Ibrahim was leaving, she asked if Allah commanded this. Upon hearing yes, she said: 'Then He will not abandon us.'"
      },
      {
        title: "The Search for Water",
        content: "She ran between Safa and Marwah seven times searching for water, which became a sacred ritual."
      }
    ],
    connectionToRituals: [
      {
        ritual: "Sa'i - Running between Safa and Marwah",
        description: "Every pilgrim retraces her footsteps, commemorating her trust in Allah.",
        verse: "Indeed, as-Safa and al-Marwah are among the symbols of Allah. (Quran 2:158)"
      }
    ],
    qualities: [
      { quality: "Trust in Allah", description: "Complete reliance on Allah" },
      { quality: "Strength", description: "Physical and spiritual strength" }
    ],
    significance: [
      "Created the sacred ritual of Sa'i",
      "Mother of the Arab people",
      "Example of trust in Allah",
      "Her actions performed by millions"
    ]
  },
  {
    id: "maryam",
    name: "Sayyidatina Maryam عليها السلام",
    nameShort: "Sayyidatina Maryam",
    arabic: "سيدتنا مريم عليها السلام",
    title: "The Chosen One",
    titleArabic: "المصطفاة",
    subtitle: "Mother of Prophet Isa, chosen above all women",
    era: "~20 BCE - ~40 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1700981757030-56a3dc656329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZW1wbGUlMjBhbmNpZW50JTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2MzUzMjk3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Ancient temple, where she was raised in devotion and worship"
    },
    gradient: "from-[#7C3AED] to-[#5B21B6]",
    icon: Sparkles,
    category: "others",
    introduction: "Sayyidatina Maryam (AS), mother of Prophet Isa, was chosen by Allah above all women of the worlds for her purity and devotion.",
    biography: [
      {
        title: "Devoted Worshipper",
        content: "Raised in the temple under the care of Prophet Zakariya, she devoted herself entirely to worship."
      },
      {
        title: "Miraculous Provisions",
        content: "Zakariya would find fruits out of season in her prayer chamber - provisions sent by Allah."
      },
      {
        title: "Mother of Isa",
        content: "Allah chose her to give birth to Isa miraculously, without a father."
      }
    ],
    qualities: [
      { quality: "Purity", description: "Pure in faith and character" },
      { quality: "Devotion", description: "Devoted entirely to worship" }
    ],
    significance: [
      "Only woman mentioned by name in Quran",
      "Mother of Prophet Isa",
      "Chapter of Quran named after her",
      "Chosen above all women"
    ]
  },
  {
    id: "khadijah",
    name: "Sayyidatina Khadijah رضي الله عنها",
    nameShort: "Sayyidatina Khadijah",
    arabic: "سيدتنا خديجة رضي الله عنها",
    title: "Mother of the Believers",
    titleArabic: "أم المؤمنين",
    subtitle: "First wife of the Prophet ﷺ and first believer",
    era: "555 - 619 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1703856552873-1e131608335c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJhdmFuJTIwY2FtZWxzJTIwZGVzZXJ0fGVufDF8fHx8MTc2MzUzMjk3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Caravan in the desert, representing her successful merchant business"
    },
    gradient: "from-[#ED8936] to-[#C05621]",
    icon: Heart,
    category: "others",
    introduction: "Sayyidatina Khadijah (RA) was the first wife of Prophet Muhammad ﷺ, the first person to accept Islam, and a source of immense support during the early years of Islam.",
    biography: [
      {
        title: "Successful Merchant",
        content: "Khadijah was a successful businesswoman, known for her integrity and wisdom."
      },
      {
        title: "First Believer",
        content: "She was the first person to believe in the Prophet's message, offering unwavering support."
      },
      {
        title: "Mother of Fatimah",
        content: "She gave birth to Fatimah, who became the mother of Hasan and Husain."
      }
    ],
    qualities: [
      { quality: "Support", description: "Unwavering support for the Prophet" },
      { quality: "Wisdom", description: "Wise and intelligent" },
      { quality: "Generosity", description: "Spent her wealth for Islam" }
    ],
    significance: [
      "First person to accept Islam",
      "Supported the Prophet through hardships",
      "Mother of Fatimah",
      "Successful businesswoman"
    ]
  },
  {
    id: "aisha",
    name: "Sayyidatina Aisha رضي الله عنها",
    nameShort: "Sayyidatina Aisha",
    arabic: "سيدتنا عائشة رضي الله عنها",
    title: "The Beloved Scholar",
    titleArabic: "العالمة المحبوبة",
    subtitle: "Beloved wife of the Prophet ﷺ and great scholar",
    era: "613 - 678 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1565719376829-614b70ee220f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMG1hbnVzY3JpcHRzJTIwaXNsYW1pY3xlbnwxfHx8fDE3NjM1MzI5NzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Islamic manuscripts and books, representing her vast knowledge and scholarship"
    },
    gradient: "from-[#ECC94B] to-[#D69E2E]",
    icon: BookOpen,
    category: "others",
    introduction: "Sayyidatina Aisha (RA), daughter of Abu Bakr, was one of the Prophet's wives and became one of the greatest scholars of Islam, narrating thousands of hadiths.",
    biography: [
      {
        title: "Scholar of Islam",
        content: "Aisha narrated over 2,000 hadiths and taught many companions, becoming a reference for Islamic knowledge."
      },
      {
        title: "The Prophet's Beloved",
        content: "She was deeply loved by the Prophet ﷺ, and many revelations came while he was with her."
      }
    ],
    qualities: [
      { quality: "Knowledge", description: "Exceptional Islamic scholarship" },
      { quality: "Intelligence", description: "Sharp intellect" },
      { quality: "Teaching", description: "Taught many companions" }
    ],
    significance: [
      "Narrated over 2,000 hadiths",
      "Taught many companions",
      "One of the most knowledgeable scholars",
      "Beloved wife of the Prophet"
    ]
  },
  {
    id: "fatimah",
    name: "Sayyidatina Fatimah رضي الله عنها",
    nameShort: "Sayyidatina Fatimah",
    arabic: "سيدتنا فاطمة رضي الله عنها",
    title: "The Radiant",
    titleArabic: "الزهراء",
    subtitle: "Beloved daughter of Prophet Muhammad ﷺ",
    era: "605 - 632 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1687692190994-a10a9b35903c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXJzJTIwYmxvb21pbmclMjBuYXR1cmV8ZW58MXx8fHwxNzYzNTMyOTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Blooming flowers, symbolizing purity, devotion, and radiance"
    },
    gradient: "from-[#F687B3] to-[#D53F8C]",
    icon: Heart,
    category: "others",
    introduction: "Sayyidatina Fatimah (RA), daughter of Prophet Muhammad ﷺ and Khadijah, known for her piety, devotion, and as mother of Hasan and Husain.",
    biography: [
      {
        title: "Beloved Daughter",
        content: "The Prophet would stand when Fatimah entered, showing great respect and love for her."
      },
      {
        title: "Model of Piety",
        content: "Despite hardships, she remained devoted to worship and serving her family with patience."
      }
    ],
    qualities: [
      { quality: "Piety", description: "Extremely devoted to worship" },
      { quality: "Patience", description: "Patient in hardship" },
      { quality: "Purity", description: "Pure in character" }
    ],
    significance: [
      "Daughter of the Prophet ﷺ",
      "Wife of Ali ibn Abi Talib",
      "Mother of Hasan and Husain",
      "Leader of women in Paradise"
    ]
  },
  {
    id: "abdul-muttalib",
    name: "Abdul-Muttalib",
    nameShort: "Abdul-Muttalib",
    arabic: "عبد المطلب",
    title: "Guardian of the Kaaba",
    titleArabic: "سيد قريش",
    subtitle: "Grandfather of the Prophet ﷺ, rediscovered Zamzam",
    era: "497 - 578 CE",
    illustration: {
      imageUrl: "https://images.unsplash.com/photo-1662926912257-514bbe9d4ba3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW16YW0lMjB3ZWxsJTIwd2F0ZXJ8ZW58MXx8fHwxNzYzNTMyOTcyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Well of water, representing the rediscovery of the blessed Zamzam"
    },
    gradient: "from-[#975A16] to-[#6B4012]",
    icon: Award,
    category: "others",
    introduction: "Abdul-Muttalib was the grandfather of Prophet Muhammad ﷺ, a respected leader who rediscovered the well of Zamzam and protected the Kaaba.",
    biography: [
      {
        title: "Rediscovery of Zamzam",
        content: "After Zamzam had been buried for centuries, Abdul-Muttalib had a dream showing where to dig, restoring this blessed well."
      },
      {
        title: "Protection of the Kaaba",
        content: "When Abraha's army came to destroy the Kaaba, he said 'The House has a Lord who will protect it.' Allah sent birds to defeat them."
      }
    ],
    qualities: [
      { quality: "Trust in Allah", description: "Complete reliance on Allah's protection" },
      { quality: "Nobility", description: "Known for noble character" }
    ],
    significance: [
      "Rediscovered the well of Zamzam",
      "Grandfather of Prophet Muhammad ﷺ",
      "Guardian of the Kaaba",
      "Defended Mecca from Abraha"
    ]
  }
];

export function getHerosByCategory(category: HeroCategory | "all"): RihlahHero[] {
  if (category === "all") return rihlahHeroes;
  return rihlahHeroes.filter(hero => hero.category === category);
}

export function getHeroById(id: string): RihlahHero | undefined {
  return rihlahHeroes.find(hero => hero.id === id);
}

export const categoryColors = {
  prophets: {
    gradient: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50 dark:bg-emerald-950",
    border: "border-emerald-200 dark:border-emerald-800",
    text: "text-emerald-700 dark:text-emerald-300",
    badge: "bg-emerald-500",
    ring: "ring-emerald-500/20"
  },
  companions: {
    gradient: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50 dark:bg-blue-950",
    border: "border-blue-200 dark:border-blue-800",
    text: "text-blue-700 dark:text-blue-300",
    badge: "bg-blue-500",
    ring: "ring-blue-500/20"
  },
  others: {
    gradient: "from-purple-500 to-pink-600",
    bg: "bg-purple-50 dark:bg-purple-950",
    border: "border-purple-200 dark:border-purple-800",
    text: "text-purple-700 dark:text-purple-300",
    badge: "bg-purple-500",
    ring: "ring-purple-500/20"
  }
};