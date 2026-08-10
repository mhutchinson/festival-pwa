import React from 'react';
import { GUIDEBOOK_PAGES } from '../data/guidebookData';
import { BookOpen, MapPin, Compass, ArrowRight, FileText } from 'lucide-react';

export function TableOfContents({ onNavigatePage }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      <div style={{ padding: '20px', borderRadius: '12px', background: 'var(--bg-glass)', border: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '8px', color: 'var(--accent-gold)' }}>
          📖 Guidebook Table of Contents
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Click any page entry below to open that map or spotlight guide directly. Every page number in this digital version corresponds to the physical printed booklet pages.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {GUIDEBOOK_PAGES.map((page) => {
          const isMap = page.type === 'map';
          const isPlacard = page.type === 'placard';

          return (
            <div
              key={page.id}
              onClick={() => onNavigatePage(page.id)}
              className="glass-panel"
              style={{
                padding: '16px 20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                transition: 'all var(--transition-fast)',
                borderLeft: isMap ? '4px solid var(--accent-cyan)' : isPlacard ? '4px solid var(--accent-gold)' : '4px solid var(--accent-neon)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'var(--bg-surface-elevated)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  color: 'var(--text-primary)',
                  flexShrink: 0
                }}>
                  {page.pageNumber}
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)', fontWeight: 700 }}>
                      {page.chapter}
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '2px 0' }}>
                    {page.title}
                  </h4>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {page.subtitle}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                  Page {page.pageNumber}
                </span>
                <ArrowRight size={16} color="var(--text-muted)" />
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
