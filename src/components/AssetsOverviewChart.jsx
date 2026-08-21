import React, { useState } from 'react';
import { ChevronDown, Calendar } from 'lucide-react';

export default function AssetsOverviewChart() {
  const [selectedRange, setSelectedRange] = useState('This Month');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const ranges = ['This Month', 'Last Month', 'Last 3 Months', 'This Year'];

  // Data sets for different time ranges
  const datasets = {
    'This Month': {
      labels: ['01 May', '05 May', '10 May', '15 May', '20 May', '25 May', '30 May'],
      total: [450, 560, 620, 720, 790, 880, 920],
      assigned: [300, 390, 460, 540, 610, 680, 740],
      available: [180, 210, 220, 245, 260, 280, 310],
      maintenance: [50, 55, 60, 62, 68, 72, 80]
    },
    'Last Month': {
      labels: ['01 Apr', '05 Apr', '10 Apr', '15 Apr', '20 Apr', '25 Apr', '30 Apr'],
      total: [400, 480, 530, 610, 690, 760, 820],
      assigned: [260, 320, 390, 470, 520, 590, 650],
      available: [150, 180, 190, 200, 220, 240, 270],
      maintenance: [40, 48, 50, 58, 60, 65, 70]
    },
    'Last 3 Months': {
      labels: ['Mar', 'Apr', 'May'],
      total: [680, 820, 1250],
      assigned: [450, 650, 810],
      available: [180, 270, 280],
      maintenance: [45, 70, 95]
    },
    'This Year': {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      total: [500, 620, 780, 920, 1150, 1250],
      assigned: [320, 410, 530, 660, 750, 810],
      available: [140, 170, 200, 215, 250, 280],
      maintenance: [30, 40, 50, 65, 80, 95]
    }
  };

  const currentData = datasets[selectedRange] || datasets['This Month'];
  const { labels, total, assigned, available, maintenance } = currentData;

  // Chart coordinates calculation
  const width = 640;
  const height = 260;
  const paddingLeft = 45;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 40;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;
  const maxY = 1000;
  const yTicks = [0, 200, 400, 600, 800, 1000];

  const getX = (index) => {
    if (labels.length <= 1) return paddingLeft + chartWidth / 2;
    return paddingLeft + (index / (labels.length - 1)) * chartWidth;
  };

  const getY = (val) => {
    return paddingTop + chartHeight - (val / maxY) * chartHeight;
  };

  // Helper for generating smooth cubic bezier path
  const makeSmoothPath = (dataArr) => {
    const points = dataArr.map((val, idx) => ({ x: getX(idx), y: getY(val) }));
    if (points.length === 0) return '';
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

    let path = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = i > 0 ? points[i - 1] : points[i];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = i != points.length - 2 ? points[i + 2] : p2;

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;

      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }
    return path;
  };

  const lines = [
    { name: 'Total Assets', color: '#8b5cf6', data: total },
    { name: 'Assigned Assets', color: '#3b82f6', data: assigned },
    { name: 'Available Assets', color: '#10b981', data: available },
    { name: 'Maintenance', color: '#f97316', data: maintenance }
  ];

  return (
    <div className="overview-chart-card">
      <div className="chart-header">
        <h2 className="chart-title">Assets Overview</h2>
        
        {/* Dropdown Selector */}
        <div className="range-dropdown-wrapper">
          <button 
            className="range-dropdown-btn"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span>{selectedRange}</span>
            <ChevronDown size={15} className={`chevron ${dropdownOpen ? 'rotate' : ''}`} />
          </button>

          {dropdownOpen && (
            <div className="range-dropdown-menu">
              {ranges.map((r) => (
                <button
                  key={r}
                  className={`range-option ${selectedRange === r ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedRange(r);
                    setDropdownOpen(false);
                    setHoveredIndex(null);
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* SVG Chart Container */}
      <div className="svg-chart-container">
        <svg 
          viewBox={`0 0 ${width} ${height}`} 
          className="overview-svg" 
          preserveAspectRatio="none"
        >
          <defs>
            {lines.map((l) => (
              <linearGradient key={l.name} id={`grad-${l.name.replace(/\s+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={l.color} stopOpacity="0.15" />
                <stop offset="100%" stopColor={l.color} stopOpacity="0.0" />
              </linearGradient>
            ))}
          </defs>

          {/* Horizontal Grid Lines and Y-Axis Labels */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick} className="grid-row">
                <text 
                  x={paddingLeft - 10} 
                  y={y + 4} 
                  textAnchor="end" 
                  className="y-axis-label"
                >
                  {tick}
                </text>
                <line 
                  x1={paddingLeft} 
                  y1={y} 
                  x2={width - paddingRight} 
                  y2={y} 
                  className="grid-line"
                />
              </g>
            );
          })}

          {/* Vertical Guideline for Hover */}
          {hoveredIndex !== null && (
            <line
              x1={getX(hoveredIndex)}
              y1={paddingTop}
              x2={getX(hoveredIndex)}
              y2={paddingTop + chartHeight}
              className="hover-vertical-guideline"
              strokeDasharray="4 4"
            />
          )}

          {/* Area Fills */}
          {lines.map((line) => {
            const path = makeSmoothPath(line.data);
            const firstX = getX(0);
            const lastX = getX(line.data.length - 1);
            const bottomY = getY(0);
            const areaPath = `${path} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
            return (
              <path
                key={`area-${line.name}`}
                d={areaPath}
                fill={`url(#grad-${line.name.replace(/\s+/g, '')})`}
              />
            );
          })}

          {/* Lines */}
          {lines.map((line) => (
            <path
              key={line.name}
              d={makeSmoothPath(line.data)}
              fill="none"
              stroke={line.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="chart-line-path"
            />
          ))}

          {/* Circular Data Nodes */}
          {lines.map((line) =>
            line.data.map((val, idx) => {
              const cx = getX(idx);
              const cy = getY(val);
              const isHovered = hoveredIndex === idx;
              return (
                <g key={`${line.name}-${idx}`} className="node-group">
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHovered ? 6 : 4}
                    fill="#ffffff"
                    stroke={line.color}
                    strokeWidth={isHovered ? 3 : 2}
                    className="data-node"
                  />
                  {/* Invisible enlarged hit area for hover */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={18}
                    fill="transparent"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    style={{ cursor: 'pointer' }}
                  />
                </g>
              );
            })
          )}

          {/* X-Axis Labels */}
          {labels.map((label, idx) => {
            const x = getX(idx);
            const isHovered = hoveredIndex === idx;
            return (
              <text
                key={label}
                x={x}
                y={height - 10}
                textAnchor="middle"
                className={`x-axis-label ${isHovered ? 'highlight' : ''}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ cursor: 'pointer' }}
              >
                {label}
              </text>
            );
          })}
        </svg>

        {/* Floating Tooltip */}
        {hoveredIndex !== null && (
          <div 
            className="chart-tooltip"
            style={{
              left: `${(getX(hoveredIndex) / width) * 100}%`
            }}
          >
            <div className="tooltip-header">{labels[hoveredIndex]}</div>
            <div className="tooltip-row">
              <span className="tooltip-dot purple"></span>
              <span className="tooltip-name">Total:</span>
              <span className="tooltip-val">{total[hoveredIndex]}</span>
            </div>
            <div className="tooltip-row">
              <span className="tooltip-dot blue"></span>
              <span className="tooltip-name">Assigned:</span>
              <span className="tooltip-val">{assigned[hoveredIndex]}</span>
            </div>
            <div className="tooltip-row">
              <span className="tooltip-dot green"></span>
              <span className="tooltip-name">Available:</span>
              <span className="tooltip-val">{available[hoveredIndex]}</span>
            </div>
            <div className="tooltip-row">
              <span className="tooltip-dot orange"></span>
              <span className="tooltip-name">Maintenance:</span>
              <span className="tooltip-val">{maintenance[hoveredIndex]}</span>
            </div>
          </div>
        )}
      </div>

      {/* Chart Legend */}
      <div className="chart-legend">
        {lines.map((l) => (
          <div key={l.name} className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: l.color }}></span>
            <span className="legend-label">{l.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
