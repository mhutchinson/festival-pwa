import React from 'react';
import { AREAS, POINTS_OF_INTEREST } from '../data/poiData';

export function AreaTabs({ selectedArea, onSelectArea }) {
  return (
    <div style={{
      display: 'flex',
      gap: '8px',
      overflowX: 'auto',
      paddingBottom: '6px',
      scrollbarWidth: 'none'
    }}>
      {AREAS.map(area => {
        const isSelected = selectedArea === area.id;
        const poiCount = area.id === 'all' 
          ? POINTS_OF_INTEREST.length 
          : POINTS_OF_INTEREST.filter(p => p.areaId === area.id).length;

        return (
          <button
            key={area.id}
            onClick={() => onSelectArea(area.id)}
            style={{
              padding: '8px 16px',
              fontSize: '0.85rem',
              fontWeight: 600,
              borderRadius: 'var(--radius-full)',
              border: isSelected ? `2px solid ${area.color}` : '1px solid var(--border-color)',
              background: isSelected ? area.bgColor : 'var(--bg-glass)',
              color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all var(--transition-fast)'
            }}
          >
            <span>{area.name}</span>
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '2px 7px',
              borderRadius: '99px',
              background: isSelected ? area.color : 'rgba(255, 255, 255, 0.1)',
              color: isSelected ? '#ffffff' : 'var(--text-muted)'
            }}>
              {poiCount}
            </span>
          </button>
        );
      })}
    </div>
  );
}
