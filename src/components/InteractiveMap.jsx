import React, { useState } from 'react';
import { 
  AREAS, 
  POINTS_OF_INTEREST, 
  CONNECTING_PATHS 
} from '../data/poiData';
import { 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  MapPin, 
  Flame, 
  Bath, 
  Car, 
  Utensils, 
  Compass, 
  DoorOpen,
  Coffee,
  Music,
  Home,
  Navigation
} from 'lucide-react';

const ICON_MAP = {
  DoorOpen: DoorOpen,
  DoorClosed: DoorOpen,
  LogIn: DoorOpen,
  Car: Car,
  Truck: Car,
  Caravan: Car,
  Navigation: Navigation,
  Flame: Flame,
  Music: Music,
  Compass: Compass,
  Bath: Bath,
  Coffee: Coffee,
  Home: Home,
  Utensils: Utensils,
  GitCommit: Compass
};

export function InteractiveMap({ 
  selectedArea, 
  onSelectArea, 
  selectedPOI, 
  onSelectPOI,
  userLocation,
  setUserLocation
}) {
  const [zoom, setZoom] = useState(1);
  const [viewOffset, setViewOffset] = useState({ x: 0, y: 0 });
  const [activeFilterCategory, setActiveFilterCategory] = useState('all');

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 2.2));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.8));
  const handleResetZoom = () => {
    setZoom(1);
    setViewOffset({ x: 0, y: 0 });
  };

  // Filter POIs based on selected category on map
  const filteredPOIs = POINTS_OF_INTEREST.filter(poi => {
    if (activeFilterCategory === 'all') return true;
    if (activeFilterCategory === 'amenity') return poi.category === 'amenity';
    if (activeFilterCategory === 'parking') return poi.category === 'parking';
    if (activeFilterCategory === 'chill') return poi.category === 'chill';
    if (activeFilterCategory === 'food') return poi.category === 'food';
    return true;
  });

  return (
    <div className="map-container">
      {/* Map Control Bar Overlay */}
      <div style={{
        position: 'absolute',
        top: '12px',
        right: '12px',
        zIndex: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <button
          onClick={handleZoomIn}
          className="glass-pill"
          style={{ width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-primary)' }}
          title="Zoom In"
        >
          <ZoomIn size={18} />
        </button>
        <button
          onClick={handleZoomOut}
          className="glass-pill"
          style={{ width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-primary)' }}
          title="Zoom Out"
        >
          <ZoomOut size={18} />
        </button>
        <button
          onClick={handleResetZoom}
          className="glass-pill"
          style={{ width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-primary)' }}
          title="Reset Map View"
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Map Category Quick Filter Bar */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        zIndex: 20,
        display: 'flex',
        gap: '6px',
        flexWrap: 'wrap',
        maxWidth: 'calc(100% - 100px)'
      }}>
        {[
          { id: 'all', label: 'All Pins' },
          { id: 'amenity', label: 'Toilets' },
          { id: 'parking', label: 'Parking' },
          { id: 'chill', label: 'Chill & Fire' },
          { id: 'food', label: 'Food' }
        ].map(filter => (
          <button
            key={filter.id}
            onClick={() => setActiveFilterCategory(filter.id)}
            style={{
              padding: '5px 10px',
              fontSize: '0.75rem',
              fontWeight: 600,
              borderRadius: '99px',
              border: activeFilterCategory === filter.id ? '1px solid var(--accent-gold)' : '1px solid var(--border-color)',
              background: activeFilterCategory === filter.id ? 'var(--accent-gold)' : 'var(--bg-glass)',
              color: activeFilterCategory === filter.id ? '#000000' : 'var(--text-primary)',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)'
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* SVG Canvas Map */}
      <svg
        viewBox="0 0 820 660"
        style={{
          width: '100%',
          height: 'auto',
          minHeight: '360px',
          maxHeight: '620px',
          transform: `scale(${zoom}) translate(${viewOffset.x}px, ${viewOffset.y}px)`,
          transformOrigin: 'center center',
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        {/* Background Grid Pattern */}
        <defs>
          <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          </pattern>

          {/* Area Gradients */}
          {AREAS.filter(a => a.id !== 'all').map(area => (
            <linearGradient key={area.id} id={`grad-${area.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={area.color} stopOpacity="0.22" />
              <stop offset="100%" stopColor={area.color} stopOpacity="0.08" />
            </linearGradient>
          ))}
        </defs>

        <rect width="820" height="660" fill="url(#grid)" />

        {/* 1. Draw Area Boundaries */}
        {AREAS.filter(a => a.id !== 'all').map(area => {
          const isSelected = selectedArea === area.id;
          const { x, y, width, height } = area.mapBounds;

          return (
            <g key={area.id} onClick={() => onSelectArea(area.id)}>
              <rect
                x={x}
                y={y}
                width={width}
                height={height}
                rx="16"
                fill={`url(#grad-${area.id})`}
                stroke={isSelected ? area.color : area.color}
                strokeWidth={isSelected ? "3" : "1.5"}
                strokeDasharray={isSelected ? "none" : "4 2"}
                className="map-area-shape"
                style={{
                  filter: isSelected ? `drop-shadow(0 0 12px ${area.color})` : 'none'
                }}
              />
              
              {/* Area Title Label */}
              <text
                x={x + 14}
                y={y + 26}
                fill={area.color}
                fontSize="14"
                fontWeight="700"
                fontFamily="Outfit, sans-serif"
                letterSpacing="0.5px"
              >
                {area.name.toUpperCase()}
              </text>
            </g>
          );
        })}

        {/* 2. Draw Connecting Walking Paths */}
        <g id="paths-layer">
          {CONNECTING_PATHS.map((path, idx) => {
            const fromPOI = POINTS_OF_INTEREST.find(p => p.id === path.from);
            const toPOI = POINTS_OF_INTEREST.find(p => p.id === path.to);
            if (!fromPOI || !toPOI) return null;

            return (
              <g key={idx}>
                <line
                  x1={fromPOI.coords.x}
                  y1={fromPOI.coords.y}
                  x2={toPOI.coords.x}
                  y2={toPOI.coords.y}
                  stroke="rgba(245, 158, 11, 0.4)"
                  strokeWidth="2.5"
                  className="map-path-line"
                />
              </g>
            );
          })}
        </g>

        {/* 3. Draw POI Pins */}
        <g id="pois-layer">
          {filteredPOIs.map(poi => {
            const isSelected = selectedPOI?.id === poi.id;
            const area = AREAS.find(a => a.id === poi.areaId);
            const IconComponent = ICON_MAP[poi.icon] || MapPin;
            const color = area?.color || '#f59e0b';

            return (
              <g
                key={poi.id}
                transform={`translate(${poi.coords.x}, ${poi.coords.y})`}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPOI(poi);
                }}
                style={{ cursor: 'pointer' }}
              >
                {/* Active Highlight Ring */}
                {isSelected && (
                  <circle
                    r="22"
                    fill="none"
                    stroke={color}
                    strokeWidth="3"
                    className="pin-active-pulse"
                  />
                )}

                {/* Pin Circle Background */}
                <circle
                  r="15"
                  fill={isSelected ? color : 'var(--bg-surface)'}
                  stroke={color}
                  strokeWidth="2"
                  shadow="0 4px 10px rgba(0,0,0,0.5)"
                />

                {/* Icon inside Pin */}
                <foreignObject x="-9" y="-9" width="18" height="18">
                  <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isSelected ? '#ffffff' : color
                  }}>
                    <IconComponent size={13} strokeWidth={2.5} />
                  </div>
                </foreignObject>

                {/* Pin Title Label */}
                <text
                  y="28"
                  textAnchor="middle"
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontWeight={isSelected ? "700" : "500"}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  style={{
                    textShadow: '0 2px 4px rgba(0,0,0,0.8)',
                    pointerEvents: 'none'
                  }}
                >
                  {poi.name}
                </text>
              </g>
            );
          })}
        </g>

        {/* 4. Draw User Location Pin if Set */}
        {userLocation && (
          <g transform={`translate(${userLocation.x}, ${userLocation.y})`}>
            <circle r="18" fill="rgba(59, 130, 246, 0.3)" className="pin-active-pulse" />
            <circle r="10" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
            <text y="-14" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="700">
              YOU ARE HERE
            </text>
          </g>
        )}
      </svg>

      {/* Map Footer Note */}
      <div style={{
        padding: '10px 16px',
        background: 'var(--bg-glass)',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '0.8rem',
        color: 'var(--text-secondary)'
      }}>
        <span>Tap any zone or pin to explore points of interest.</span>
        <button
          onClick={() => {
            if (selectedPOI) {
              setUserLocation(selectedPOI.coords);
            } else {
              setUserLocation({ x: 430, y: 410 }); // Garden crossroads default
            }
          }}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--accent-cyan)',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            textDecoration: 'underline'
          }}
        >
          {userLocation ? 'Update "You Are Here"' : 'Set "You Are Here"'}
        </button>
      </div>
    </div>
  );
}
