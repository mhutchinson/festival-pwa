import React from 'react';
import { AREAS, CONNECTING_PATHS } from '../data/poiData';
import { 
  X, 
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
  Navigation,
  Sparkles
} from 'lucide-react';

const ICON_MAP = {
  DoorOpen, DoorClosed: DoorOpen, LogIn: DoorOpen,
  Car, Truck: Car, Caravan: Car, Navigation,
  Flame, Music, Compass, Bath, Coffee, Home, Utensils,
  GitCommit: Compass
};

export function POIDetailModal({ poi, onClose, onSetAsLocation, onStartTour }) {
  if (!poi) return null;

  const area = AREAS.find(a => a.id === poi.areaId);
  const IconComponent = ICON_MAP[poi.icon] || MapPin;
  const isTour = poi.id === 'field-walking-tour';

  // Find connected POIs via paths
  const connectedPathItems = CONNECTING_PATHS.filter(p => p.from === poi.id || p.to === poi.id);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={e => e.stopPropagation()}>
        
        {/* Header Bar */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '14px',
              background: area?.bgColor || 'rgba(245, 158, 11, 0.15)',
              color: area?.color || 'var(--accent-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: `0 4px 14px ${area?.color || 'var(--accent-gold)'}33`
            }}>
              <IconComponent size={24} />
            </div>
            <div>
              <span style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                color: area?.color || 'var(--text-secondary)'
              }}>
                {area?.name}
              </span>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, lineHeight: 1.2 }}>
                {poi.name}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="glass-pill"
            style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Description */}
        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '20px' }}>
          {poi.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
          {poi.tags.map((tag, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                padding: '4px 10px',
                borderRadius: '99px',
                background: 'rgba(255, 255, 255, 0.08)',
                color: 'var(--text-primary)'
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Connections Section */}
        {connectedPathItems.length > 0 && (
          <div style={{
            padding: '12px 16px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-color)',
            marginBottom: '20px'
          }}>
            <h4 style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>
              Direct Path Connections
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {connectedPathItems.map((path, idx) => {
                const targetId = path.from === poi.id ? path.to : path.from;
                const targetPOI = AREAS.flatMap(a => a).length ? null : null; // fetch target
                return (
                  <div key={idx} style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Navigation size={12} color="var(--accent-gold)" />
                    <span>Route via <strong>{path.label || 'Marked Trail'}</strong> to adjacent location.</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          {isTour ? (
            <button
              onClick={() => {
                onClose();
                onStartTour();
              }}
              style={{
                flex: 1,
                padding: '12px',
                fontSize: '0.9rem',
                fontWeight: 700,
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent-gold)',
                color: '#000000',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <Sparkles size={18} />
              Start Field Walking Tour
            </button>
          ) : (
            <button
              onClick={() => {
                onSetAsLocation(poi.coords);
                onClose();
              }}
              style={{
                flex: 1,
                padding: '12px',
                fontSize: '0.9rem',
                fontWeight: 700,
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent-neon)',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <MapPin size={18} />
              Set as "My Location"
            </button>
          )}

          <button
            onClick={onClose}
            style={{
              padding: '12px 18px',
              fontSize: '0.9rem',
              fontWeight: 600,
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-glass)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              cursor: 'pointer'
            }}
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
