import React from 'react';
import { PageMapDiagram } from './PageMapDiagram';
import { PrintableSign } from './PrintableSign';
import { TableOfContents } from './TableOfContents';
import { Sparkles, MapPin, ArrowRight, Printer } from 'lucide-react';

export function BookPage({ page, onNavigatePage, onPrintSinglePage }) {
  if (!page) return null;

  return (
    <article className="book-page-sheet animate-fade-in">
      
      {/* Header Info */}
      <header style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '2px solid var(--border-color)',
        paddingBottom: '12px',
        marginBottom: '20px'
      }}>
        <div>
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: 'var(--accent-gold)'
          }}>
            Chapter: {page.chapter}
          </span>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'Outfit, sans-serif', marginTop: '2px' }}>
            {page.title}
          </h2>
        </div>

        <div style={{ textAlign: 'right' }}>
          <span className="no-print" style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            padding: '4px 12px',
            borderRadius: '99px',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-secondary)'
          }}>
            Page {page.pageNumber}
          </span>
          <span className="print-only" style={{ fontSize: '0.9rem', fontWeight: 700, display: 'none' }}>
            Page {page.pageNumber}
          </span>
        </div>
      </header>

      {/* Page Subtitle */}
      {page.subtitle && (
        <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.5 }}>
          {page.subtitle}
        </p>
      )}

      {/* Cover Page */}
      {page.type === 'cover' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{
            padding: '32px',
            borderRadius: '16px',
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(245, 158, 11, 0.15) 100%)',
            border: '2px solid var(--accent-gold-glow)',
            textAlign: 'center'
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '20px',
              background: 'var(--accent-gold)',
              color: '#000000',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px auto',
              boxShadow: '0 8px 24px rgba(245, 158, 11, 0.4)'
            }}>
              <Sparkles size={36} />
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Outfit, sans-serif', marginBottom: '8px' }}>
              {page.content.heading}
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: '540px', margin: '0 auto 20px auto', lineHeight: 1.6 }}>
              {page.content.intro}
            </p>
            <button
              onClick={() => onNavigatePage('contents')}
              style={{
                padding: '12px 24px',
                fontSize: '1rem',
                fontWeight: 700,
                borderRadius: '99px',
                background: 'var(--accent-gold)',
                color: '#000000',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              Open Table of Contents
              <ArrowRight size={18} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {page.content.bulletPoints.map((item, idx) => (
              <div key={idx} className="glass-panel" style={{ padding: '14px 18px', fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Table of Contents Page */}
      {page.type === 'toc' && (
        <TableOfContents onNavigatePage={onNavigatePage} />
      )}

      {/* Map Page */}
      {page.type === 'map' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
            {page.description}
          </p>

          <PageMapDiagram areaId={page.areaId} onNavigatePage={onNavigatePage} />

          {/* POI Items List on Map Page */}
          {page.poiItems && (
            <div style={{ marginTop: '12px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '12px', color: 'var(--accent-cyan)' }}>
                📍 Points of Interest on this Page Map:
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {page.poiItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-panel"
                    style={{
                      padding: '14px 16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      cursor: item.spotlightPageId ? 'pointer' : 'default',
                      borderLeft: item.spotlightPageId ? '3px solid var(--accent-gold)' : '1px solid var(--border-color)'
                    }}
                    onClick={() => item.spotlightPageId && onNavigatePage(item.spotlightPageId)}
                  >
                    <div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>
                        {item.name}
                      </h4>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {item.desc}
                      </p>
                    </div>

                    {item.spotlightPageId && (
                      <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-gold)', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        View Sign
                        <ArrowRight size={14} />
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Master Locations List */}
          {page.keyLocations && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px', marginTop: '12px' }}>
              {page.keyLocations.map((loc, idx) => (
                <div
                  key={idx}
                  onClick={() => onNavigatePage(loc.pageId)}
                  className="glass-panel"
                  style={{ padding: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                >
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>{loc.name}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{loc.text}</span>
                  </div>
                  <ArrowRight size={16} color="var(--accent-cyan)" />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Placard Sign Page */}
      {page.type === 'placard' && (
        <PrintableSign
          featureData={page.featureData}
          onPrint={onPrintSinglePage}
        />
      )}

      {/* Footer */}
      <footer style={{
        marginTop: '32px',
        paddingTop: '16px',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.8rem',
        color: 'var(--text-muted)'
      }}>
        <span>Festival Estate Guidebook</span>
        <span>Page {page.pageNumber}</span>
      </footer>

    </article>
  );
}
