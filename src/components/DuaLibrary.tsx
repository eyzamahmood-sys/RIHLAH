import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search,
  BookOpen,
  Heart,
  Volume2,
  Copy,
  Star,
  Sparkles,
  Clock,
  Home,
  MapPin,
  Utensils,
  Moon,
  Sun,
  ChevronLeft,
  MessageCircle,
  BookmarkPlus
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface DuaLibraryProps {
  onBack: () => void;
  onNavigate?: (view: string) => void;
}

export function DuaLibrary({ onBack, onNavigate }: DuaLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const duaCategories = [
    {
      id: "umrah",
      name: "Umrah Rituals",
      icon: MapPin,
      color: "from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700",
      bgColor: "bg-emerald-50 dark:bg-emerald-950/30",
      textColor: "text-emerald-700 dark:text-emerald-400",
      count: 15
    },
    {
      id: "daily",
      name: "Daily Duas",
      icon: Sun,
      color: "from-amber-500 to-orange-600 dark:from-amber-600 dark:to-orange-700",
      bgColor: "bg-amber-50 dark:bg-amber-950/30",
      textColor: "text-amber-700 dark:text-amber-400",
      count: 24
    },
    {
      id: "travel",
      name: "Travel",
      icon: Home,
      color: "from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700",
      bgColor: "bg-blue-50 dark:bg-blue-950/30",
      textColor: "text-blue-700 dark:text-blue-400",
      count: 8
    },
    {
      id: "food",
      name: "Food & Drink",
      icon: Utensils,
      color: "from-purple-500 to-pink-600 dark:from-purple-600 dark:to-pink-700",
      bgColor: "bg-purple-50 dark:bg-purple-950/30",
      textColor: "text-purple-700 dark:text-purple-400",
      count: 6
    }
  ];

  const essentialDuas = [
    {
      id: "1",
      category: "umrah",
      title: "Dua for Entering Masjid al-Haram",
      arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
      transliteration: "Allahumma aftah lī abwāba rahmatika",
      translation: "O Allah, open for me the doors of Your mercy",
      reference: "Sahih Muslim 713",
      isFavorite: false,
      occasion: "When entering the Haram",
      image: "https://images.unsplash.com/photo-1704104501136-8f35402af395?w=400"
    },
    {
      id: "2",
      category: "umrah",
      title: "Talbiyah",
      arabic: "لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ",
      transliteration: "Labbayka Allāhumma labbayk, labbayka lā sharīka laka labbayk. Inna al-ḥamda wa n-ni'mata laka wa l-mulk, lā sharīka lak",
      translation: "Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise, grace and sovereignty belong to You. You have no partner.",
      reference: "Sahih Muslim 1184",
      isFavorite: true,
      occasion: "During Ihram",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=400"
    },
    {
      id: "3",
      category: "umrah",
      title: "Dua at Multazam",
      arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
      transliteration: "Rabbanā ātinā fī d-dunyā ḥasanatan wa fī l-ākhirati ḥasanatan wa qinā 'adhāba n-nār",
      translation: "Our Lord, give us good in this world and good in the Hereafter and protect us from the punishment of the Fire",
      reference: "Quran 2:201",
      isFavorite: false,
      occasion: "At Multazam (between door and Black Stone)",
      image: "https://images.unsplash.com/photo-1646931826929-97e6951f150f?w=400"
    },
    {
      id: "4",
      category: "umrah",
      title: "Dua During Tawaf",
      arabic: "سُبْحَانَ اللهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللهُ وَاللهُ أَكْبَرُ وَلَا حَوْلَ وَا لَا قُوَّةَ إِلَّا بِاللهِ",
      transliteration: "Subḥān Allāh wa l-ḥamdu lillāh wa lā ilāha illā Allāh wa Allāhu akbar wa lā ḥawla wa lā quwwata illā billāh",
      translation: "Glory be to Allah, and praise be to Allah, and there is no god but Allah, and Allah is the Greatest, and there is no power and no strength except with Allah",
      reference: "Various authentic sources",
      isFavorite: true,
      occasion: "While performing Tawaf",
      image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=400"
    },
    {
      id: "5",
      category: "umrah",
      title: "Dua at Safa and Marwah",
      arabic: "إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللهِ",
      transliteration: "Inna ṣ-Ṣafā wa l-Marwata min sha'ā'iri Llāh",
      translation: "Indeed, Safa and Marwah are among the symbols of Allah",
      reference: "Quran 2:158",
      isFavorite: false,
      occasion: "When beginning Sa'i",
      image: "https://images.unsplash.com/photo-1612153791801-1bbbc9b1df48?w=400"
    },
    {
      id: "6",
      category: "daily",
      title: "Morning Remembrance",
      arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ",
      transliteration: "Aṣbaḥnā wa aṣbaḥa l-mulku lillāh, wa l-ḥamdu lillāh",
      translation: "We have entered the morning and with it all the dominion is Allah's, and all praise is for Allah",
      reference: "Sahih Muslim",
      isFavorite: false,
      occasion: "Every morning",
      image: "https://images.unsplash.com/photo-1589167626936-9accfc5d68ea?w=400"
    },
    {
      id: "7",
      category: "travel",
      title: "Dua for Traveling",
      arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
      transliteration: "Subḥāna lladhī sakhkhara lanā hādhā wa mā kunnā lahu muqrinīn, wa innā ilā rabbinā la-munqalibūn",
      translation: "Glory be to Him who has subjected this to us, and we could never have it otherwise. And indeed we, to our Lord, will surely return",
      reference: "Sunan Abu Dawud 2602",
      isFavorite: true,
      occasion: "When starting a journey",
      image: "https://images.unsplash.com/photo-1610847770058-76f02e14db5d?w=400"
    },
    {
      id: "8",
      category: "food",
      title: "Before Eating",
      arabic: "بِسْمِ اللهِ",
      transliteration: "Bismillāh",
      translation: "In the name of Allah",
      reference: "Sahih Bukhari & Muslim",
      isFavorite: false,
      occasion: "Before every meal",
      image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=400"
    }
  ];

  const toggleFavorite = (duaId: string) => {
    setFavorites(prev => 
      prev.includes(duaId) 
        ? prev.filter(id => id !== duaId)
        : [...prev, duaId]
    );
  };

  const filteredDuas = essentialDuas.filter(dua => {
    const matchesSearch = dua.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dua.transliteration.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dua.translation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !activeCategory || dua.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pb-24">
      {/* Enhanced Hero Header */}
      <div className="relative h-80 overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-600 via-emerald-600 to-cyan-700 dark:from-teal-900 dark:via-emerald-900 dark:to-cyan-950" />
        
        {/* Animated Pattern Overlay */}
        <div className="absolute inset-0 opacity-20 dark:opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.15) 0%, transparent 50%)
            `
          }} />
        </div>

        {/* Decorative Islamic Pattern */}
        <div className="absolute inset-0 opacity-[0.07] dark:opacity-[0.05]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />

        {/* Floating Elements */}
        <div className="absolute top-12 right-16 w-20 h-20 rounded-full bg-white/10 dark:bg-white/5 backdrop-blur-3xl animate-pulse" />
        <div className="absolute bottom-16 left-16 w-32 h-32 rounded-full bg-emerald-300/10 dark:bg-emerald-700/10 backdrop-blur-3xl" style={{ animation: 'pulse 3s ease-in-out infinite' }} />
        
        {/* Decorative Book Icon */}
        <div className="absolute right-8 top-16 opacity-10 dark:opacity-5">
          <BookOpen className="w-40 h-40 text-white" strokeWidth={1} />
        </div>

        {/* Back Button */}
        <Button
          onClick={onBack}
          variant="ghost"
          size="icon"
          className="absolute top-6 left-6 z-20 rounded-full bg-white/10 dark:bg-white/5 backdrop-blur-xl hover:bg-white/20 dark:hover:bg-white/10 text-white border border-white/20 dark:border-white/10 transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>

        {/* Content */}
        <div className="relative z-10 p-6 pt-24">
          <div className="max-w-3xl mx-auto">
            {/* Icon and Badge */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-20 h-20 rounded-3xl bg-white/15 dark:bg-white/10 backdrop-blur-xl flex items-center justify-center shadow-2xl border border-white/20 dark:border-white/10">
                <BookOpen className="w-10 h-10 text-white" strokeWidth={2} />
              </div>
              <div>
                <Badge className="bg-white/20 dark:bg-white/10 text-white border border-white/30 dark:border-white/20 backdrop-blur-xl mb-2">
                  <Sparkles className="w-3 h-3 mr-1.5" />
                  Essential Collection
                </Badge>
                <h1 className="text-white text-4xl drop-shadow-lg">Dua Library</h1>
              </div>
            </div>
            <p className="text-white/90 dark:text-white/80 text-lg max-w-xl leading-relaxed">
              Authentic supplications from the Qur'an and Hadith to strengthen your spiritual connection
            </p>
          </div>
        </div>

        {/* Smooth Bottom Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 dark:from-slate-950 via-slate-50/50 dark:via-slate-950/50 to-transparent" />
      </div>

      {/* Content Section */}
      <div className="px-6 -mt-16 relative z-10 max-w-3xl mx-auto">
        {/* Enhanced Search Bar */}
        <Card className="p-2 mb-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl rounded-3xl backdrop-blur-xl">
          <div className="relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search duas by title, transliteration, or translation..."
              className="pl-14 pr-4 bg-slate-50 dark:bg-slate-950/50 border-none rounded-2xl h-14 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
          </div>
        </Card>

        {/* Categories Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-slate-900 dark:text-slate-100 text-xl flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Browse by Category
            </h3>
            {activeCategory && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveCategory(null)}
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
              >
                Clear filter
              </Button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            {duaCategories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <Card 
                  key={category.id}
                  onClick={() => setActiveCategory(isActive ? null : category.id)}
                  className={`p-5 border-2 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${
                    isActive 
                      ? `${category.bgColor} border-current shadow-lg` 
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-md hover:shadow-lg'
                  } rounded-2xl`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <Icon className="w-6 h-6 text-white" strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className={`${isActive ? category.textColor : 'text-slate-900 dark:text-slate-100'} mb-1`}>
                        {category.name}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {category.count} duas
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Duas List Header */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-slate-900 dark:text-slate-100 text-xl">
            {activeCategory 
              ? `${duaCategories.find(c => c.id === activeCategory)?.name} Duas` 
              : 'All Duas'}
          </h3>
          <Badge className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-700 dark:to-teal-700 text-white border-none shadow-md">
            {filteredDuas.length} {filteredDuas.length === 1 ? 'dua' : 'duas'}
          </Badge>
        </div>

        {/* Duas Cards */}
        <div className="space-y-5 mb-8">
          {filteredDuas.map((dua) => {
            const isFavorited = favorites.includes(dua.id);
            const category = duaCategories.find(c => c.id === dua.category);
            
            return (
              <Card 
                key={dua.id}
                className="p-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl hover:shadow-2xl transition-all rounded-3xl overflow-hidden"
              >
                {/* Header with Image */}
                <div className="relative h-40">
                  <ImageWithFallback
                    src={dua.image}
                    alt={dua.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/60 to-slate-900/20" />
                  
                  {/* Category Badge */}
                  {category && (
                    <Badge className={`absolute top-4 left-4 ${category.bgColor} ${category.textColor} border-none backdrop-blur-xl`}>
                      {category.name}
                    </Badge>
                  )}
                  
                  {/* Title and Actions */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <h4 className="text-white mb-2 text-lg">{dua.title}</h4>
                        <div className="flex items-center gap-2">
                          <Badge className="bg-white/15 dark:bg-white/10 text-white border-none text-xs backdrop-blur-xl">
                            <Clock className="w-3 h-3 mr-1.5" />
                            {dua.occasion}
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full bg-white/15 dark:bg-white/10 backdrop-blur-xl hover:bg-white/25 dark:hover:bg-white/20 flex-shrink-0 border border-white/20 dark:border-white/10"
                        onClick={() => toggleFavorite(dua.id)}
                      >
                        <Heart 
                          className={`w-5 h-5 transition-all ${
                            isFavorited 
                              ? 'fill-rose-500 text-rose-500' 
                              : 'text-white'
                          }`} 
                        />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Arabic Text */}
                  <div className="mb-5 p-5 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950/50 dark:to-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 text-right">
                    <p className="text-slate-900 dark:text-slate-100 text-2xl leading-loose" style={{ fontFamily: 'Traditional Arabic, serif' }}>
                      {dua.arabic}
                    </p>
                  </div>

                  {/* Transliteration */}
                  <div className="mb-4 p-4 bg-amber-50 dark:bg-amber-950/20 rounded-xl border border-amber-200 dark:border-amber-900/30">
                    <p className="text-xs text-amber-700 dark:text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-amber-600 dark:bg-amber-400"></span>
                      Transliteration
                    </p>
                    <p className="text-slate-900 dark:text-slate-100 italic leading-relaxed">{dua.transliteration}</p>
                  </div>

                  {/* Translation */}
                  <div className="mb-5 p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-200 dark:border-emerald-900/30">
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-emerald-600 dark:bg-emerald-400"></span>
                      Translation
                    </p>
                    <p className="text-slate-900 dark:text-slate-100 leading-relaxed">{dua.translation}</p>
                  </div>

                  {/* Reference */}
                  <div className="flex items-center gap-2 mb-5">
                    <Badge className="bg-gradient-to-r from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-700 text-slate-900 dark:text-slate-100 border-none shadow-sm">
                      <BookOpen className="w-3 h-3 mr-1.5" />
                      {dua.reference}
                    </Badge>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      size="sm"
                      className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 dark:from-emerald-700 dark:to-teal-700 dark:hover:from-emerald-600 dark:hover:to-teal-600 text-white rounded-xl h-11 shadow-lg transition-all"
                    >
                      <Volume2 className="w-4 h-4 mr-2" />
                      Listen
                    </Button>
                    <Button 
                      size="sm"
                      variant="outline"
                      className="border-2 border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 h-11 transition-all"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredDuas.length === 0 && (
          <Card className="p-12 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl">
            <BookOpen className="w-16 h-16 mx-auto mb-4 text-slate-300 dark:text-slate-700" />
            <h3 className="text-slate-900 dark:text-slate-100 mb-2">No duas found</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Try adjusting your search or category filter
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory(null);
              }}
              className="border-slate-300 dark:border-slate-700"
            >
              Clear all filters
            </Button>
          </Card>
        )}

        {/* Ask AI Buddy CTA */}
        <Card 
          className="p-6 mt-8 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 dark:from-emerald-700 dark:via-teal-700 dark:to-cyan-800 border-none shadow-2xl rounded-3xl cursor-pointer hover:shadow-3xl transition-all hover:scale-[1.02] active:scale-[0.98]"
          onClick={() => onNavigate?.("ai-buddy")}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/15 dark:bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 dark:border-white/10">
              <MessageCircle className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
            <div className="flex-1">
              <h3 className="text-white mb-1.5 text-lg">Need Guidance?</h3>
              <p className="text-white/90 dark:text-white/80">Ask AI Buddy for answers from Qur'an & Hadith</p>
            </div>
            <Sparkles className="w-6 h-6 text-white/60 dark:text-white/40 animate-pulse" />
          </div>
        </Card>
      </div>
    </div>
  );
}