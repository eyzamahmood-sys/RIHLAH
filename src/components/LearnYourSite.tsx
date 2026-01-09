import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  ChevronLeft,
  MapPin,
  Star,
  Sparkles,
  Clock,
  Users,
  Heart,
  MessageCircle,
  BookOpen,
  UserCircle
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";

interface LearnYourSiteProps {
  onBack: () => void;
  onNavigate?: (view: string) => void;
}

export function LearnYourSite({ onBack, onNavigate }: LearnYourSiteProps) {
  const { t } = useLanguage();

  const sites = [
    {
      id: "kaaba",
      name: t.learnYourSite.kaaba,
      arabic: "الكعبة المشرفة",
      tagline: "The House of Allah",
      image: "https://images.unsplash.com/photo-1704104501136-8f35402af395?w=800",
      gradient: "from-[#2D1810] to-[#4A2F1F]",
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
        "Tawaf: Circling the Kaaba seven times counterclockwise",
        "Touching or kissing the Black Stone (Hajar al-Aswad) if possible",
        "Praying two rak'ahs at Maqam Ibrahim after Tawaf",
        "Making Dua while facing the Kaaba"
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
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=800",
      gradient: "from-[#4A2F1F] to-[#6B5B4A]",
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
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5E8D8] to-background dark:from-[#0A1628] dark:to-[#1A2838] pb-24">
      {/* Header */}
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
              <h1 className="text-xl text-foreground">{t.learnYourSite.title}</h1>
            </div>
            <p className="text-sm text-muted-foreground">{t.learnYourSite.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Sacred Locations */}
      <div className="px-6 py-8 space-y-8">
        {sites.map((site, index) => (
          <Card key={site.id} className="overflow-hidden border-none shadow-2xl rounded-[2rem] animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
            {/* Hero Image */}
            <div className="relative h-64 overflow-hidden">
              <ImageWithFallback
                src={site.image}
                alt={site.name}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${site.gradient} opacity-60`} />
              
              {/* Overlay Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <Badge className="w-fit mb-3 bg-white/20 backdrop-blur-md text-white border border-white/30">
                  {t.learnYourSite.sacred}
                </Badge>
                <h2 className="text-white text-3xl mb-2">{site.name}</h2>
                <p className="text-white/90 text-xl font-arabic mb-2">{site.arabic}</p>
                <p className="text-white/80 text-sm">{site.tagline}</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Overview */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-lg text-foreground">{t.learnYourSite.overview}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {site.significance[0]}
                </p>
              </div>

              {/* Significance */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-lg text-foreground">{t.learnYourSite.significance}</h3>
                </div>
                <ul className="space-y-2">
                  {site.significance.slice(1).map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                      <Heart className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* History */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-lg text-foreground">{t.learnYourSite.history}</h3>
                </div>
                <ul className="space-y-2">
                  {site.history.map((event, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] mt-1.5 flex-shrink-0" />
                      <span>{event}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Rituals */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="text-lg text-foreground">{t.learnYourSite.rituals}</h3>
                </div>
                <ul className="space-y-2">
                  {site.rituals.map((ritual, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground text-sm">
                      <Star className="w-4 h-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                      <span>{ritual}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}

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

      <style>{`
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
