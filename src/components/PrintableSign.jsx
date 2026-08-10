import React from 'react';
import { Printer, QrCode } from 'lucide-react';

export function PrintableSign({ featureData, onPrint }) {
  if (!featureData) return null;

  return (
    <div className="printable-placard-card">
      
      {/* Printable Placard Header */}
      <div style={{
        padding: '24px',
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        color: '#ffffff',
        borderRadius: '12px 12px 0 0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }} className="placard-header-bg">
        <div>
          <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#f59e0b', fontWeight: 700 }}>
            {featureData.location}
          </span>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '4px', fontFamily: 'Outfit, sans-serif' }}>
            {featureData.signTitle}
          </h2>
        </div>

        <button
          onClick={onPrint}
          className="no-print"
          style={{
            padding: '10px 18px',
            borderRadius: '99px',
            background: 'var(--accent-gold)',
            color: '#000000',
            border: 'none',
            fontSize: '0.88rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)'
          }}
        >
          <Printer size={18} />
          Print Sign / Placard
        </button>
      </div>

      {/* Placard Body */}
      <div style={{ padding: '28px', background: 'var(--bg-surface)', border: '2px solid var(--border-color)', borderRadius: '0 0 12px 12px' }}>
        
        <p style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '24px', lineHeight: 1.5 }}>
          {featureData.summary}
        </p>

        {/* Details list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
          {featureData.details.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: '14px 18px',
                borderRadius: '8px',
                background: 'var(--bg-glass)',
                border: '1px solid var(--border-color)',
                fontSize: '1rem',
                color: 'var(--text-primary)',
                lineHeight: 1.5
              }}
            >
              {item}
            </div>
          ))}
        </div>

        {/* Footer with QR Code & Link */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '20px',
          borderTop: '2px dashed var(--border-color)',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, display: 'block' }}>
              SCAN QR CODE FOR DIGITAL GUIDEBOOK PAGE:
            </span>
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
              {featureData.qrCodeUrl}
            </span>
          </div>

          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '8px',
            background: '#ffffff',
            padding: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '2px solid #000000'
          }}>
            {/* Visual SVG QR Code placeholder */}
            <QrCode size={68} color="#000000" />
          </div>
        </div>

      </div>

    </div>
  );
}
