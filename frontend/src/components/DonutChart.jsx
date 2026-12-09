import React from 'react';

/**
 * Pure-SVG animated donut chart for department distribution.
 * data: [{ label, value, color }]
 */
export default function DonutChart({ data, size = 200, thickness = 26 }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offsetAccum = 0;

  if (total === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <span className="stat-icon">📊</span>
        <p className="mb-0 mt-2 small">No data yet — add students to see the chart.</p>
      </div>
    );
  }

  return (
    <div className="d-flex align-items-center gap-4 flex-wrap justify-content-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="donut">
        <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
          {data.map((d, i) => {
            const fraction = d.value / total;
            const dash = fraction * circumference;
            const el = (
              <circle
                key={d.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={d.color}
                strokeWidth={thickness}
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-offsetAccum}
                strokeLinecap="butt"
                style={{ animation: `donutIn 0.9s cubic-bezier(0.22,1,0.36,1) ${i * 0.1}s both` }}
              />
            );
            offsetAccum += dash;
            return el;
          })}
        </g>
        <text
          x="50%"
          y="47%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="donut-total"
        >
          {total}
        </text>
        <text
          x="50%"
          y="60%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="donut-total-label"
        >
          Students
        </text>
      </svg>

      <ul className="list-unstyled mb-0 donut-legend">
        {data.map((d) => (
          <li key={d.label} className="d-flex align-items-center gap-2 mb-2">
            <span className="legend-dot" style={{ background: d.color }} />
            <span className="fw-semibold">{d.label}</span>
            <span className="text-muted ms-auto">
              {d.value} <small>({Math.round((d.value / total) * 100)}%)</small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
