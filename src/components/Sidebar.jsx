import React from 'react';
import {
  LayoutDashboard,
  Boxes,
  FolderTree,
  Users,
  Building2,
  MapPin,
  ArrowRightLeft,
  Clock,
  Wrench,
  RotateCcw,
  Trash2,
  BarChart3,
  UserCheck,
  Settings,
  Box,
  X
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, mobileOpen, setMobileOpen }) {
  const navSections = [
    {
      title: null,
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }
      ]
    },
    {
      title: 'MAIN',
      items: [
        { id: 'assets', label: 'Assets', icon: Boxes },
        { id: 'categories', label: 'Categories', icon: FolderTree },
        { id: 'employees', label: 'Employees', icon: Users },
        { id: 'vendors', label: 'Vendors', icon: Building2 },
        { id: 'locations', label: 'Locations', icon: MapPin }
      ]
    },
    {
      title: 'OPERATIONS',
      items: [
        { id: 'assignment', label: 'Asset Assignment', icon: ArrowRightLeft },
        { id: 'requests', label: 'Asset Requests', icon: Clock },
        { id: 'maintenance', label: 'Maintenance', icon: Wrench },
        { id: 'returns', label: 'Asset Returns', icon: RotateCcw },
        { id: 'disposals', label: 'Disposals', icon: Trash2 }
      ]
    },
    {
      title: 'REPORTS',
      items: [
        { id: 'reports', label: 'Reports', icon: BarChart3 }
      ]
    },
    {
      title: 'SETTINGS',
      items: [
        { id: 'users_roles', label: 'Users & Roles', icon: UserCheck },
        { id: 'settings', label: 'Settings', icon: Settings }
      ]
    }
  ];

  return (
    <>
      {mobileOpen && (
        <div 
          className="sidebar-backdrop" 
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        {/* Brand Header */}
        <div className="sidebar-header">
          <div className="brand-logo-container">
            <div className="brand-icon-box">
              <Box className="brand-icon" size={22} />
            </div>
            <div className="brand-text">
              <span className="brand-title">Asset Management</span>
              <span className="brand-subtitle">System</span>
            </div>
          </div>
          {mobileOpen && (
            <button 
              className="close-sidebar-btn" 
              onClick={() => setMobileOpen(false)}
              aria-label="Close Sidebar"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Navigation List */}
        <nav className="sidebar-nav">
          {navSections.map((section, idx) => (
            <div key={idx} className="nav-section">
              {section.title && (
                <div className="nav-section-header">{section.title}</div>
              )}
              <ul className="nav-list">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <li key={item.id} className="nav-item">
                      <button
                        className={`nav-button ${isActive ? 'active' : ''}`}
                        onClick={() => {
                          setActiveTab(item.id);
                          if (mobileOpen) setMobileOpen(false);
                        }}
                      >
                        <Icon className="nav-icon" size={19} />
                        <span className="nav-label">{item.label}</span>
                        {item.badge && <span className="nav-badge">{item.badge}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
}
