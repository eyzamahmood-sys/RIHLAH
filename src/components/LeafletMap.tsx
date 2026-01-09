import { useEffect, useRef, useState } from 'react';
import { MapPin, Navigation, ZoomIn, ZoomOut, Locate } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MapLocation {
  id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  category: string;
}

interface LeafletMapProps {
  locations: MapLocation[];
  selectedLocationId?: string | null;
  onLocationClick: (locationId: string) => void;
  center?: { lat: number; lng: number };
  zoom?: number;
}

export function LeafletMap({
  locations,
  selectedLocationId,
  onLocationClick,
  center = { lat: 21.4225, lng: 39.8262 },
  zoom = 13,
}: LeafletMapProps) {
  const mapRef = useRef<any>(null);
  const [map, setMap] = useState<any>(null);
  const [currentZoom, setCurrentZoom] = useState(zoom);
  const markersRef = useRef<any[]>([]);

  // Category colors
  const getCategoryColor = (category: string) => {
    const colorMap: Record<string, string> = {
      'makkah': '#D4AF37',
      'makkah-historical': '#C19A6B',
      'hajj-specific': '#B8956A',
      'madinah': '#5A8F5F',
      'madinah-historical': '#7FB8C9',
      'miqat': '#9B8B7E'
    };
    return colorMap[category] || '#D4AF37';
  };

  useEffect(() => {
    // Dynamically import Leaflet to avoid SSR issues
    import('leaflet').then((L) => {
      // Fix for default marker icon
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      // Initialize map
      if (!mapRef.current) return;

      const mapInstance = L.map(mapRef.current, {
        center: [center.lat, center.lng],
        zoom: zoom,
        zoomControl: false, // We'll add custom controls
        scrollWheelZoom: true,
        doubleClickZoom: true,
        touchZoom: true,
        dragging: true,
      });

      // Add Stadia Maps tiles with English-only labels
      L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth/{z}/{x}/{y}{r}.png', {
        attribution: '© Stadia Maps © OpenStreetMap contributors',
        maxZoom: 20,
      }).addTo(mapInstance);

      setMap(mapInstance);

      // Track zoom changes
      mapInstance.on('zoomend', () => {
        setCurrentZoom(mapInstance.getZoom());
      });

      // Cleanup
      return () => {
        mapInstance.remove();
      };
    });
  }, [center.lat, center.lng, zoom]);

  // Update markers when locations or selection changes
  useEffect(() => {
    if (!map) return;

    import('leaflet').then((L) => {
      // Clear existing markers
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];

      // Add new markers
      locations.forEach((location) => {
        const color = getCategoryColor(location.category);
        const isSelected = selectedLocationId === location.id;

        // Create custom icon
        const iconHtml = `
          <div style="position: relative;">
            ${isSelected ? `
              <div style="
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                width: 48px;
                height: 48px;
                border: 3px solid ${color};
                border-radius: 50%;
                animation: pulse 2s infinite;
              "></div>
            ` : ''}
            <div style="
              position: relative;
              width: 36px;
              height: 36px;
              background: ${color};
              border: 3px solid white;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 4px 12px rgba(0,0,0,0.3);
              cursor: pointer;
              transition: all 0.3s ease;
              ${isSelected ? 'transform: scale(1.2);' : ''}
            ">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
          </div>
        `;

        const customIcon = L.divIcon({
          html: iconHtml,
          className: 'custom-marker',
          iconSize: [36, 36],
          iconAnchor: [18, 18],
        });

        // Create marker
        const marker = L.marker([location.coordinates.lat, location.coordinates.lng], {
          icon: customIcon,
        }).addTo(map);

        // Add popup with better formatting
        const categoryLabel = location.category
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        
        marker.bindPopup(`
          <div style="
            padding: 12px;
            min-width: 180px;
            max-width: 250px;
          ">
            <div style="
              font-weight: 600;
              font-size: 15px;
              color: #2D1810;
              margin-bottom: 6px;
              line-height: 1.3;
            ">${location.name}</div>
            <div style="
              font-size: 11px;
              color: ${color};
              font-weight: 500;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            ">${categoryLabel}</div>
            <div style="
              font-size: 10px;
              color: #666;
              margin-top: 6px;
              padding-top: 6px;
              border-top: 1px solid #eee;
            ">📍 ${location.coordinates.lat.toFixed(4)}°, ${location.coordinates.lng.toFixed(4)}°</div>
          </div>
        `, {
          closeButton: true,
          className: 'custom-popup',
        });

        // Click handler
        marker.on('click', () => {
          onLocationClick(location.id);
        });

        markersRef.current.push(marker);
      });

      // Fit bounds to show all markers if there are multiple
      if (locations.length > 1) {
        const bounds = L.latLngBounds(
          locations.map((loc) => [loc.coordinates.lat, loc.coordinates.lng])
        );
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
      }
    });
  }, [map, locations, selectedLocationId, onLocationClick]);

  // Zoom handlers
  const handleZoomIn = () => {
    if (map) map.zoomIn();
  };

  const handleZoomOut = () => {
    if (map) map.zoomOut();
  };

  const handleRecenter = () => {
    if (map && locations.length > 0) {
      import('leaflet').then((L) => {
        const bounds = L.latLngBounds(
          locations.map((loc) => [loc.coordinates.lat, loc.coordinates.lng])
        );
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15, animate: true });
      });
    }
  };

  return (
    <div className="relative w-full h-[450px] rounded-3xl overflow-hidden border-2 border-[#D4AF37]/20 shadow-xl">
      {/* Map Container */}
      <div ref={mapRef} className="w-full h-full" />

      {/* Custom Zoom Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-[1000]">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleZoomIn}
          className="w-10 h-10 bg-white dark:bg-[#1A2838] rounded-xl shadow-lg flex items-center justify-center hover:bg-[#F5EFE6] dark:hover:bg-[#243040] transition-colors border border-[#D4AF37]/20"
        >
          <ZoomIn className="w-5 h-5 text-[#2D1810] dark:text-white" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleZoomOut}
          className="w-10 h-10 bg-white dark:bg-[#1A2838] rounded-xl shadow-lg flex items-center justify-center hover:bg-[#F5EFE6] dark:hover:bg-[#243040] transition-colors border border-[#D4AF37]/20"
        >
          <ZoomOut className="w-5 h-5 text-[#2D1810] dark:text-white" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRecenter}
          className="w-10 h-10 bg-white dark:bg-[#1A2838] rounded-xl shadow-lg flex items-center justify-center hover:bg-[#F5EFE6] dark:hover:bg-[#243040] transition-colors border border-[#D4AF37]/20"
        >
          <Locate className="w-5 h-5 text-[#2D1810] dark:text-white" />
        </motion.button>
      </div>

      {/* Map Attribution Badge */}
      <div className="absolute bottom-4 left-4 bg-white/95 dark:bg-[#1A2838]/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-lg border border-[#D4AF37]/20 z-[1000]">
        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-xs text-foreground">
            {locations.length} {locations.length === 1 ? 'Location' : 'Locations'}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white/95 dark:bg-[#1A2838]/95 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-[#D4AF37]/20 z-[1000] max-w-[160px] max-h-[200px] overflow-y-auto">
        <div className="text-xs text-foreground mb-2 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="font-medium">Categories</span>
        </div>
        <div className="space-y-1.5">
          {[
            { category: 'makkah', label: 'Makkah' },
            { category: 'makkah-historical', label: 'Makkah Historical' },
            { category: 'hajj-specific', label: 'Hajj Sites' },
            { category: 'madinah', label: 'Madinah' },
            { category: 'madinah-historical', label: 'Madinah Historical' },
            { category: 'miqat', label: 'Miqat' },
          ].map(({ category, label }) => {
            const color = getCategoryColor(category);
            const hasLocations = locations.some((l) => l.category === category);
            if (!hasLocations) return null;

            return (
              <div key={category} className="flex items-center gap-2 text-xs text-muted-foreground">
                <div
                  className="w-3 h-3 rounded-full border-2 border-white dark:border-[#1A2838] flex-shrink-0"
                  style={{ backgroundColor: color }}
                />
                <span className="truncate text-[10px]">{label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 0.6;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(1.5);
          }
        }

        .custom-marker {
          background: transparent !important;
          border: none !important;
        }

        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          padding: 0;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }

        .custom-popup .leaflet-popup-content {
          margin: 0;
        }

        .custom-popup .leaflet-popup-tip {
          background: white;
        }

        .leaflet-container {
          font-family: inherit;
        }

        /* Custom marker hover effect */
        .custom-marker:hover > div > div:last-child {
          transform: scale(1.1);
        }
      `}</style>
    </div>
  );
}
