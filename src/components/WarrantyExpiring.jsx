import React from 'react';
import { Laptop, Monitor } from 'lucide-react';

export default function WarrantyExpiring({ onViewAll }) {
  const warranties = [
    {
      id: 'AST-1010',
      name: 'MacBook Air',
      details: 'Warranty ends in 15 days',
      badge: '15 Days',
      severity: 'urgent', // red
      iconType: 'laptop',
      imgSrc: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=120&auto=format&fit=crop&q=80'
    },
    {
      id: 'AST-1005',
      name: 'Dell Monitor',
      details: 'Warranty ends in 22 days',
      badge: '22 Days',
      severity: 'moderate', // amber
      iconType: 'monitor',
      imgSrc: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=120&auto=format&fit=crop&q=80'
    },
    {
      id: 'AST-0990',
      name: 'Lenovo ThinkPad',
      details: 'Warranty ends in 30 days',
      badge: '30 Days',
      severity: 'moderate', // amber
      iconType: 'laptop',
      imgSrc: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=120&auto=format&fit=crop&q=80'
    }
  ];

  const renderIcon = (type, fallbackImg) => {
    return (
      <div className="device-thumbnail-box">
        <img 
          src={fallbackImg} 
          alt="Device" 
          className="device-thumbnail-img"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        {type === 'laptop' && <Laptop size={20} className="device-fallback-icon" />}
        {type === 'monitor' && <Monitor size={20} className="device-fallback-icon" />}
      </div>
    );
  };

  return (
    <div className="activity-card warranty-card">
      <div className="activity-card-header">
        <h3 className="activity-card-title">Warranty Expiring Soon</h3>
        <button 
          className="view-all-link-btn" 
          onClick={onViewAll}
        >
          View All
        </button>
      </div>

      <div className="activity-list">
        {warranties.map((item) => (
          <div key={item.id} className="activity-item-row">
            {renderIcon(item.iconType, item.imgSrc)}

            <div className="item-details">
              <h4 className="item-primary-text">
                <span className="item-id">{item.id}</span>
                <span className="item-name-sep">-</span>
                <span className="item-name">{item.name}</span>
              </h4>
              <p className="item-secondary-text warranty-text">
                {item.details}
              </p>
            </div>

            <div className="item-status-col single-badge-col">
              <span className={`status-badge badge-warranty-${item.severity}`}>
                {item.badge}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
