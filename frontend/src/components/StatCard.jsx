import React from 'react';

/**
 * Premium stat card with gradient icon, animated counter and trend line.
 * variant: 'indigo' | 'purple' | 'teal' | 'amber'
 */
const VARIANTS = {
  indigo: { icon: 'linear-gradient(135deg, #6366f1, #4f46e5)', glow: 'rgba(99,102,241,0.4)' },
  purple: { icon: 'linear-gradient(135deg, #a855f7, #7c3aed)', glow: 'rgba(168,85,247,0.4)' },
  teal:   { icon: 'linear-gradient(135deg, #14b8a6, #0d9488)',   glow: 'rgba(20,184,166,0.4)' },
  amber:  { icon: 'linear-gradient(135deg, #f59e0b, #d97706)',  glow: 'rgba(245,158,11,0.4)' },
};

export default function StatCard({ icon, label, value, sub, variant = 'indigo', delay = 0 }) {
  const v = VARIANTS[variant] || VARIANTS.indigo;

  return (
    <div className="col-md-6 col-xl-3" style={{ animationDelay: `${delay}s` }}>
      <div className="card h-100 stat-card p-4 position-relative overflow-hidden">
        <div
          className="stat-glow"
          style={{ background: `radial-gradient(circle, ${v.glow}, transparent 70%)` }}
          aria-hidden="true"
        />
        <div className="d-flex align-items-start justify-content-between">
          <div>
            <span className="stat-icon-sq" style={{ background: v.icon }}>{icon}</span>
          </div>
        </div>
        <div className="mt-3">{value}</div>
        <p className="text-muted mb-1 mt-2 fw-semibold">{label}</p>
        {sub && <p className="text-muted small mb-0">{sub}</p>}
      </div>
    </div>
  );
}
