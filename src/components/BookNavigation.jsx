import React from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Printer, Sun, Moon } from 'lucide-react';

export function BookNavigation({
  currentPageNumber,
  totalPages,
  onPrevPage,
  onNextPage,
  onGoToTOC,
  onPrintBooklet,
  theme,
  setTheme
}) {
  return (
    <div className="no-print" style={{
      position: 'sticky',
      bottom: '16px',
      zIndex: 35,
      margin: '0 auto',
      width: 'calc(100% - 32px)',
      maxWidth: '680px'
    }}>
      <div className="glass-panel" style={{
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: 'var(--radius-full)',
        boxShadow: 'var(--shadow-lg)',
        border: '1px solid var(--border-glow)'
      }}>
        
        {/* Previous Page Button */}
        <button
          onClick={onPrevPage}
          disabled={currentPageNumber <= 1}
          style={{
            padding: '8px 14px',
            fontSize: '0.85rem',
            fontWeight: 700,
            borderRadius: '99px',
            background: currentPageNumber <= 1 ? 'transparent' : 'var(--bg-surface-elevated)',
            color: currentPageNumber <= 1 ? 'var(--text-muted)' : 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            cursor: currentPageNumber <= 1 ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}
        >
          <ChevronLeft size={18} />
          <span>Prev</span>
        </button>

        {/* Table of Contents & Page Counter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={onGoToTOC}
            style={{
              padding: '6px 12px',
              fontSize: '0.8rem',
              fontWeight: 700,
              borderRadius: '99px',
              background: 'rgba(245, 158, 11, 0.15)',
              color: 'var(--accent-gold)',
              border: '1px solid var(--accent-gold-glow)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <BookOpen size={14} />
            <span>Contents</span>
          </button>
          
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            {currentPageNumber} / {totalPages}
          </span>
        </div>

        {/* Print Booklet & Theme Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            onClick={onPrintBooklet}
            className="glass-pill"
            style={{
              padding: '8px 12px',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
            title="Print Full Booklet to A4 Paper"
          >
            <Printer size={14} />
            <span style={{ display: 'var(--print-text-display, inline)' }}>Print</span>
          </button>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="glass-pill"
            style={{
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-primary)',
              border: 'none'
            }}
            title="Toggle Day/Night Theme"
          >
            {theme === 'dark' ? <Sun size={16} color="#f59e0b" /> : <Moon size={16} color="#8b5cf6" />}
          </button>

          {/* Next Page Button */}
          <button
            onClick={onNextPage}
            disabled={currentPageNumber >= totalPages}
            style={{
              padding: '8px 14px',
              fontSize: '0.85rem',
              fontWeight: 700,
              borderRadius: '99px',
              background: currentPageNumber >= totalPages ? 'transparent' : 'var(--accent-gold)',
              color: currentPageNumber >= totalPages ? 'var(--text-muted)' : '#000000',
              border: 'none',
              cursor: currentPageNumber >= totalPages ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <span>Next</span>
            <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </div>
  );
}
