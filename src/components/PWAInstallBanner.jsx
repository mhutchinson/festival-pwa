import React from 'react';
import { X, Smartphone, Share, PlusSquare, CheckCircle, WifiOff, Download } from 'lucide-react';

export function PWAInstallBanner({ isOpen, onClose, deferredPrompt, onTriggerInstall }) {
  if (!isOpen) return null;

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={e => e.stopPropagation()}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'rgba(6, 182, 212, 0.15)',
              color: 'var(--accent-cyan)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Smartphone size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                Install as Mobile App
              </h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                No App Store or Play Store download required!
              </span>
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

        {/* Benefits list */}
        <div className="glass-panel" style={{ padding: '16px', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
            <CheckCircle size={16} color="var(--accent-green)" />
            <span><strong>Instant Access:</strong> App icon right on your home screen.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
            <WifiOff size={16} color="var(--accent-cyan)" />
            <span><strong>100% Offline:</strong> Works seamlessly even in low-signal fields.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-primary)' }}>
            <Smartphone size={16} color="var(--accent-neon)" />
            <span><strong>Native Feel:</strong> Full screen view with zero browser address bars.</span>
          </div>
        </div>

        {/* iOS vs Android / Browser Instructions */}
        {isIOS ? (
          <div style={{ background: 'var(--bg-glass)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: '20px' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-gold)', marginBottom: '10px' }}>
              How to Install on iPhone / iPad (Safari):
            </h4>
            <ol style={{ paddingLeft: '20px', fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li>Tap the <strong>Share button</strong> <Share size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> at the bottom of Safari.</li>
              <li>Scroll down and tap <strong>Add to Home Screen</strong> <PlusSquare size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />.</li>
              <li>Tap <strong>Add</strong> in the top-right corner. Done!</li>
            </ol>
          </div>
        ) : deferredPrompt ? (
          <div style={{ marginBottom: '20px' }}>
            <button
              onClick={onTriggerInstall}
              style={{
                width: '100%',
                padding: '14px',
                fontSize: '1rem',
                fontWeight: 700,
                borderRadius: 'var(--radius-md)',
                background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 16px rgba(6, 182, 212, 0.4)'
              }}
            >
              <Download size={20} />
              Tap to Install Festival App
            </button>
          </div>
        ) : (
          <div style={{ background: 'var(--bg-glass)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: '20px' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '8px' }}>
              How to Install on Chrome / Android:
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Tap the browser menu (<strong>⋮</strong> three dots) and select <strong>"Add to Home screen"</strong> or <strong>"Install App"</strong>.
            </p>
          </div>
        )}

        <button
          onClick={onClose}
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '0.85rem',
            fontWeight: 600,
            borderRadius: 'var(--radius-md)',
            background: 'transparent',
            color: 'var(--text-secondary)',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Got it, close modal
        </button>

      </div>
    </div>
  );
}
