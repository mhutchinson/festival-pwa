import React from 'react';
import { Sparkles, Download, Sun, Moon, Wifi, WifiOff } from 'lucide-react';

export function Header({ isOffline, theme, setTheme, onOpenInstallModal, onStartTour }) {
  return (
    <header className="app-header">
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        
        {/* Title & Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            boxShadow: '0 4px 12px rgba(139, 92, 246, 0.4)'
          }}>
            <Sparkles size={24} />
          </div>
          <div>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 700, lineHeight: 1.2 }}>
              Festival & Estate Map
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                House, Garden, Village Hall & Fields
              </span>
              <span style={{
                fontSize: '0.65rem',
                fontWeight: 600,
                padding: '2px 6px',
                borderRadius: '99px',
                background: isOffline ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
                color: isOffline ? 'var(--accent-red)' : 'var(--accent-green)',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                {isOffline ? <WifiOff size={10} /> : <Wifi size={10} />}
                {isOffline ? 'Offline Mode' : 'PWA Ready'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          
          <button
            onClick={onStartTour}
            className="glass-pill"
            style={{
              padding: '8px 14px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              border: '1px solid var(--accent-gold-glow)',
              background: 'rgba(245, 158, 11, 0.15)'
            }}
          >
            <Sparkles size={16} color="var(--accent-gold)" />
            <span>Field Tour</span>
          </button>

          <button
            onClick={onOpenInstallModal}
            className="glass-pill"
            style={{
              padding: '8px 14px',
              fontSize: '0.85rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
            title="Install as native app on home screen"
          >
            <Download size={16} color="var(--accent-cyan)" />
            <span style={{ display: 'var(--install-btn-text-display, inline)' }}>Install App</span>
          </button>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="glass-pill"
            style={{
              width: '38px',
              height: '38px',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-primary)'
            }}
            title={theme === 'dark' ? 'Switch to Light Day Mode' : 'Switch to Dark Festival Mode'}
          >
            {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#8b5cf6" />}
          </button>

        </div>

      </div>
    </header>
  );
}
