import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { 
  ChevronLeft,
  Search,
  Filter,
  X,
  BookOpen,
  Star,
  Sparkles
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../contexts/LanguageContext";
import { rihlahHeroes, getHeroById, type HeroCategory, categoryColors } from "../data/rihlah-heroes";

interface RihlahHeroesProps {
  onBack: () => void;
  onNavigate?: (view: string) => void;
  initialFigure?: string;
}

export function RihlahHeroes({ onBack, onNavigate, initialFigure }: RihlahHeroesProps) {
  const { t } = useLanguage();
  const [selectedHero, setSelectedHero] = useState(initialFigure || null);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<HeroCategory | "all">("all");
  const [activeTab, setActiveTab] = useState<"biography" | "qualities" | "significance">("biography");

  const filteredHeroes = rihlahHeroes.filter(hero => {
    const matchesSearch = hero.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hero.nameShort.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hero.arabic.includes(searchQuery);
    
    const matchesCategory = categoryFilter === "all" || hero.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const selectedData = selectedHero ? getHeroById(selectedHero) : null;

  if (selectedData) {
    // Profile Page View
    const colors = categoryColors[selectedData.category];
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted pb-24">
        {/* Header */}
        <div className={`sticky top-0 z-30 bg-gradient-to-r ${colors.gradient} text-white shadow-lg`}>
          <div className="px-4 py-4">
            <div className="flex items-center gap-3">
              <Button
                onClick={() => setSelectedHero(null)}
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20 rounded-full"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              <div className="flex-1">
                <h1 className="font-bold text-lg">{selectedData.nameShort}</h1>
                <p className="text-white/90 text-sm">{selectedData.arabic}</p>
              </div>
              <Badge className="bg-white/20 text-white border-none">{selectedData.category}</Badge>
            </div>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="relative overflow-hidden h-[350px]">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${selectedData.illustration.imageUrl})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
          
          {/* Illustration Description */}
          <div className="relative h-full px-4 py-16 flex flex-col items-center justify-end">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <p className="text-white/90 text-sm max-w-sm">
                {selectedData.illustration.description}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Title Section */}
        <div className="px-4 -mt-8 relative z-10">
          <Card className="p-6 shadow-xl border-2" style={{ borderColor: categoryColors[selectedData.category].border.replace('border-', '') }}>
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-1">{selectedData.title}</h2>
              <p className="text-muted-foreground mb-1">{selectedData.titleArabic}</p>
              <Badge className={`${colors.badge} text-white mt-2`}>{selectedData.era}</Badge>
            </div>
          </Card>
        </div>

        {/* Introduction */}
        <div className="px-4 mt-6">
          <Card className={`p-5 ${colors.bg} ${colors.border} border-l-4`}>
            <p className="leading-relaxed">{selectedData.introduction}</p>
          </Card>
        </div>

        {/* Tabs */}
        <div className="px-4 mt-6">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar">
            <Button
              variant={activeTab === "biography" ? "default" : "outline"}
              onClick={() => setActiveTab("biography")}
              className={activeTab === "biography" ? `bg-gradient-to-r ${colors.gradient} text-white` : ""}
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Biography
            </Button>
            <Button
              variant={activeTab === "qualities" ? "default" : "outline"}
              onClick={() => setActiveTab("qualities")}
              className={activeTab === "qualities" ? `bg-gradient-to-r ${colors.gradient} text-white` : ""}
            >
              <Star className="w-4 h-4 mr-2" />
              Qualities
            </Button>
            <Button
              variant={activeTab === "significance" ? "default" : "outline"}
              onClick={() => setActiveTab("significance")}
              className={activeTab === "significance" ? `bg-gradient-to-r ${colors.gradient} text-white` : ""}
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Significance
            </Button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="px-4 mt-4 space-y-4">
          <AnimatePresence mode="wait">
            {activeTab === "biography" && (
              <motion.div
                key="biography"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-4"
              >
                {selectedData.biography.map((bio, idx) => (
                  <Card key={idx} className="p-5 hover:shadow-lg transition-shadow">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${colors.badge}`} />
                      {bio.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{bio.content}</p>
                  </Card>
                ))}

                {selectedData.connectionToRituals && selectedData.connectionToRituals.length > 0 && (
                  <div className="mt-6">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${colors.badge}`} />
                      Connection to Rituals
                    </h3>
                    {selectedData.connectionToRituals.map((ritual, idx) => (
                      <Card key={idx} className={`p-5 ${colors.bg} ${colors.border} border-l-4 mb-3`}>
                        <h4 className="font-semibold mb-2">{ritual.ritual}</h4>
                        <p className="text-sm text-muted-foreground mb-3">{ritual.description}</p>
                        <div className="bg-background/50 p-3 rounded-lg italic text-sm">
                          "{ritual.verse}"
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "qualities" && (
              <motion.div
                key="qualities"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="grid gap-3"
              >
                {selectedData.qualities.map((quality, idx) => (
                  <Card key={idx} className={`p-5 ${colors.bg} ${colors.border} border-l-4 hover:shadow-lg transition-shadow`}>
                    <h3 className="font-semibold mb-1">{quality.quality}</h3>
                    <p className="text-sm text-muted-foreground">{quality.description}</p>
                  </Card>
                ))}
              </motion.div>
            )}

            {activeTab === "significance" && (
              <motion.div
                key="significance"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <Card className="p-5">
                  <ul className="space-y-3">
                    {selectedData.significance.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Sparkles className={`w-5 h-5 mt-0.5 flex-shrink-0 ${colors.text}`} />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Spacing */}
        <div className="h-8" />
      </div>
    );
  }

  // Main Grid View
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted pb-24">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-lg">
        <div className="px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <Button
              onClick={onBack}
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 rounded-full"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">Rihlah Heroes</h1>
              <p className="text-white/90 text-sm">أبطال الرحلة</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60" />
            <Input
              type="search"
              placeholder="Search heroes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="px-4 pb-4 flex gap-2 overflow-x-auto hide-scrollbar">
          <Button
            variant={categoryFilter === "all" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setCategoryFilter("all")}
            className={categoryFilter === "all" ? "bg-white text-teal-600" : "text-white hover:bg-white/20"}
          >
            All ({rihlahHeroes.length})
          </Button>
          <Button
            variant={categoryFilter === "prophets" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setCategoryFilter("prophets")}
            className={categoryFilter === "prophets" ? "bg-white text-emerald-600" : "text-white hover:bg-white/20"}
          >
            <span className="mr-1">⭐</span> Prophets
          </Button>
          <Button
            variant={categoryFilter === "companions" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setCategoryFilter("companions")}
            className={categoryFilter === "companions" ? "bg-white text-blue-600" : "text-white hover:bg-white/20"}
          >
            <span className="mr-1">🛡️</span> Companions
          </Button>
          <Button
            variant={categoryFilter === "others" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setCategoryFilter("others")}
            className={categoryFilter === "others" ? "bg-white text-purple-600" : "text-white hover:bg-white/20"}
          >
            <span className="mr-1">✨</span> Others
          </Button>
        </div>
      </div>

      {/* Hero Grid */}
      <div className="px-4 py-6">
        <div className="space-y-4">
          {filteredHeroes.map((hero, idx) => {
            const colors = categoryColors[hero.category];
            
            return (
              <motion.div
                key={hero.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Card
                  className={`overflow-hidden cursor-pointer hover:shadow-xl transition-all duration-300 border-2 ${colors.border} hover:scale-[1.02]`}
                  onClick={() => setSelectedHero(hero.id)}
                >
                  <div className="flex gap-4">
                    {/* Symbolic Illustration Photo */}
                    <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-cover bg-center transform transition-transform duration-500 hover:scale-110"
                        style={{ backgroundImage: `url(${hero.illustration.imageUrl})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/20 to-black/50" />

                      {/* Category Badge */}
                      <Badge className={`absolute top-2 left-2 ${colors.badge} text-white text-xs shadow-lg`}>
                        {hero.category === "prophets" ? "Prophet" : 
                         hero.category === "companions" ? "Companion" : "Figure"}
                      </Badge>
                    </div>

                    {/* Card Content */}
                    <div className="flex-1 py-3 pr-4 flex flex-col justify-center min-w-0">
                      <h3 className="font-bold text-base mb-1 line-clamp-1">
                        {hero.nameShort}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                        {hero.arabic}
                      </p>
                      <p className={`text-sm font-medium mb-1 line-clamp-1 ${colors.text}`}>
                        {hero.title}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {hero.subtitle}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {filteredHeroes.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-4">No heroes found</p>
            <Button onClick={() => setSearchQuery("")} variant="outline">
              Clear Search
            </Button>
          </div>
        )}
      </div>

      {/* Results Count */}
      {searchQuery || categoryFilter !== "all" ? (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-20">
          <Badge className="bg-primary text-primary-foreground px-4 py-2 shadow-lg">
            {filteredHeroes.length} {filteredHeroes.length === 1 ? 'hero' : 'heroes'} found
          </Badge>
        </div>
      ) : null}
    </div>
  );
}