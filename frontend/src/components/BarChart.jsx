import React from 'react';

/**
 * Animated horizontal bar chart for age distribution.
 * data: [{ label, value }]
 */
export default function BarChart({ data, max, colorFrom = '#6366f1', colorTo = '#a855f7' }) {
  const peak = max || Math.max(1, ...data.map((d) => d.value));

  if (data.every((d) => d.value === 0)) {
    return (
      <div className="text-center py-5 text-muted">
        <span className="stat-icon">📈</span>
        <p className="mb-0 mt-2 small">No data yet.</p>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column gap-3">
      {data.map((d, i) => (
        <div key={d.label} className="bar-row">
          <div className="d-flex justify-content-between mb-1">
            <span className="fw-semibold small">{d.label}</span>
            <span className="text-muted small">{d.value}</span>
          </div>
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{
                width: `${(d.value / peak) * 100}%`,
                background: `linear-gradient(90deg, ${colorFrom}, ${colorTo})`,
                animationDelay: `${i * 0.08}s`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
