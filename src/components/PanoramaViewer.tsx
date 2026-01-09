import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Smartphone, RotateCcw, Maximize2, Minimize2, Compass } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PanoramaViewerProps {
  imageSrc: string;
  alt?: string;
  markers?: Array<{
    id: string;
    label: string;
    icon?: string;
    position: { angle: number; y: number }; // angle: 0-360 degrees, y: 0-100%
    onMarkerClick?: () => void;
  }>;
  onClose?: () => void;
  showControls?: boolean;
}

export function PanoramaViewer({
  imageSrc,
  alt = "360° Panorama",
  markers = [],
  onClose,
  showControls = true,
}: PanoramaViewerProps) {
  // Gyroscope and orientation controls
  const [gyroEnabled, setGyroEnabled] = useState(false);
  const [useGyro, setUseGyro] = useState(false);
  const [panoramaOffset, setPanoramaOffset] = useState(0); // 0-360 degrees
  const [tilt, setTilt] = useState(0); // -90 to 90 degrees for up/down look
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchCurrentX = useRef(0);
  const touchCurrentY = useRef(0);
  const isDragging = useRef(false);
  const initialAlpha = useRef<number | null>(null);
  const initialBeta = useRef<number | null>(null);

  // Auto-hide instructions after 4 seconds
  useEffect(() => {
    if (showInstructions) {
      const timer = setTimeout(() => setShowInstructions(false), 4000);
      return () => clearTimeout(timer);
    }
  }, [showInstructions]);

  // Request gyroscope permission (iOS requires this)
  const requestGyroPermission = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
      try {
        const permission = await (DeviceOrientationEvent as any).requestPermission();
        if (permission === 'granted') {
          setGyroEnabled(true);
          setUseGyro(true);
        }
      } catch (error) {
        console.log('Gyroscope permission denied');
      }
    } else {
      // Non-iOS devices
      setGyroEnabled(true);
      setUseGyro(true);
    }
  };

  // Handle device orientation (gyroscope)
  useEffect(() => {
    if (!useGyro) return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.alpha !== null && event.beta !== null && event.gamma !== null) {
        // Store initial orientation
        if (initialAlpha.current === null) {
          initialAlpha.current = event.alpha;
        }
        if (initialBeta.current === null) {
          initialBeta.current = event.beta;
        }

        // Calculate horizontal rotation (left/right)
        const relativeAlpha = event.alpha - (initialAlpha.current || 0);
        const normalizedOffset = ((relativeAlpha + 360) % 360);
        setPanoramaOffset(normalizedOffset);

        // Calculate vertical tilt (up/down)
        // Beta is the front-to-back tilt in degrees (0-180)
        // We want to map this to a vertical offset
        const relativeBeta = event.beta - (initialBeta.current || 0);
        const clampedTilt = Math.max(-45, Math.min(45, relativeBeta));
        setTilt(clampedTilt);
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [useGyro]);

  // Handle touch/mouse drag for manual control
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
    
    // Update horizontal panorama offset (drag right = look right)
    setPanoramaOffset(prev => {
      const newOffset = prev - (diffX / window.innerWidth) * 90;
      return ((newOffset % 360) + 360) % 360;
    });

    // Update vertical tilt (drag up = look up)
    setTilt(prev => {
      const newTilt = prev + (diffY / window.innerHeight) * 60;
      return Math.max(-45, Math.min(45, newTilt));
    });
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  // Reset view to center
  const resetView = () => {
    setPanoramaOffset(0);
    setTilt(0);
    initialAlpha.current = null;
    initialBeta.current = null;
  };

  // Calculate marker visibility and position
  const getMarkerPosition = (marker: typeof markers[0]) => {
    // Convert marker angle to relative position based on current view
    const relativeAngle = ((marker.position.angle - panoramaOffset + 360) % 360);
    
    // Marker is visible if it's within roughly 120 degrees of view (60 degrees on each side)
    const isVisible = relativeAngle > 300 || relativeAngle < 60;
    
    // Map angle to screen position (centered at 50%)
    // When relativeAngle is 0, marker is at center (50%)
    // When relativeAngle is ±60, marker is at edge (0% or 100%)
    let xPos = 50;
    if (relativeAngle < 60) {
      xPos = 50 + (relativeAngle / 60) * 40; // 50% to 90%
    } else if (relativeAngle > 300) {
      xPos = 50 - ((360 - relativeAngle) / 60) * 40; // 10% to 50%
    }

    // Apply tilt to y position
    const yPos = marker.position.y + (tilt * 0.3);

    return {
      isVisible,
      x: xPos,
      y: Math.max(10, Math.min(90, yPos)),
    };
  };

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
      {/* 360° Panoramic Background */}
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
          {/* Triple the image for seamless 360 rotation */}
          <div className="flex h-full">
            <ImageWithFallback
              src={imageSrc}
              alt={alt}
              className="w-1/3 h-full object-cover"
            />
            <ImageWithFallback
              src={imageSrc}
              alt={alt}
              className="w-1/3 h-full object-cover"
            />
            <ImageWithFallback
              src={imageSrc}
              alt={alt}
              className="w-1/3 h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Subtle vignette for depth */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/30 pointer-events-none" />
      </div>

      {/* AR Grid Overlay (subtle) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <pattern id="ar-grid-panorama" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="1.5" fill="#00D4FF" opacity="0.6" />
              <line x1="0" y1="40" x2="80" y2="40" stroke="#00D4FF" strokeWidth="0.5" opacity="0.3" />
              <line x1="40" y1="0" x2="40" y2="80" stroke="#00D4FF" strokeWidth="0.5" opacity="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ar-grid-panorama)" />
        </svg>
      </div>

      {/* Control Buttons */}
      {showControls && (
        <div className="absolute top-4 right-4 z-30 flex gap-2">
          {/* Gyro Toggle */}
          {!useGyro && (
            <Button
              onClick={requestGyroPermission}
              size="icon"
              className="rounded-full bg-blue-500/90 backdrop-blur-md hover:bg-blue-600 border-none shadow-lg text-white h-11 w-11"
              title="Enable Gyroscope"
            >
              <Smartphone className="w-5 h-5" />
            </Button>
          )}

          {/* Reset View */}
          <Button
            onClick={resetView}
            size="icon"
            className="rounded-full bg-white/90 backdrop-blur-md hover:bg-white border-none shadow-lg text-gray-800 h-11 w-11"
            title="Reset View"
          >
            <RotateCcw className="w-5 h-5" />
          </Button>

          {/* Fullscreen Toggle */}
          <Button
            onClick={() => setIsFullscreen(!isFullscreen)}
            size="icon"
            className="rounded-full bg-white/90 backdrop-blur-md hover:bg-white border-none shadow-lg text-gray-800 h-11 w-11"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </Button>
        </div>
      )}

      {/* Gyroscope Status Indicator */}
      {useGyro && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-4 left-4 z-30 bg-green-500/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-lg"
        >
          <Compass className="w-4 h-4 text-white" />
          <span className="text-white text-xs font-medium">GYRO ACTIVE</span>
        </motion.div>
      )}

      {/* Instructions */}
      {showInstructions && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 bg-black/70 backdrop-blur-md px-6 py-3 rounded-2xl text-white text-sm max-w-sm text-center"
        >
          {useGyro ? (
            <div className="flex items-center justify-center gap-2">
              <Compass className="w-5 h-5" />
              <span>Move your device to explore 360°</span>
            </div>
          ) : (
            <span>👆 Drag to explore • Tap phone icon for gyroscope</span>
          )}
        </motion.div>
      )}

      {/* AR Markers */}
      {markers.map((marker) => {
        const pos = getMarkerPosition(marker);
        
        if (!pos.isVisible) return null;

        return (
          <motion.div
            key={marker.id}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute z-20 cursor-pointer"
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            onClick={marker.onMarkerClick}
          >
            {/* Pulsing background */}
            <motion.div
              className="absolute inset-0 bg-blue-400 rounded-full blur-lg -z-10"
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.6, 0.2, 0.6],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Marker card */}
            <div className="relative bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-lg border-2 border-blue-400">
              <div className="flex items-center gap-2">
                {marker.icon && <span className="text-lg">{marker.icon}</span>}
                <span className="text-xs font-bold text-gray-800 whitespace-nowrap">
                  {marker.label}
                </span>
              </div>

              {/* Pointer line */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-0.5 h-3 bg-blue-400" />
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-400 rounded-full" />
            </div>
          </motion.div>
        );
      })}

      {/* Compass Direction Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg">
        <div className="flex items-center gap-2 text-xs font-medium text-gray-800">
          <Compass className="w-4 h-4" />
          <span>{Math.round(panoramaOffset)}°</span>
        </div>
      </div>
    </div>
  );
}
