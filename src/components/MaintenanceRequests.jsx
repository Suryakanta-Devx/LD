import React from 'react';
import { Laptop, Printer, Router, AlertCircle } from 'lucide-react';

export default function MaintenanceRequests({ onViewAll }) {
  const requests = [
    {
      id: 'AST-1001',
      name: 'Dell Inspiron 15',
      issue: 'Screen flickering issue',
      status: 'In Progress',
      statusCode: 'in_progress',
      date: '20 May 2024',
      iconType: 'laptop',
      imgSrc: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=120&auto=format&fit=crop&q=80'
    },
    {
      id: 'AST-0998',
      name: 'HP Printer',
      issue: 'Paper jam issue',
      status: 'Pending',
      statusCode: 'pending',
      date: '19 May 2024',
      iconType: 'printer',
      imgSrc: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=120&auto=format&fit=crop&q=80'
    },
    {
      id: 'AST-0995',
      name: 'Router',
      issue: 'Network connectivity issue',
      status: 'In Progress',
      statusCode: 'in_progress',
      date: '18 May 2024',
      iconType: 'router',
      imgSrc: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=120&auto=format&fit=crop&q=80'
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
        {type === 'printer' && <Printer size={20} className="device-fallback-icon" />}
        {type === 'router' && <Router size={20} className="device-fallback-icon" />}
      </div>
    );
  };

  return (
    <div className="activity-card maintenance-card">
      <div className="activity-card-header">
        <h3 className="activity-card-title">Maintenance Requests</h3>
        <button 
          className="view-all-link-btn" 
          onClick={onViewAll}
        >
          View All
        </button>
      </div>

      <div className="activity-list">
        {requests.map((item) => (
          <div key={item.id} className="activity-item-row">
            {renderIcon(item.iconType, item.imgSrc)}

            <div className="item-details">
              <h4 className="item-primary-text">
                <span className="item-id">{item.id}</span>
                <span className="item-name-sep">-</span>
                <span className="item-name">{item.name}</span>
              </h4>
              <p className="item-secondary-text issue-text">
                {item.issue}
              </p>
            </div>

            <div className="item-status-col">
              <span className={`status-badge badge-${item.statusCode}`}>
                {item.status}
              </span>
              <span className="item-date">{item.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
