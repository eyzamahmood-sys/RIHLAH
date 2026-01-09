import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  MapPin,
  Info,
  ChevronLeft,
  Star,
  Sparkles,
  Navigation,
  Clock,
  Image as ImageIcon,
  Book,
  Heart
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface VisualMapProps {
  onBack: () => void;
}

export function VisualMap({ onBack }: VisualMapProps) {
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("mecca");

  const meccaPlaces = [
    {
      id: "kaaba",
      name: "Kaaba",
      arabic: "الكعبة المشرفة",
      description: "The House of Allah, the holiest site in Islam",
      position: { x: 50, y: 50 },
      icon: "⬛",
      color: "from-[#2D1810] to-[#4A2F1F]",
      image: "https://images.unsplash.com/photo-1704104501136-8f35402af395?w=600",
      significance: "Direction of prayer for all Muslims worldwide",
      ritual: "Tawaf - Circling the Kaaba 7 times",
      history: "Built by Prophet Ibrahim (AS) and his son Ismail (AS)"
    },
    {
      id: "blackstone",
      name: "Black Stone",
      arabic: "الحجر الأسود",
      description: "Sacred stone set into the eastern corner of the Kaaba",
      position: { x: 53, y: 48 },
      icon: "⚫",
      color: "from-[#4A2F1F] to-[#2D1810]",
      image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=600",
      significance: "Starting point of Tawaf",
      ritual: "Touch or point towards it during Tawaf",
      history: "Descended from Paradise, turned black from sins of mankind"
    },
    {
      id: "safa",
      name: "Safa",
      arabic: "الصفا",
      description: "Starting point of Sa'i between Safa and Marwah",
      position: { x: 30, y: 65 },
      icon: "🏔️",
      color: "from-[#B8956A] to-[#A67C52]",
      image: "https://images.unsplash.com/photo-1612153791801-1bbbc9b1df48?w=600",
      significance: "Part of the symbols of Allah",
      ritual: "Sa'i - Walk/run between Safa and Marwah 7 times",
      history: "Where Siti Hajar searched for water for baby Ismail"
    },
    {
      id: "marwah",
      name: "Marwah",
      arabic: "المروة",
      description: "End point of Sa'i ritual",
      position: { x: 70, y: 65 },
      icon: "⛰️",
      color: "from-[#A67C52] to-[#8B7355]",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=600",
      significance: "Completion point of Sa'i",
      ritual: "Complete the 7th lap of Sa'i here",
      history: "Second hill in Siti Hajar's search for water"
    },
    {
      id: "zamzam",
      name: "Zamzam Well",
      arabic: "بئر زمزم",
      description: "Miraculous well of blessed water",
      position: { x: 55, y: 55 },
      icon: "💧",
      color: "from-[#5A8F8F] to-[#3D6E6E]",
      image: "https://images.unsplash.com/photo-1610847770058-76f02e14db5d?w=600",
      significance: "Blessed water with healing properties",
      ritual: "Drink Zamzam water with intention",
      history: "Sprung forth by angel Jibreel for baby Ismail"
    },
    {
      id: "multazam",
      name: "Multazam",
      arabic: "الملتزم",
      description: "Area between the Black Stone and door of Kaaba",
      position: { x: 52, y: 47 },
      icon: "🤲",
      color: "from-[#D4AF37] to-[#C19A6B]",
      image: "https://images.unsplash.com/photo-1646931826929-97e6951f150f?w=600",
      significance: "Place where duas are readily accepted",
      ritual: "Make dua while placing chest and cheek against the wall",
      history: "Special area for seeking forgiveness"
    },
    {
      id: "mina",
      name: "Mina",
      arabic: "منى",
      description: "Tent city where pilgrims stay during Hajj",
      position: { x: 85, y: 40 },
      icon: "⛺",
      color: "from-[#C19A6B] to-[#B8956A]",
      image: "https://images.unsplash.com/photo-1589167626936-9accfc5d68ea?w=600",
      significance: "City of tents during Hajj days",
      ritual: "Stay here during days of Hajj",
      history: "Where Ibrahim (AS) was tested to sacrifice his son"
    },
    {
      id: "arafat",
      name: "Mount Arafat",
      arabic: "جبل عرفات",
      description: "The Day of Arafat, the most important day of Hajj",
      position: { x: 90, y: 55 },
      icon: "⛰️",
      color: "from-[#8B7355] to-[#6B5B4A]",
      image: "https://images.unsplash.com/photo-1612153791801-1bbbc9b1df48?w=600",
      significance: "Where Hajj is completed",
      ritual: "Stand in supplication from noon to sunset on 9th Dhul Hijjah",
      history: "Where Adam and Eve reunited after descending from Paradise"
    }
  ];

  const madinahPlaces = [
    {
      id: "masjid-nabawi",
      name: "Masjid an-Nabawi",
      arabic: "المسجد النبوي",
      description: "The Prophet's Mosque, second holiest site in Islam",
      position: { x: 50, y: 50 },
      icon: "🕌",
      color: "from-[#5A8F5F] to-[#3D6E41]",
      image: "https://images.unsplash.com/photo-1646931826929-97e6951f150f?w=600",
      significance: "Prayer here equals 1000 prayers elsewhere",
      ritual: "Pray and send salutations upon the Prophet",
      history: "Built by Prophet Muhammad (PBUH) himself"
    },
    {
      id: "rawdah",
      name: "Ar-Rawdah",
      arabic: "الروضة الشريفة",
      description: "Garden between the Prophet's pulpit and his chamber",
      position: { x: 48, y: 52 },
      icon: "🌿",
      color: "from-[#D4AF37] to-[#C19A6B]",
      image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=600",
      significance: "One of the gardens of Paradise",
      ritual: "Pray 2 rakah if possible",
      history: "The Prophet said: 'Between my house and my pulpit is a garden from the gardens of Paradise'"
    },
    {
      id: "prophets-tomb",
      name: "Prophet's Chamber",
      arabic: "حجرة النبي",
      description: "Burial place of Prophet Muhammad (PBUH)",
      position: { x: 45, y: 50 },
      icon: "🕋",
      color: "from-[#2D1810] to-[#4A2F1F]",
      image: "https://images.unsplash.com/photo-1704104501136-8f35402af395?w=600",
      significance: "Resting place of the final Prophet",
      ritual: "Send salutations from a distance",
      history: "Originally Aisha's (RA) chamber, where the Prophet was buried"
    },
    {
      id: "baqi",
      name: "Jannat al-Baqi",
      arabic: "جنة البقيع",
      description: "Historical cemetery with companions of the Prophet",
      position: { x: 70, y: 45 },
      icon: "🪦",
      color: "from-[#8B7355] to-[#6B5B4A]",
      image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=600",
      significance: "Burial place of many Sahaba and family of the Prophet",
      ritual: "Make dua for the deceased",
      history: "Over 10,000 companions are buried here"
    },
    {
      id: "quba",
      name: "Masjid Quba",
      arabic: "مسجد قباء",
      description: "First mosque built in Islam",
      position: { x: 25, y: 70 },
      icon: "🕌",
      color: "from-[#B8956A] to-[#A67C52]",
      image: "https://images.unsplash.com/photo-1610847770058-76f02e14db5d?w=600",
      significance: "Prayer here equals reward of Umrah",
      ritual: "Pray 2 rakah",
      history: "First mosque in Islamic history, built by the Prophet (PBUH)"
    },
    {
      id: "qiblatain",
      name: "Masjid Qiblatain",
      arabic: "مسجد القبلتين",
      description: "Mosque of the Two Qiblas",
      position: { x: 30, y: 30 },
      icon: "🕌",
      color: "from-[#C19A6B] to-[#B8956A]",
      image: "https://images.unsplash.com/photo-1646931826929-97e6951f150f?w=600",
      significance: "Where Qibla changed from Jerusalem to Mecca",
      ritual: "Visit and pray to remember this historic moment",
      history: "Direction of prayer changed here during salah"
    },
    {
      id: "uhud",
      name: "Mount Uhud",
      arabic: "جبل أُحُد",
      description: "Site of the Battle of Uhud",
      position: { x: 50, y: 15 },
      icon: "⛰️",
      color: "from-[#A67C52] to-[#8B7355]",
      image: "https://images.unsplash.com/photo-1612153791801-1bbbc9b1df48?w=600",
      significance: "Historic battlefield, beloved by the Prophet",
      ritual: "Visit the martyrs' graveyard and make dua",
      history: "The Prophet said: 'Uhud is a mountain that loves us and we love it'"
    }
  ];

  const currentPlaces = activeTab === "mecca" ? meccaPlaces : madinahPlaces;
  const selectedPlaceData = currentPlaces.find(p => p.id === selectedPlace);

  return (
    <div className="min-h-screen bg-[#F5EFE6] pb-24">
      {/* Illustrative Hero Header */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-[#2D1810] via-[#4A2F1F] to-[#5A3F2F]">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='%23D4AF37' fill-opacity='0.3' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '30px 30px'
          }} />
        </div>

        {/* Decorative Map Illustration */}
        <div className="absolute right-8 top-12 opacity-20">
          <MapPin className="w-32 h-32 text-[#D4AF37]" />
        </div>

        {/* Floating Stars */}
        <div className="absolute top-8 left-12 w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
        <div className="absolute top-16 right-20 w-1.5 h-1.5 bg-white/60 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />

        {/* Back Button */}
        <Button
          onClick={onBack}
          variant="ghost"
          size="icon"
          className="absolute top-6 left-6 z-20 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/20"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>

        {/* Content */}
        <div className="relative z-10 p-6 pt-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center shadow-2xl">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Navigation className="w-4 h-4 text-[#D4AF37]" />
                <Badge className="bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/30">
                  Interactive Maps
                </Badge>
              </div>
              <h1 className="text-white text-3xl">Sacred Places</h1>
            </div>
          </div>
          <p className="text-white/80">
            Explore holy sites in Mecca and Madinah
          </p>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#F5EFE6] to-transparent" />
      </div>

      {/* Content Section */}
      <div className="px-6 -mt-8 relative z-10">
        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-2 bg-white rounded-3xl p-1 shadow-lg">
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
            {/* Map Card */}
            <Card className="p-6 mb-6 bg-white border-none shadow-xl rounded-3xl">
              <div className="relative h-80 bg-gradient-to-br from-[#F5EFE6] to-[#E8DCC8] rounded-2xl overflow-hidden border-2 border-[#D4AF37]/20">
                {/* Simplified Map Background */}
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=800"
                    alt="Mecca"
                    className="w-full h-full object-cover opacity-20"
                  />
                </div>

                {/* Place Pins */}
                {meccaPlaces.map((place) => (
                  <button
                    key={place.id}
                    onClick={() => setSelectedPlace(place.id)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${place.position.x}%`, top: `${place.position.y}%` }}
                  >
                    {/* Pulsing Ring */}
                    <div className="absolute inset-0 -m-2">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${place.color} opacity-20 animate-ping`} />
                    </div>
                    
                    {/* Pin */}
                    <div className={`relative w-12 h-12 rounded-full bg-gradient-to-br ${place.color} shadow-lg flex items-center justify-center text-xl border-3 border-white group-hover:scale-125 transition-all duration-300 ${selectedPlace === place.id ? 'scale-125 ring-4 ring-[#D4AF37]/50' : ''}`}>
                      {place.icon}
                    </div>
                    
                    {/* Label */}
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-[#2D1810] text-white px-3 py-1 rounded-full text-xs shadow-lg">
                        {place.name}
                      </div>
                    </div>
                  </button>
                ))}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-lg">
                  <p className="text-xs text-[#8B7355] mb-2">Tap pins to explore</p>
                  <div className="flex items-center gap-2 text-xs text-[#2D1810]">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#C19A6B]" />
                    <span>{meccaPlaces.length} Sacred Places</span>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="madinah" className="mt-6">
            {/* Map Card */}
            <Card className="p-6 mb-6 bg-white border-none shadow-xl rounded-3xl">
              <div className="relative h-80 bg-gradient-to-br from-[#F5EFE6] to-[#E8DCC8] rounded-2xl overflow-hidden border-2 border-[#5A8F5F]/20">
                {/* Simplified Map Background */}
                <div className="absolute inset-0">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1646931826929-97e6951f150f?w=800"
                    alt="Madinah"
                    className="w-full h-full object-cover opacity-20"
                  />
                </div>

                {/* Place Pins */}
                {madinahPlaces.map((place) => (
                  <button
                    key={place.id}
                    onClick={() => setSelectedPlace(place.id)}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${place.position.x}%`, top: `${place.position.y}%` }}
                  >
                    {/* Pulsing Ring */}
                    <div className="absolute inset-0 -m-2">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${place.color} opacity-20 animate-ping`} />
                    </div>
                    
                    {/* Pin */}
                    <div className={`relative w-12 h-12 rounded-full bg-gradient-to-br ${place.color} shadow-lg flex items-center justify-center text-xl border-3 border-white group-hover:scale-125 transition-all duration-300 ${selectedPlace === place.id ? 'scale-125 ring-4 ring-[#5A8F5F]/50' : ''}`}>
                      {place.icon}
                    </div>
                    
                    {/* Label */}
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-[#2D1810] text-white px-3 py-1 rounded-full text-xs shadow-lg">
                        {place.name}
                      </div>
                    </div>
                  </button>
                ))}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-2xl p-3 shadow-lg">
                  <p className="text-xs text-[#8B7355] mb-2">Tap pins to explore</p>
                  <div className="flex items-center gap-2 text-xs text-[#2D1810]">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#5A8F5F] to-[#3D6E41]" />
                    <span>{madinahPlaces.length} Sacred Places</span>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Selected Place Details */}
        {selectedPlaceData && (
          <Card className="p-0 mb-6 bg-white border-none shadow-xl rounded-3xl overflow-hidden">
            {/* Image Header */}
            <div className="relative h-48">
              <ImageWithFallback
                src={selectedPlaceData.image}
                alt={selectedPlaceData.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h3 className="text-white text-xl mb-1">{selectedPlaceData.name}</h3>
                    <p className="text-white/90 text-lg mb-2" style={{ fontFamily: 'Traditional Arabic, serif' }}>
                      {selectedPlaceData.arabic}
                    </p>
                    <Badge className={`bg-gradient-to-r ${selectedPlaceData.color} text-white border-none`}>
                      <Star className="w-3 h-3 mr-1" />
                      Sacred Site
                    </Badge>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl border border-white/30">
                    {selectedPlaceData.icon}
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-[#2D1810] mb-4 leading-relaxed">
                {selectedPlaceData.description}
              </p>

              {/* Info Cards */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#2D1810] text-sm mb-1">Significance</h4>
                    <p className="text-[#8B7355] text-sm">{selectedPlaceData.significance}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#5A8F5F] to-[#3D6E41] flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#2D1810] text-sm mb-1">Ritual</h4>
                    <p className="text-[#8B7355] text-sm">{selectedPlaceData.ritual}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C19A6B] to-[#B8956A] flex items-center justify-center flex-shrink-0">
                    <Book className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-[#2D1810] text-sm mb-1">History</h4>
                    <p className="text-[#8B7355] text-sm">{selectedPlaceData.history}</p>
                  </div>
                </div>
              </div>

              <Button 
                className="w-full mt-4 bg-gradient-to-r from-[#D4AF37] to-[#C19A6B] hover:from-[#C19A6B] hover:to-[#D4AF37] text-white rounded-2xl h-11"
              >
                <Navigation className="w-4 h-4 mr-2" />
                Get Directions
              </Button>
            </div>
          </Card>
        )}

        {/* All Places List */}
        <div className="mb-6">
          <h3 className="text-[#2D1810] mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-[#C19A6B]" />
            All Places in {activeTab === "mecca" ? "Mecca" : "Madinah"}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {currentPlaces.map((place) => (
              <Card 
                key={place.id}
                onClick={() => setSelectedPlace(place.id)}
                className={`p-4 bg-white border-none shadow-lg rounded-2xl cursor-pointer hover:shadow-xl transition-all hover:scale-[1.02] ${selectedPlace === place.id ? 'ring-2 ring-[#D4AF37]' : ''}`}
              >
                <div className="text-3xl mb-2 text-center">{place.icon}</div>
                <h4 className="text-[#2D1810] text-sm text-center mb-1">{place.name}</h4>
                <p className="text-xs text-[#8B7355] text-center" style={{ fontFamily: 'Traditional Arabic, serif' }}>
                  {place.arabic}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
