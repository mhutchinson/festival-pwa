import React from 'react';
import { Bath, Flame, Utensils, Car, Compass } from 'lucide-react';

export function QuickFindBar({ onQuickFind, onStartTour }) {
  const quickItems = [
    { label: 'Toilets', category: 'amenity', icon: Bath, color: '#ec4899' },
    { label: 'Fire Pit', poiId: 'field-firepit', icon: Flame, color: '#f59e0b' },
    { label: 'Kitchen', poiId: 'house-kitchen', icon: Utensils, color: '#ef4444' },
    { label: 'Parking', category: 'parking', icon: Car, color: '#3b82f6' },
    { label: 'Walking Tour', isTour: true, icon: Compass, color: '#10b981' }
  ];

  return (
    <div className="bottom-floating-bar glass-panel" style={{
      padding: '8px 12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-around',
      borderRadius: 'var(--radius-full)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
      border: '1px solid var(--border-glow)'
    }}>
      {quickItems.map((item, idx) => {
        const Icon = item.icon;
        return (
          <button
            key={idx}
            onClick={() => {
              if (item.isTour) {
                onStartTour();
              } else if (item.poiId) {
                onQuickFind({ poiId: item.poiId });
              } else if (item.category) {
                onQuickFind({ category: item.category });
              }
            }}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              padding: '4px 8px'
            }}
          >
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: `${item.color}22`,
              color: item.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Icon size={16} />
            </div>
            <span style={{ fontSize: '0.68rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
