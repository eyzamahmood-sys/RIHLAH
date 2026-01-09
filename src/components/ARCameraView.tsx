import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Search, Camera, Volume2, MapPin, Share2, Info, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface ARLocationPin {
  id: string;
  title: string;
  arabicTitle: string;
  description: string;
  position: { x: number; y: number }; // Position on screen (percentage)
  distance: string;
  icon?: string;
}

interface ARCameraViewProps {
  backgroundImage: string;
  locationName: string;
  locationArabic: string;
  pins: ARLocationPin[];
  onClose: () => void;
}

export function ARCameraView({
  backgroundImage,
  locationName,
  locationArabic,
  pins,
  onClose,
}: ARCameraViewProps) {
  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [showInfoPanel, setShowInfoPanel] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const selectedPinData = pins.find(p => p.id === selectedPin);

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden">
      {/* Camera Background - the panoramic view */}
      <div className="absolute inset-0">
        <img
          src={backgroundImage}
          alt="AR Camera View"
          className="w-full h-full object-cover"
        />
        {/* Slight AR tint */}
        <div className="absolute inset-0 bg-cyan-500/5" />
      </div>

      {/* AR Grid Overlay Effect */}
      <div className="absolute inset-0 pointer-events-none">
        <svg width="100%" height="100%" className="absolute inset-0 opacity-20">
          <defs>
            <pattern id="ar-camera-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <circle cx="25" cy="25" r="0.8" fill="#00D4D4" opacity="0.6" />
              <line x1="0" y1="25" x2="50" y2="25" stroke="#00D4D4" strokeWidth="0.5" opacity="0.4" />
              <line x1="25" y1="0" x2="25" y2="50" stroke="#00D4D4" strokeWidth="0.5" opacity="0.4" />
            </pattern>
            
            {/* Holographic scan line */}
            <linearGradient id="scanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00D4D4" stopOpacity="0" />
              <stop offset="50%" stopColor="#00D4D4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#00D4D4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#ar-camera-grid)" />
        </svg>
        
        {/* Animated scan line */}
        <motion.div
          className="absolute inset-0 h-32"
          style={{
            background: "url(#scanGradient)",
            backgroundImage: "linear-gradient(180deg, transparent 0%, rgba(0, 212, 212, 0.15) 50%, transparent 100%)",
          }}
          animate={{ y: ["0%", "100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Top Toolbar */}
      <div className="absolute top-0 left-0 right-0 z-40 p-4">
        <div className="flex items-center justify-between">
          {/* Location Title */}
          <div className="flex-1">
            <h1 className="text-white text-xl font-medium drop-shadow-lg">{locationName}</h1>
            <p className="text-white/80 text-sm drop-shadow-lg">{locationArabic}</p>
          </div>

          {/* Action Icons */}
          <div className="flex items-center gap-2">
            <Button
              size="icon"
              className="w-10 h-10 rounded-full bg-cyan-500/80 hover:bg-cyan-600 backdrop-blur-md border-none shadow-lg"
              onClick={() => {}}
            >
              <Search className="w-5 h-5 text-white" />
            </Button>

            <Button
              size="icon"
              className="w-10 h-10 rounded-full bg-cyan-500/80 hover:bg-cyan-600 backdrop-blur-md border-none shadow-lg"
              onClick={() => {}}
            >
              <Camera className="w-5 h-5 text-white" />
            </Button>

            <Button
              size="icon"
              className={`w-10 h-10 rounded-full backdrop-blur-md border-none shadow-lg ${
                audioEnabled ? "bg-cyan-500/80 hover:bg-cyan-600" : "bg-white/80 hover:bg-white"
              }`}
              onClick={() => setAudioEnabled(!audioEnabled)}
            >
              <Volume2 className={`w-5 h-5 ${audioEnabled ? "text-white" : "text-gray-800"}`} />
            </Button>

            <Button
              size="icon"
              className="w-10 h-10 rounded-full bg-cyan-500/80 hover:bg-cyan-600 backdrop-blur-md border-none shadow-lg"
              onClick={() => {}}
            >
              <MapPin className="w-5 h-5 text-white" />
            </Button>

            <Button
              size="icon"
              className="w-10 h-10 rounded-full bg-cyan-500/80 hover:bg-cyan-600 backdrop-blur-md border-none shadow-lg"
              onClick={() => {}}
            >
              <Share2 className="w-5 h-5 text-white" />
            </Button>

            <Button
              size="icon"
              className="w-10 h-10 rounded-full bg-white/80 hover:bg-white backdrop-blur-md border-none shadow-lg ml-2"
              onClick={onClose}
            >
              <X className="w-5 h-5 text-gray-800" />
            </Button>
          </div>
        </div>
      </div>

      {/* AR Location Pins */}
      <AnimatePresence>
        {pins.map((pin, index) => (
          <motion.div
            key={pin.id}
            initial={{ opacity: 0, scale: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.2, type: "spring" }}
            className="absolute z-30 cursor-pointer"
            style={{
              left: `${pin.position.x}%`,
              top: `${pin.position.y}%`,
              transform: 'translate(-50%, -100%)',
            }}
            onClick={() => {
              setSelectedPin(pin.id);
              setShowInfoPanel(true);
            }}
          >
            {/* Pulsing ring */}
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border-4 border-cyan-400"
              animate={{
                scale: [1, 1.5],
                opacity: [0.6, 0],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Pin glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-12 bg-cyan-400 rounded-full blur-xl opacity-60" />

            {/* Main pin */}
            <div className="relative">
              {/* Pin icon */}
              <div className="w-12 h-12 rounded-full bg-cyan-500 border-4 border-white shadow-2xl flex items-center justify-center relative z-10">
                {pin.icon ? (
                  <span className="text-xl">{pin.icon}</span>
                ) : (
                  <MapPin className="w-6 h-6 text-white" />
                )}
              </div>

              {/* Pin pointer */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-cyan-500 to-transparent" />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-8 w-3 h-3 bg-cyan-500 rounded-full shadow-lg" />

              {/* Distance label */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 translate-y-full whitespace-nowrap">
                <div className="bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-white text-xs font-medium">{pin.distance}</span>
                </div>
              </div>
            </div>

            {/* Hover label */}
            {selectedPin !== pin.id && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap pointer-events-none"
              >
                <div className="bg-cyan-500/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-lg">
                  <p className="text-white font-medium text-sm">{pin.title}</p>
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Information Panel (Top) */}
      <AnimatePresence>
        {showInfoPanel && selectedPinData && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ type: "spring", damping: 25 }}
            className="absolute top-20 left-4 right-4 z-50"
          >
            <Card className="bg-cyan-500/95 backdrop-blur-xl border-cyan-400 border-2 shadow-2xl rounded-3xl overflow-hidden">
              {/* Header with title */}
              <div className="p-5 border-b border-cyan-400/50">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <h2 className="text-white text-xl font-medium mb-1">
                      {selectedPinData.title}
                    </h2>
                    <p className="text-white/90 text-sm">
                      {selectedPinData.arabicTitle}
                    </p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-8 h-8 rounded-full hover:bg-white/20 text-white"
                    onClick={() => {
                      setShowInfoPanel(false);
                      setSelectedPin(null);
                    }}
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Action icons row */}
              <div className="px-5 py-3 border-b border-cyan-400/50 flex items-center gap-3">
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-9 h-9 rounded-full hover:bg-white/20 text-white"
                  title="Search"
                >
                  <Search className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-9 h-9 rounded-full hover:bg-white/20 text-white"
                  title="Take Photo"
                >
                  <Camera className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-9 h-9 rounded-full hover:bg-white/20 text-white"
                  title="Audio Guide"
                >
                  <Volume2 className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-9 h-9 rounded-full hover:bg-white/20 text-white"
                  title="Location"
                >
                  <MapPin className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-9 h-9 rounded-full hover:bg-white/20 text-white"
                  title="Share"
                >
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>

              {/* Description */}
              <div className="p-5">
                <h3 className="text-white font-medium mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Description
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {selectedPinData.description}
                </p>
              </div>

              {/* Collapse button */}
              <button
                className="w-full py-3 bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center gap-2 text-white"
                onClick={() => setShowInfoPanel(false)}
              >
                <ChevronUp className="w-4 h-4" />
                <span className="text-sm font-medium">Collapse</span>
              </button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Info Badge (when panel is collapsed) */}
      {!showInfoPanel && selectedPin && selectedPinData && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-1/2 -translate-x-1/2 z-40"
        >
          <button
            className="bg-cyan-500/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg flex items-center gap-2"
            onClick={() => setShowInfoPanel(true)}
          >
            <span className="text-white font-medium">{selectedPinData.title}</span>
            <ChevronDown className="w-4 h-4 text-white" />
          </button>
        </motion.div>
      )}

      {/* Camera Frame Corners */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {/* Top-left corner */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-cyan-400/60" />
        {/* Top-right corner */}
        <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-cyan-400/60" />
        {/* Bottom-left corner */}
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-cyan-400/60" />
        {/* Bottom-right corner */}
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-cyan-400/60" />
      </div>

      {/* AR Status Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
        <div className="bg-black/70 backdrop-blur-md px-6 py-2 rounded-full flex items-center gap-2 shadow-lg">
          <motion.div
            className="w-2 h-2 bg-cyan-400 rounded-full"
            animate={{
              opacity: [1, 0.3, 1],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <span className="text-white text-sm font-medium">AR CAMERA ACTIVE</span>
        </div>
      </div>

      {/* Holographic overlay effect on selected pin area */}
      {selectedPin && selectedPinData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: `radial-gradient(circle at ${selectedPinData.position.x}% ${selectedPinData.position.y}%, rgba(0, 212, 212, 0.15) 0%, transparent 30%)`,
          }}
        />
      )}
    </div>
  );
}
