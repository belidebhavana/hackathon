import React from 'react';
import { getPriorityMeta } from '../utils/priority';

export default function PriorityBreakdown({ result, compact = false }) {
  if (!result) return null;
  const meta = getPriorityMeta(result.level);

  return (
    <div className="stack-sm">
      <div className="row-between">
        <span style={{ fontSize: compact ? 12.5 : 13.5, fontWeight: 600, color: 'var(--ink-700)' }}>
          Computed Urgency Score
        </span>
        <div className="row" style={{ gap: 8 }}>
          <span className={`badge ${meta.badgeClass}`}>{meta.label}</span>
          <span className={`score-pill ${meta.scoreClass}`}>{result.total}/100</span>
        </div>
      </div>
      <div className="stack-sm" style={{ gap: 7 }}>
        {result.breakdown.map((item) => {
          const pct = Math.min(100, Math.round((item.points / item.max) * 100));
          return (
            <div key={item.key}>
              <div className="row-between" style={{ fontSize: 12, marginBottom: 3 }}>
                <span style={{ color: 'var(--ink-700)' }}>{item.label}</span>
                <span style={{ color: 'var(--ink-900)', fontWeight: 600 }}>
                  +{item.points} / {item.max}
                </span>
              </div>
              <div className="progress-track" style={{ height: 6 }}>
                <div
                  className={`progress-fill ${result.level === 'critical' ? 'critical' : result.level === 'high' ? 'amber' : ''}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
