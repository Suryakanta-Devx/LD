import React from 'react';
import { 
  Box, 
  CheckCircle2, 
  User, 
  Wrench, 
  Trash2, 
  TrendingUp, 
  TrendingDown 
} from 'lucide-react';

export default function StatCards({ onCardClick }) {
  const cards = [
    {
      id: 'total',
      title: 'Total Assets',
      value: '1,250',
      subtitle: 'All Assets',
      trend: '12% from last month',
      isPositive: true,
      icon: Box,
      colorClass: 'purple-card',
      iconBg: '#8b5cf6',
      cardBorder: '#f3e8ff'
    },
    {
      id: 'available',
      title: 'Available Assets',
      value: '280',
      subtitle: 'Ready to Assign',
      trend: '8% from last month',
      isPositive: true,
      icon: CheckCircle2,
      colorClass: 'green-card',
      iconBg: '#10b981',
      cardBorder: '#d1fae5'
    },
    {
      id: 'assigned',
      title: 'Assigned Assets',
      value: '810',
      subtitle: 'Currently Assigned',
      trend: '15% from last month',
      isPositive: true,
      icon: User,
      colorClass: 'blue-card',
      iconBg: '#3b82f6',
      cardBorder: '#dbeafe'
    },
    {
      id: 'maintenance',
      title: 'Under Maintenance',
      value: '95',
      subtitle: 'Under Repair',
      trend: '5% from last month',
      isPositive: false,
      icon: Wrench,
      colorClass: 'orange-card',
      iconBg: '#f59e0b',
      cardBorder: '#fef3c7'
    },
    {
      id: 'disposed',
      title: 'Disposed Assets',
      value: '65',
      subtitle: 'Total Disposed',
      trend: '3% from last month',
      isPositive: true,
      icon: Trash2,
      colorClass: 'red-card',
      iconBg: '#ef4444',
      cardBorder: '#fee2e2'
    }
  ];

  return (
    <div className="stat-cards-grid">
      {cards.map((card) => {
        const Icon = card.icon;
        const TrendIcon = card.isPositive ? TrendingUp : TrendingDown;
        return (
          <div 
            key={card.id} 
            className={`stat-card ${card.colorClass}`}
            onClick={() => onCardClick && onCardClick(card.id)}
            role="button"
            tabIndex={0}
          >
            <div className="stat-card-top">
              <div 
                className="stat-icon-wrapper" 
                style={{ backgroundColor: card.iconBg }}
              >
                <Icon size={24} color="#ffffff" strokeWidth={2.2} />
              </div>
              <div className="stat-info">
                <span className="stat-title">{card.title}</span>
                <span className="stat-value">{card.value}</span>
                <span className="stat-subtitle">{card.subtitle}</span>
              </div>
            </div>

            <div className="stat-card-footer">
              <div className={`trend-indicator ${card.isPositive ? 'positive' : 'negative'}`}>
                <TrendIcon size={14} className="trend-arrow" />
                <span className="trend-text">{card.trend}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
