import React, { useState } from 'react';
import { POINTS_OF_INTEREST, AREAS, CATEGORIES } from '../data/poiData';
import { 
  Search, 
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
  ChevronRight,
  Sparkles
} from 'lucide-react';

const ICON_MAP = {
  DoorOpen, DoorClosed: DoorOpen, LogIn: DoorOpen,
  Car, Truck: Car, Caravan: Car, Navigation,
  Flame, Music, Compass, Bath, Coffee, Home, Utensils,
  GitCommit: Compass
};

export function POIList({ 
  selectedArea, 
  selectedCategory, 
  onSelectCategory,
  onSelectPOI,
  selectedPOI,
  onStartTour
}) {
  const [searchQuery, setSearchQuery] = useState('');

  // Filtering POIs
  const filteredPOIs = POINTS_OF_INTEREST.filter(poi => {
    // Area filter
    if (selectedArea !== 'all' && poi.areaId !== selectedArea) return false;
    
    // Category filter
    if (selectedCategory !== 'all' && poi.category !== selectedCategory) return false;

    // Search query filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = poi.name.toLowerCase().includes(q);
      const matchDesc = poi.description.toLowerCase().includes(q);
      const matchTags = poi.tags.some(t => t.toLowerCase().includes(q));
      return matchName || matchDesc || matchTags;
    }

    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* Search Input Bar */}
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search points of interest (e.g., Toilet, Fire pit, Kitchen, Parking...)"
          style={{
            width: '100%',
            padding: '12px 16px 12px 42px',
            fontSize: '0.95rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-glass)',
            color: 'var(--text-primary)',
            outline: 'none'
          }}
        />
        <Search
          size={18}
          color="var(--text-muted)"
          style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }}
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: '0.8rem'
            }}
          >
            Clear
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
        {CATEGORIES.map(cat => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              style={{
                padding: '6px 12px',
                fontSize: '0.8rem',
                fontWeight: 600,
                borderRadius: 'var(--radius-full)',
                border: isSelected ? '1px solid var(--accent-gold)' : '1px solid var(--border-color)',
                background: isSelected ? 'rgba(245, 158, 11, 0.15)' : 'var(--bg-surface)',
                color: isSelected ? 'var(--accent-gold)' : 'var(--text-secondary)',
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Results Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Showing {filteredPOIs.length} locations
        </span>
      </div>

      {/* Cards Grid */}
      {filteredPOIs.length === 0 ? (
        <div className="glass-panel" style={{ padding: '32px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            No points of interest match "{searchQuery}".
          </p>
        </div>
      ) : (
        <div className="poi-grid">
          {filteredPOIs.map(poi => {
            const area = AREAS.find(a => a.id === poi.areaId);
            const IconComponent = ICON_MAP[poi.icon] || MapPin;
            const isSelected = selectedPOI?.id === poi.id;
            const isTour = poi.id === 'field-walking-tour';

            return (
              <div
                key={poi.id}
                onClick={() => onSelectPOI(poi)}
                className="glass-panel animate-fade-in"
                style={{
                  padding: '16px',
                  cursor: 'pointer',
                  border: isSelected ? `2px solid ${area?.color || 'var(--accent-gold)'}` : '1px solid var(--border-color)',
                  background: isSelected ? 'var(--bg-surface-elevated)' : 'var(--bg-glass)',
                  transition: 'all var(--transition-fast)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                {/* Header Row */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: area?.bgColor || 'rgba(245, 158, 11, 0.15)',
                      color: area?.color || 'var(--accent-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IconComponent size={18} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.2 }}>
                        {poi.name}
                      </h3>
                      <span style={{ fontSize: '0.75rem', color: area?.color || 'var(--text-secondary)', fontWeight: 600 }}>
                        {area?.name}
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={16} color="var(--text-muted)" />
                </div>

                {/* Summary */}
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {poi.summary}
                </p>

                {/* Tags & Action */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '8px' }}>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {poi.tags.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        style={{
                          fontSize: '0.68rem',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          background: 'rgba(255, 255, 255, 0.06)',
                          color: 'var(--text-muted)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isTour ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onStartTour();
                      }}
                      style={{
                        padding: '4px 10px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        borderRadius: '99px',
                        background: 'var(--accent-gold)',
                        color: '#000000',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Sparkles size={12} />
                      Start Tour
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>
                      View Pin
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
