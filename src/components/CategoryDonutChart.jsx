import React, { useState } from 'react';

export default function CategoryDonutChart({ onViewAll }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const categories = [
    { name: 'Laptops', percentage: 35, count: 438, color: '#8b5cf6' },
    { name: 'Desktops', percentage: 20, count: 250, color: '#3b82f6' },
    { name: 'Printers', percentage: 15, count: 188, color: '#10b981' },
    { name: 'Mobiles', percentage: 10, count: 125, color: '#f59e0b' },
    { name: 'Networking', percentage: 8, count: 100, color: '#ef4444' },
    { name: 'Others', percentage: 12, count: 149, color: '#94a3b8' }
  ];

  const totalAssets = '1,250';

  // SVG Donut calculation
  const size = 190;
  const center = size / 2;
  const radius = 76;
  const innerRadius = 52;
  const strokeWidth = radius - innerRadius;
  const midRadius = (radius + innerRadius) / 2;
  const circumference = 2 * Math.PI * midRadius;

  let cumulativeAngle = -90; // Start at top

  // Create SVG arc paths for donut segments
  const segments = categories.map((cat, idx) => {
    const angle = (cat.percentage / 100) * 360;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle += angle;

    // Helper for polar to cartesian coordinates
    const polarToCartesian = (centerX, centerY, r, angleInDegrees) => {
      const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
      return {
        x: centerX + r * Math.cos(angleInRadians),
        y: centerY + r * Math.sin(angleInRadians)
      };
    };

    // Calculate arc path
    const isLargeArc = angle > 180 ? 1 : 0;
    const startOuter = polarToCartesian(center, center, radius, endAngle);
    const endOuter = polarToCartesian(center, center, radius, startAngle);
    const startInner = polarToCartesian(center, center, innerRadius, startAngle);
    const endInner = polarToCartesian(center, center, innerRadius, endAngle);

    const pathData = [
      `M ${startOuter.x} ${startOuter.y}`,
      `A ${radius} ${radius} 0 ${isLargeArc} 0 ${endOuter.x} ${endOuter.y}`,
      `L ${startInner.x} ${startInner.y}`,
      `A ${innerRadius} ${innerRadius} 0 ${isLargeArc} 1 ${endInner.x} ${endInner.y}`,
      'Z'
    ].join(' ');

    return {
      ...cat,
      pathData,
      idx
    };
  });

  return (
    <div className="category-donut-card">
      <div className="donut-header">
        <h2 className="donut-title">Assets by Category</h2>
        <button 
          className="view-all-link-btn" 
          onClick={onViewAll}
        >
          View All
        </button>
      </div>

      <div className="donut-content-layout">
        {/* SVG Donut Visual */}
        <div className="donut-chart-wrapper">
          <svg 
            viewBox={`0 0 ${size} ${size}`} 
            className="donut-svg"
          >
            {segments.map((segment) => {
              const isHovered = hoveredIndex === segment.idx;
              return (
                <path
                  key={segment.name}
                  d={segment.pathData}
                  fill={segment.color}
                  className={`donut-slice ${isHovered ? 'hovered' : ''}`}
                  onMouseEnter={() => setHoveredIndex(segment.idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{
                    transformOrigin: `${center}px ${center}px`,
                    cursor: 'pointer',
                    transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s',
                    transform: isHovered ? 'scale(1.05)' : 'scale(1)',
                    filter: isHovered ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.18))' : 'none'
                  }}
                />
              );
            })}
          </svg>

          {/* Centered Donut Summary */}
          <div className="donut-center-info">
            <span className="donut-center-number">{totalAssets}</span>
            <span className="donut-center-label">Total</span>
          </div>
        </div>

        {/* Categories Legend List */}
        <div className="donut-legend-list">
          {categories.map((cat, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <div
                key={cat.name}
                className={`category-legend-item ${isHovered ? 'highlight' : ''}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="category-label-group">
                  <span 
                    className="category-color-dot" 
                    style={{ backgroundColor: cat.color }}
                  ></span>
                  <span className="category-name">{cat.name}</span>
                </div>
                <div className="category-stats-group">
                  <span className="category-pct">{cat.percentage}%</span>
                  <span className="category-count">({cat.count})</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
