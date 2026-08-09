import React, { useState } from 'react';
import { WALKING_TOUR_STEPS, POINTS_OF_INTEREST } from '../data/poiData';
import { X, ChevronRight, ChevronLeft, Compass, CheckCircle2, Lightbulb } from 'lucide-react';

export function WalkingTourModal({ isOpen, onClose, onSelectPOI }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  if (!isOpen) return null;

  const currentStep = WALKING_TOUR_STEPS[currentStepIndex];
  const targetPOI = POINTS_OF_INTEREST.find(p => p.id === currentStep.poiId);

  const handleNext = () => {
    if (currentStepIndex < WALKING_TOUR_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content animate-fade-in" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Compass size={22} color="var(--accent-gold)" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
              Field Walking Tour
            </h3>
          </div>
          <button
            onClick={onClose}
            className="glass-pill"
            style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Progress Bar */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
          {WALKING_TOUR_STEPS.map((step, idx) => (
            <div
              key={idx}
              style={{
                flex: 1,
                height: '6px',
                borderRadius: '99px',
                background: idx <= currentStepIndex ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.1)',
                transition: 'background 0.3s ease'
              }}
            />
          ))}
        </div>

        {/* Step Card */}
        <div className="glass-panel" style={{ padding: '20px', marginBottom: '20px', border: '1px solid var(--accent-gold-glow)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-gold)', textTransform: 'uppercase' }}>
              Stop {currentStep.step} of {WALKING_TOUR_STEPS.length}
            </span>
            {targetPOI && (
              <button
                onClick={() => {
                  onSelectPOI(targetPOI);
                  onClose();
                }}
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--accent-cyan)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 600,
                  textDecoration: 'underline'
                }}
              >
                Highlight on Map
              </button>
            )}
          </div>

          <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '10px' }}>
            {currentStep.title}
          </h4>

          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '14px' }}>
            {currentStep.text}
          </p>

          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            padding: '10px 12px',
            borderRadius: '8px',
            background: 'rgba(245, 158, 11, 0.1)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            fontSize: '0.82rem',
            color: 'var(--accent-gold)'
          }}>
            <Lightbulb size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span><strong>Pro Tip:</strong> {currentStep.tip}</span>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            style={{
              padding: '10px 16px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-glass)',
              color: currentStepIndex === 0 ? 'var(--text-muted)' : 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              cursor: currentStepIndex === 0 ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.85rem',
              fontWeight: 600
            }}
          >
            <ChevronLeft size={18} />
            Previous
          </button>

          {currentStepIndex < WALKING_TOUR_STEPS.length - 1 ? (
            <button
              onClick={handleNext}
              style={{
                flex: 1,
                padding: '10px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent-gold)',
                color: '#000000',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontSize: '0.85rem',
                fontWeight: 700
              }}
            >
              Next Stop
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: '10px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--accent-green)',
                color: '#ffffff',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                fontSize: '0.85rem',
                fontWeight: 700
              }}
            >
              <CheckCircle2 size={18} />
              Complete Tour!
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
