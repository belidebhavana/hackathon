import React, { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImg,
  afterImg,
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  modeInitial = 'slider',
}) {
  const [split, setSplit] = useState(50);
  const [mode, setMode] = useState(modeInitial);

  return (
    <div className="stack-sm">
      <div className="row-between" style={{ fontSize: 12 }}>
        <span style={{ color: 'var(--ink-500)', fontWeight: 600 }}>
          Before &amp; After Verification
        </span>
        <div className="lang-switcher" style={{ padding: 2 }}>
          {[
            { id: 'slider', label: 'Slider' },
            { id: 'side', label: 'Side by side' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`lang-btn ${mode === opt.id ? 'active' : ''}`}
              onClick={() => setMode(opt.id)}
              style={{ fontSize: 11, padding: '3px 8px' }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {mode === 'slider' ? (
        <div className="ba-slider">
          <img src={beforeImg} alt="Before cleanup" />
          <div
            className="ba-after-clip"
            style={{ clipPath: `inset(0 0 0 ${split}%)` }}
          >
            <img src={afterImg} alt="After cleanup" />
          </div>
          <span className="ba-tag left">{beforeLabel}</span>
          <span className="ba-tag right">{afterLabel}</span>
          <div className="ba-handle-line" style={{ left: `${split}%` }} />
          <div className="ba-handle-knob" style={{ left: `${split}%` }}>
            <MoveHorizontal size={15} />
          </div>
          <input
            type="range"
            min="5"
            max="95"
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            className="ba-range"
            aria-label="Slide to compare before and after cleanup photos"
          />
        </div>
      ) : (
        <div className="grid-2" style={{ gap: 10 }}>
          <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)', aspectRatio: '4 / 3' }}>
            <img src={beforeImg} alt="Before cleanup" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <span className="ba-tag left">{beforeLabel}</span>
          </div>
          <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border)', aspectRatio: '4 / 3' }}>
            <img src={afterImg} alt="After cleanup" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <span className="ba-tag right">{afterLabel}</span>
          </div>
        </div>
      )}
    </div>
  );
}
