import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Users, MapPin, Phone, MessageCircle, Navigation, AlertCircle, Star, Sparkles, Zap, Activity, Shield, BellRing, UserCheck, MapPinned } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";
import { motion, AnimatePresence } from "motion/react";

interface Member {
  id: string;
  name: string;
  location: string;
  distance: string;
  distanceMeters: number;
  status: "nearby" | "moderate" | "far";
  lastSeen: string;
  image: string;
  lat: number;
  lng: number;
  battery: number;
}

export function GroupTracking() {
  const { t } = useLanguage();
  const [selectedMember, setSelectedMember] = useState<string | null>(null);
  const [showMap, setShowMap] = useState(true); // Map shows by default
  const [groupMembers, setGroupMembers] = useState<Member[]>([
    {
      id: "1",
      name: "Fatima Ahmad",
      location: "Safa Hills",
      distance: "15m away",
      distanceMeters: 15,
      status: "nearby",
      lastSeen: "Just now",
      image: "https://images.unsplash.com/photo-1587745061211-65edaf5bcb1e?w=100&h=100&fit=crop",
      lat: 21.4225,
      lng: 39.8262,
      battery: 85,
    },
    {
      id: "2",
      name: "Ibrahim Hassan",
      location: "Masjid al-Haram",
      distance: "120m away",
      distanceMeters: 120,
      status: "moderate",
      lastSeen: "2 min ago",
      image: "https://images.unsplash.com/photo-1623297990356-3a644b1b15d9?w=100&h=100&fit=crop",
      lat: 21.4225,
      lng: 39.8264,
      battery: 62,
    },
    {
      id: "3",
      name: "Aisha Rahman",
      location: "Zamzam Well",
      distance: "50m away",
      distanceMeters: 50,
      status: "nearby",
      lastSeen: "1 min ago",
      image: "https://images.unsplash.com/photo-1646935977609-7c3f10fc06c1?w=100&h=100&fit=crop",
      lat: 21.4227,
      lng: 39.8263,
      battery: 93,
    },
    {
      id: "4",
      name: "Omar Abdullah",
      location: "Hotel lobby",
      distance: "850m away",
      distanceMeters: 850,
      status: "far",
      lastSeen: "5 min ago",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      lat: 21.4230,
      lng: 39.8270,
      battery: 45,
    },
  ]);

  // Simulate real-time location updates
  useEffect(() => {
    const interval = setInterval(() => {
      setGroupMembers(prev => prev.map(member => {
        // Randomly update distance slightly
        const change = (Math.random() - 0.5) * 10;
        const newDistance = Math.max(0, member.distanceMeters + change);
        const newStatus: "nearby" | "moderate" | "far" =
          newDistance < 30 ? "nearby" : newDistance < 200 ? "moderate" : "far";
        
        return {
          ...member,
          distanceMeters: newDistance,
          distance: `${Math.round(newDistance)}m away`,
          status: newStatus,
          battery: Math.max(0, member.battery - Math.random() * 0.1),
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "nearby":
        return "from-green-500 to-emerald-600";
      case "moderate":
        return "from-yellow-500 to-orange-500";
      case "far":
        return "from-orange-500 to-red-500";
      default:
        return "from-gray-400 to-gray-500";
    }
  };

  const getBatteryColor = (battery: number) => {
    if (battery > 60) return "text-green-500";
    if (battery > 30) return "text-yellow-500";
    return "text-red-500";
  };

  const nearbyCount = groupMembers.filter(m => m.status === "nearby").length;
  const avgDistance = Math.round(
    groupMembers.reduce((acc, m) => acc + m.distanceMeters, 0) / groupMembers.length
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f1c2e] via-[#1a2838] to-[#1a1410] pb-24">
      {/* Hero Section */}
      <div className="relative h-80 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F1C2E] via-[#1A2840] to-[#243548]" />

        {/* Animated grid */}
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="tracking-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1" fill="#6FB98F" />
                <line x1="0" y1="20" x2="40" y2="20" stroke="#6FB98F" strokeWidth="0.5" opacity="0.3" />
                <line x1="20" y1="0" x2="20" y2="40" stroke="#6FB98F" strokeWidth="0.5" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#tracking-grid)" />
          </svg>
        </div>

        {/* Radar sweep animation */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(111, 185, 143, 0.2) 90deg, transparent 90deg)",
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />

        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#6FB98F] rounded-full"
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.4,
            }}
            style={{
              left: `${15 + i * 12}%`,
              bottom: 0,
            }}
          />
        ))}

        {/* Content */}
        <div className="relative z-10 p-6 pt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-[#6FB98F] rounded-2xl blur-xl opacity-50"
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#6FB98F] to-[#5A9F7F] flex items-center justify-center shadow-2xl">
                <Users className="w-10 h-10 text-white" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <motion.div
                  className="w-2 h-2 bg-green-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <h1 className="text-white text-2xl">{t.groupTracking.title}</h1>
              </div>
              <p className="text-white/70 text-sm">
                Real-time location tracking
              </p>
            </div>
          </motion.div>

          {/* Live Stats */}
          <div className="grid grid-cols-3 gap-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 p-3 rounded-2xl">
                <div className="flex items-center gap-2 mb-1">
                  <UserCheck className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-white/70">Nearby</span>
                </div>
                <motion.p
                  className="text-2xl font-bold text-white"
                  key={nearbyCount}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  {nearbyCount}
                </motion.p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 p-3 rounded-2xl">
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-blue-400" />
                  <span className="text-xs text-white/70">Avg Dist</span>
                </div>
                <motion.p
                  className="text-2xl font-bold text-white"
                  key={avgDistance}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                >
                  {avgDistance}m
                </motion.p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="bg-white/10 backdrop-blur-md border-white/20 p-3 rounded-2xl">
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span className="text-xs text-white/70">All Safe</span>
                </div>
                <p className="text-2xl font-bold text-green-400">✓</p>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-16 relative z-10">
        {/* Interactive Map View */}
        <AnimatePresence mode="wait">
          {showMap && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-6"
            >
              <Card className="bg-[#1a2838] border-none shadow-2xl rounded-3xl overflow-hidden">
                {/* Map Header */}
                <div className="p-4 bg-gradient-to-r from-[#6FB98F] to-[#5A9F7F] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white">
                    <MapPinned className="w-5 h-5" />
                    <span className="font-medium">Live Location Map</span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-white hover:bg-white/20"
                    onClick={() => setShowMap(false)}
                  >
                    Hide
                  </Button>
                </div>

                {/* Map Area */}
                <div className="relative h-64 bg-gradient-to-br from-[#1a2838] to-[#243548]">
                  {/* Simulated map with member pins */}
                  <div className="absolute inset-0 p-4">
                    {/* Center point (You) */}
                    <motion.div
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="relative">
                        <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg" />
                        <div className="absolute inset-0 w-4 h-4 bg-blue-500 rounded-full animate-ping opacity-50" />
                        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-white font-medium whitespace-nowrap">
                          You
                        </span>
                      </div>
                    </motion.div>

                    {/* Member pins */}
                    {groupMembers.map((member, index) => {
                      // Position based on distance simulation - keep within bounds
                      const angle = (index * 360) / groupMembers.length;
                      // Constrain radius to max 35% to keep within map bounds
                      const radius = Math.min((member.distanceMeters / 10), 35);
                      const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
                      const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

                      return (
                        <motion.div
                          key={member.id}
                          className="absolute cursor-pointer"
                          style={{ 
                            left: `${Math.max(10, Math.min(90, x))}%`, 
                            top: `${Math.max(15, Math.min(85, y))}%` 
                          }}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          onClick={() => setSelectedMember(selectedMember === member.id ? null : member.id)}
                        >
                          <div className="relative -translate-x-1/2 -translate-y-1/2">
                            {/* Pulse effect */}
                            <motion.div
                              className={`absolute inset-0 w-8 h-8 rounded-full bg-gradient-to-r ${getStatusColor(member.status)} opacity-30`}
                              animate={{ scale: [1, 1.5, 1] }}
                              transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                            />
                            
                            {/* Avatar */}
                            <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-lg">
                              <ImageWithFallback
                                src={member.image}
                                alt={member.name}
                                className="w-full h-full object-cover"
                              />
                            </div>

                            {/* Info popup */}
                            <AnimatePresence>
                              {selectedMember === member.id && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                                  className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white rounded-xl p-2 shadow-xl whitespace-nowrap z-50"
                                >
                                  <p className="text-xs font-medium text-gray-800">{member.name}</p>
                                  <p className="text-xs text-gray-500">{member.distance}</p>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Show Map Button (if hidden) */}
        {!showMap && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6"
          >
            <Button
              onClick={() => setShowMap(true)}
              className="w-full h-16 bg-gradient-to-r from-[#6FB98F] to-[#5A9F7F] hover:from-[#5A9F7F] hover:to-[#6FB98F] text-white border-none shadow-2xl rounded-3xl text-lg"
            >
              <MapPinned className="w-6 h-6 mr-3" />
              Show Live Location Map
            </Button>
          </motion.div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="flex flex-col gap-2 h-auto py-5 w-full bg-gradient-to-br from-[#6FB98F] to-[#5A9F7F] hover:from-[#5A9F7F] hover:to-[#6FB98F] text-white shadow-xl rounded-2xl border-none">
              <MapPin className="w-6 h-6" />
              <span className="text-xs">Share</span>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="flex flex-col gap-2 h-auto py-5 w-full bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-xl rounded-2xl border-none">
              <Phone className="w-6 h-6" />
              <span className="text-xs">Call</span>
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="flex flex-col gap-2 h-auto py-5 w-full bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-xl rounded-2xl border-none">
              <AlertCircle className="w-6 h-6" />
              <span className="text-xs">SOS</span>
            </Button>
          </motion.div>
        </div>

        {/* Members List */}
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-white">Group Members</h3>
          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
            {nearbyCount} nearby
          </Badge>
        </div>

        <div className="space-y-3">
          {groupMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="p-5 bg-[#1a2838] border-none shadow-xl rounded-3xl hover:shadow-2xl transition-all overflow-hidden">
                {/* Decorative gradient */}
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${getStatusColor(member.status)}`} />

                <div className="flex items-center gap-4 relative">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/10">
                      <ImageWithFallback
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Status indicator */}
                    <motion.div
                      className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-br ${getStatusColor(member.status)} border-2 border-[#1a2838] shadow-md flex items-center justify-center`}
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Activity className="w-3 h-3 text-white" />
                    </motion.div>
                  </div>

                  <div className="flex-1">
                    <h4 className="text-white mb-1">{member.name}</h4>
                    <div className="flex items-center gap-2 text-xs text-white/60 mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{member.location}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="text-xs text-white/50">{member.lastSeen}</p>
                      <div className="flex items-center gap-1">
                        <Zap className={`w-3 h-3 ${getBatteryColor(member.battery)}`} />
                        <span className={`text-xs ${getBatteryColor(member.battery)}`}>
                          {Math.round(member.battery)}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <motion.div
                      key={member.distance}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                    >
                      <Badge className={`bg-gradient-to-r ${getStatusColor(member.status)} text-white border-none mb-2 rounded-full shadow-lg`}>
                        {member.distance}
                      </Badge>
                    </motion.div>
                    <div className="flex gap-2">
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          size="icon"
                          className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border-none text-white"
                        >
                          <Navigation className="w-4 h-4" />
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          size="icon"
                          className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 border-none text-white"
                        >
                          <MessageCircle className="w-4 h-4" />
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Safety Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-6 mt-6 bg-gradient-to-br from-orange-500/20 to-red-500/20 border-orange-500/30 shadow-xl rounded-3xl backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="text-white mb-3 flex items-center gap-2">
                  <BellRing className="w-5 h-5" />
                  Safety Tips
                </h4>
                <ul className="text-sm text-white/80 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-0.5">•</span>
                    <span>Keep your phone charged at all times</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-0.5">•</span>
                    <span>Set a meeting point if separated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-0.5">•</span>
                    <span>Share location every 30 minutes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-0.5">•</span>
                    <span>Stay together during crowded times</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}