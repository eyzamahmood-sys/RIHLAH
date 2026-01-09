import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Smartphone, RotateCcw, Info, Volume2, Navigation2, Compass, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

// Real GPS coordinates for Kaaba landmarks
interface LocationPin {
  id: string;
  name: string;
  arabicName: string;
  description: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  icon: string;
  category: "sacred" | "landmark" | "ritual";
}

interface AR360ViewProps {
  onClose: () => void;
}

export function AR360View({ onClose }: AR360ViewProps) {
  // Kaaba center coordinates
  const KAABA_CENTER = { lat: 21.422487, lng: 39.826206 };

  // Real location pins with actual GPS coordinates
  const locationPins: LocationPin[] = [
    {
      id: "kaaba",
      name: "Holy Kaaba",
      arabicName: "الكعبة المشرفة",
      description: "The Kaaba is the most sacred site in Islam. Built by Prophet Ibrahim and his son Ismail, it serves as the Qibla - the direction Muslims face during prayer. The structure is covered with the Kiswah, a black silk cloth with gold embroidery.",
      coordinates: { lat: 21.422487, lng: 39.826206 }, // Kaaba center
      icon: "🕋",
      category: "sacred",
    },
    {
      id: "black-stone",
      name: "Al-Hajar Al-Aswad",
      arabicName: "الحجر الأسود",
      description: "The Black Stone set into the eastern corner of the Kaaba. According to Islamic tradition, it descended from Paradise. Pilgrims attempt to touch or kiss it during Tawaf as the Prophet Muhammad (PBUH) did.",
      coordinates: { lat: 21.42251, lng: 39.82634 }, // Eastern corner
      icon: "⬛",
      category: "sacred",
    },
    {
      id: "maqam-ibrahim",
      name: "Maqam Ibrahim",
      arabicName: "مقام إبراهيم",
      description: "The station of Prophet Ibrahim, containing the stone on which he stood while building the Kaaba. The stone miraculously preserved his footprints. Pilgrims pray two rak'ahs behind this station after completing Tawaf.",
      coordinates: { lat: 21.42265, lng: 39.82636 }, // Northeast of Kaaba
      icon: "📜",
      category: "landmark",
    },
    {
      id: "zamzam",
      name: "Zamzam Well",
      arabicName: "بئر زمزم",
      description: "A miraculously generated spring that appeared when Hajar was searching for water for her son Ismail. The angel Jibril struck the ground, causing the spring to gush forth. This blessed water has been flowing for over 4,000 years.",
      coordinates: { lat: 21.42311, lng: 39.82631 }, // East of Kaaba
      icon: "💧",
      category: "landmark",
    },
    {
      id: "safa",
      name: "Safa Hill",
      arabicName: "جبل الصفا",
      description: "The starting point of Sa'i, the ritual of walking between Safa and Marwa. This commemorates Hajar's search for water for her infant son Ismail. Pilgrims perform seven circuits between these two hills.",
      coordinates: { lat: 21.42292, lng: 39.82683 }, // Southeast
      icon: "⛰️",
      category: "ritual",
    },
    {
      id: "marwa",
      name: "Marwa Hill",
      arabicName: "جبل المروة",
      description: "The endpoint of Sa'i ritual. After completing seven laps between Safa and Marwa, pilgrims conclude this important rite that is obligatory for both Hajj and Umrah.",
      coordinates: { lat: 21.42433, lng: 39.82773 }, // Northeast
      icon: "⛰️",
      category: "ritual",
    },
    {
      id: "multazam",
      name: "Al-Multazam",
      arabicName: "الملتزم",
      description: "The area between the Black Stone and the door of the Kaaba. It is a highly blessed place where prayers are believed to be answered. Pilgrims press themselves against this wall while making supplications.",
      coordinates: { lat: 21.42254, lng: 39.82628 }, // Between Black Stone and door
      icon: "🤲",
      category: "sacred",
    },
    {
      id: "hijr-ismail",
      name: "Hijr Ismail",
      arabicName: "حجر إسماعيل",
      description: "A semi-circular wall adjacent to the Kaaba, also known as Hateem. This area is considered part of the Kaaba. It is believed to be where Ismail and his mother Hajar are buried.",
      coordinates: { lat: 21.42258, lng: 39.82605 }, // Northwest of Kaaba
      icon: "🌙",
      category: "sacred",
    },
  ];

  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [panoramaOffset, setPanoramaOffset] = useState(0); // 0-360 degrees
  const [tilt, setTilt] = useState(0); // Vertical tilt
  const [useGyro, setUseGyro] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [showInstructions, setShowInstructions] = useState(true);

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchCurrentX = useRef(0);
  const touchCurrentY = useRef(0);
  const isDragging = useRef(false);
  const initialAlpha = useRef<number | null>(null);
  const initialBeta = useRef<number | null>(null);

  // Auto-hide instructions
  useEffect(() => {
    const timer = setTimeout(() => setShowInstructions(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  // Request gyroscope permission
  const requestGyroPermission = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const permission = await (DeviceOrientationEvent as any).requestPermission();
        if (permission === 'granted') {
          setUseGyro(true);
        }
      } catch (error) {
        console.log('Gyroscope permission denied');
      }
    } else {
      setUseGyro(true);
    }
  };

  // Handle device orientation
  useEffect(() => {
    if (!useGyro) return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.alpha !== null && event.beta !== null && event.gamma !== null) {
        if (initialAlpha.current === null) {
          initialAlpha.current = event.alpha;
        }
        if (initialBeta.current === null) {
          initialBeta.current = event.beta;
        }

        const relativeAlpha = event.alpha - (initialAlpha.current || 0);
        const normalizedOffset = ((relativeAlpha + 360) % 360);
        setPanoramaOffset(normalizedOffset);

        const relativeBeta = event.beta - (initialBeta.current || 0);
        const clampedTilt = Math.max(-45, Math.min(45, relativeBeta));
        setTilt(clampedTilt);
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [useGyro]);

  // Handle touch/drag
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    if (useGyro) return;
    isDragging.current = true;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    touchStartX.current = clientX;
    touchStartY.current = clientY;
    touchCurrentX.current = clientX;
    touchCurrentY.current = clientY;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging.current || useGyro) return;
    
    const currentX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const currentY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    const diffX = currentX - touchCurrentX.current;
    const diffY = currentY - touchCurrentY.current;
    touchCurrentX.current = currentX;
    touchCurrentY.current = currentY;
    
    setPanoramaOffset(prev => {
      const newOffset = prev - (diffX / window.innerWidth) * 90;
      return ((newOffset % 360) + 360) % 360;
    });

    setTilt(prev => {
      const newTilt = prev + (diffY / window.innerHeight) * 60;
      return Math.max(-45, Math.min(45, newTilt));
    });
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  const resetView = () => {
    setPanoramaOffset(0);
    setTilt(0);
    initialAlpha.current = null;
    initialBeta.current = null;
  };

  // Calculate bearing from Kaaba center to a location
  const calculateBearing = (target: { lat: number; lng: number }): number => {
    const lat1 = KAABA_CENTER.lat * Math.PI / 180;
    const lat2 = target.lat * Math.PI / 180;
    const dLng = (target.lng - KAABA_CENTER.lng) * Math.PI / 180;

    const y = Math.sin(dLng) * Math.cos(lat2);
    const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
    const bearing = Math.atan2(y, x) * 180 / Math.PI;

    return (bearing + 360) % 360;
  };

  // Calculate distance in meters
  const calculateDistance = (target: { lat: number; lng: number }): number => {
    const R = 6371e3; // Earth radius in meters
    const φ1 = KAABA_CENTER.lat * Math.PI / 180;
    const φ2 = target.lat * Math.PI / 180;
    const Δφ = (target.lat - KAABA_CENTER.lat) * Math.PI / 180;
    const Δλ = (target.lng - KAABA_CENTER.lng) * Math.PI / 180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
  };

  // Get pin position on screen
  const getPinPosition = (pin: LocationPin) => {
    const bearing = calculateBearing(pin.coordinates);
    const distance = calculateDistance(pin.coordinates);
    
    // Calculate relative angle based on current view
    const relativeAngle = ((bearing - panoramaOffset + 360) % 360);
    
    // Pin is visible if within field of view (120 degrees)
    const isVisible = relativeAngle > 300 || relativeAngle < 60;
    
    // Map angle to screen position
    let xPos = 50;
    if (relativeAngle < 60) {
      xPos = 50 + (relativeAngle / 60) * 40;
    } else if (relativeAngle > 300) {
      xPos = 50 - ((360 - relativeAngle) / 60) * 40;
    }

    // Y position based on distance (closer = lower on screen)
    // Kaaba itself is at center, others positioned relative to distance
    let yPos = 55;
    if (distance < 20) {
      yPos = 55; // Very close - center screen
    } else if (distance < 100) {
      yPos = 60; // Close - slightly lower
    } else {
      yPos = 65; // Far - lower on screen
    }

    // Apply tilt
    yPos = yPos + (tilt * 0.3);

    return {
      isVisible,
      x: xPos,
      y: Math.max(20, Math.min(80, yPos)),
      distance: distance < 1 ? `${Math.round(distance * 100)}cm` : `${Math.round(distance)}m`,
      bearing: Math.round(bearing),
    };
  };

  const selectedPinData = locationPins.find(p => p.id === selectedPin);

  return (
    <div
      className="relative h-screen w-full bg-black overflow-hidden select-none"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseMove={handleTouchMove}
      onMouseUp={handleTouchEnd}
      onMouseLeave={handleTouchEnd}
    >
      {/* 360° Background - Using multiple Kaaba images for panoramic effect */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute h-full"
          style={{
            width: '300%',
            left: '50%',
            cursor: useGyro ? 'default' : 'grab',
          }}
          animate={{
            x: `${-(panoramaOffset / 360) * 100}%`,
            y: `${tilt * 0.8}%`,
          }}
          transition={{
            type: useGyro ? "spring" : "tween",
            stiffness: useGyro ? 100 : 400,
            damping: useGyro ? 20 : 35,
            duration: useGyro ? 0 : 0.1,
          }}
        >
          <div className="flex h-full">
            <img
              src="https://images.unsplash.com/photo-1721416308449-3ffac3e71121?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMG1hc2ppZCUyMGhhcmFtJTIwd2lkZXxlbnwxfHx8fDE3NjM1MzE0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Kaaba 360° View"
              className="w-1/3 h-full object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1721416308449-3ffac3e71121?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMG1hc2ppZCUyMGhhcmFtJTIwd2lkZXxlbnwxfHx8fDE3NjM1MzE0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Kaaba 360° View"
              className="w-1/3 h-full object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1721416308449-3ffac3e71121?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrYWFiYSUyMG1hc2ppZCUyMGhhcmFtJTIwd2lkZXxlbnwxfHx8fDE3NjM1MzE0NzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Kaaba 360° View"
              className="w-1/3 h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/40 pointer-events-none" />
      </div>

      {/* AR Grid Overlay */}
      <div className="absolute inset-0 opacity-8 pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="ar-360-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1" fill="#00D4D4" opacity="0.5" />
              <line x1="0" y1="40" x2="80" y2="40" stroke="#00D4D4" strokeWidth="0.5" opacity="0.2" />
              <line x1="40" y1="0" x2="40" y2="80" stroke="#00D4D4" strokeWidth="0.5" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ar-360-grid)" />
        </svg>
      </div>

      {/* Control Buttons */}
      <div className="absolute top-4 right-4 z-40 flex gap-2">
        {!useGyro && (
          <Button
            onClick={requestGyroPermission}
            size="icon"
            className="rounded-full bg-cyan-500/90 hover:bg-cyan-600 backdrop-blur-md border-none shadow-lg text-white h-11 w-11"
          >
            <Smartphone className="w-5 h-5" />
          </Button>
        )}

        <Button
          onClick={resetView}
          size="icon"
          className="rounded-full bg-white/90 hover:bg-white backdrop-blur-md border-none shadow-lg text-gray-800 h-11 w-11"
        >
          <RotateCcw className="w-5 h-5" />
        </Button>

        <Button
          onClick={onClose}
          size="icon"
          className="rounded-full bg-white/90 hover:bg-white backdrop-blur-md border-none shadow-lg text-gray-800 h-11 w-11"
        >
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Header */}
      <div className="absolute top-4 left-4 z-40">
        <div className="bg-black/60 backdrop-blur-md rounded-2xl px-4 py-3">
          <h1 className="text-white text-lg font-medium">Masjid al-Haram</h1>
          <p className="text-white/70 text-sm">المسجد الحرام</p>
        </div>
      </div>

      {/* Gyro Status */}
      {useGyro && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-20 left-4 z-40 bg-green-500/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-lg"
        >
          <Compass className="w-4 h-4 text-white" />
          <span className="text-white text-xs font-medium">GYRO ON</span>
        </motion.div>
      )}

      {/* Instructions */}
      <AnimatePresence>
        {showInstructions && !selectedPin && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 bg-black/70 backdrop-blur-md px-6 py-3 rounded-2xl text-white text-sm text-center max-w-xs"
          >
            {useGyro ? (
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5" />
                <span>Move your device to explore 360°</span>
              </div>
            ) : (
              <span>👆 Drag to look around • Tap pins for info</span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* AR Location Pins */}
      <AnimatePresence>
        {locationPins.map((pin, index) => {
          const pos = getPinPosition(pin);
          
          if (!pos.isVisible) return null;

          return (
            <motion.div
              key={pin.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ delay: index * 0.1 }}
              className="absolute z-30 cursor-pointer"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translate(-50%, -100%)',
              }}
              onClick={() => {
                setSelectedPin(pin.id);
                setShowInfo(true);
              }}
            >
              {/* Pulsing ring */}
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border-3 border-cyan-400"
                animate={{
                  scale: [1, 1.5],
                  opacity: [0.6, 0],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />

              {/* Glow */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 bg-cyan-400 rounded-full blur-xl opacity-50" />

              {/* Pin */}
              <div className="relative">
                <div className={`w-12 h-12 rounded-full border-4 border-white shadow-2xl flex items-center justify-center ${
                  pin.category === 'sacred' ? 'bg-amber-500' :
                  pin.category === 'landmark' ? 'bg-cyan-500' :
                  'bg-purple-500'
                }`}>
                  <span className="text-xl">{pin.icon}</span>
                </div>

                {/* Pointer */}
                <div className={`absolute top-full left-1/2 -translate-x-1/2 w-1 h-8 ${
                  pin.category === 'sacred' ? 'bg-gradient-to-b from-amber-500 to-transparent' :
                  pin.category === 'landmark' ? 'bg-gradient-to-b from-cyan-500 to-transparent' :
                  'bg-gradient-to-b from-purple-500 to-transparent'
                }`} />
                <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-8 w-3 h-3 rounded-full shadow-lg ${
                  pin.category === 'sacred' ? 'bg-amber-500' :
                  pin.category === 'landmark' ? 'bg-cyan-500' :
                  'bg-purple-500'
                }`} />

                {/* Distance & Bearing */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 translate-y-full whitespace-nowrap flex flex-col items-center gap-1">
                  <div className="bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full">
                    <span className="text-white text-xs font-medium">{pos.distance}</span>
                  </div>
                  <div className="bg-black/70 backdrop-blur-sm px-2 py-0.5 rounded-full">
                    <span className="text-white/70 text-xs">{pos.bearing}°</span>
                  </div>
                </div>

                {/* Label (when not selected) */}
                {selectedPin !== pin.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap pointer-events-none"
                  >
                    <div className={`backdrop-blur-md px-3 py-1.5 rounded-xl shadow-lg ${
                      pin.category === 'sacred' ? 'bg-amber-500/90' :
                      pin.category === 'landmark' ? 'bg-cyan-500/90' :
                      'bg-purple-500/90'
                    }`}>
                      <p className="text-white text-xs font-medium">{pin.name}</p>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Information Panel */}
      <AnimatePresence>
        {showInfo && selectedPinData && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="absolute top-24 left-4 right-4 z-50"
          >
            <Card className={`backdrop-blur-xl border-2 shadow-2xl rounded-3xl overflow-hidden ${
              selectedPinData.category === 'sacred' ? 'bg-amber-500/95 border-amber-400' :
              selectedPinData.category === 'landmark' ? 'bg-cyan-500/95 border-cyan-400' :
              'bg-purple-500/95 border-purple-400'
            }`}>
              <div className="p-5 border-b border-white/20">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{selectedPinData.icon}</span>
                      <h2 className="text-white text-xl font-medium">
                        {selectedPinData.name}
                      </h2>
                    </div>
                    <p className="text-white/90 text-sm mb-2">
                      {selectedPinData.arabicName}
                    </p>
                    <div className="flex items-center gap-2 text-white/80 text-xs">
                      <Navigation2 className="w-3 h-3" />
                      <span>
                        {getPinPosition(selectedPinData).distance} • {getPinPosition(selectedPinData).bearing}° bearing
                      </span>
                    </div>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-8 h-8 rounded-full hover:bg-white/20 text-white flex-shrink-0"
                    onClick={() => {
                      setShowInfo(false);
                      setSelectedPin(null);
                    }}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-white font-medium mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Description
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {selectedPinData.description}
                </p>
              </div>

              <button
                className="w-full py-3 bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center gap-2 text-white"
                onClick={() => setShowInfo(false)}
              >
                <ChevronUp className="w-4 h-4" />
                <span className="text-sm font-medium">Collapse</span>
              </button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick badge when collapsed */}
      {!showInfo && selectedPin && selectedPinData && (
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`absolute top-24 left-1/2 -translate-x-1/2 z-40 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2 ${
            selectedPinData.category === 'sacred' ? 'bg-amber-500/90' :
            selectedPinData.category === 'landmark' ? 'bg-cyan-500/90' :
            'bg-purple-500/90'
          }`}
          onClick={() => setShowInfo(true)}
        >
          <span className="text-white font-medium text-sm">{selectedPinData.name}</span>
          <ChevronDown className="w-4 h-4 text-white" />
        </motion.button>
      )}

      {/* Compass indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-black/70 backdrop-blur-md px-6 py-2 rounded-full flex items-center gap-3 shadow-lg">
          <motion.div
            className="w-2 h-2 bg-cyan-400 rounded-full"
            animate={{ opacity: [1, 0.3, 1], scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-white" />
            <span className="text-white text-sm font-medium">{Math.round(panoramaOffset)}°</span>
          </div>
          <span className="text-white/70 text-sm">|</span>
          <span className="text-white text-sm">AR 360°</span>
        </div>
      </div>

      {/* Camera corners */}
      <div className="absolute inset-0 pointer-events-none z-20">
        <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-400/60" />
        <div className="absolute top-4 right-24 w-8 h-8 border-t-2 border-r-2 border-cyan-400/60" />
        <div className="absolute bottom-20 left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-400/60" />
        <div className="absolute bottom-20 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-400/60" />
      </div>
    </div>
  );
}
