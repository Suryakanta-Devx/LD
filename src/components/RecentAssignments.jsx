import React from 'react';
import { Laptop, Printer, Smartphone, Monitor, HardDrive } from 'lucide-react';

export default function RecentAssignments({ onViewAll }) {
  const assignments = [
    {
      id: 'AST-1024',
      name: 'Dell Latitude 5420',
      user: 'Rahul Kumar',
      department: 'IT Department',
      status: 'Assigned',
      date: '20 May 2024',
      iconType: 'laptop',
      imgSrc: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=120&auto=format&fit=crop&q=80'
    },
    {
      id: 'AST-1023',
      name: 'HP LaserJet Pro',
      user: 'Priya Singh',
      department: 'Admin Department',
      status: 'Assigned',
      date: '19 May 2024',
      iconType: 'printer',
      imgSrc: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=120&auto=format&fit=crop&q=80'
    },
    {
      id: 'AST-1022',
      name: 'iPhone 14',
      user: 'Amit Verma',
      department: 'Marketing',
      status: 'Assigned',
      date: '18 May 2024',
      iconType: 'phone',
      imgSrc: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=120&auto=format&fit=crop&q=80'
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
        {type === 'phone' && <Smartphone size={20} className="device-fallback-icon" />}
      </div>
    );
  };

  return (
    <div className="activity-card assignments-card">
      <div className="activity-card-header">
        <h3 className="activity-card-title">Recent Asset Assignments</h3>
        <button 
          className="view-all-link-btn" 
          onClick={onViewAll}
        >
          View All
        </button>
      </div>

      <div className="activity-list">
        {assignments.map((item) => (
          <div key={item.id} className="activity-item-row">
            {renderIcon(item.iconType, item.imgSrc)}

            <div className="item-details">
              <h4 className="item-primary-text">
                <span className="item-id">{item.id}</span>
                <span className="item-name-sep">-</span>
                <span className="item-name">{item.name}</span>
              </h4>
              <p className="item-secondary-text">
                {item.user} ({item.department})
              </p>
            </div>

            <div className="item-status-col">
              <span className="status-badge badge-assigned">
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
