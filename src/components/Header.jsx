import React, { useState, useRef, useEffect } from 'react';
import { Search, Bell, Menu, CheckCircle, AlertTriangle, Clock, ShieldCheck, ChevronDown, User, LogOut, Settings } from 'lucide-react';

export default function Header({ 
  searchQuery, 
  setSearchQuery, 
  onMenuToggle, 
  activeTabTitle = 'Dashboard' 
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [unreadCount, setUnreadCount] = useState(5);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const notifications = [
    {
      id: 1,
      title: 'New Asset Assigned',
      desc: 'AST-1024 (Dell Latitude 5420) assigned to Rahul Kumar.',
      time: '10m ago',
      type: 'info',
      unread: true
    },
    {
      id: 2,
      title: 'Maintenance Alert',
      desc: 'Screen flickering reported on AST-1001 (Dell Inspiron 15).',
      time: '45m ago',
      type: 'warning',
      unread: true
    },
    {
      id: 3,
      title: 'Warranty Expiring Soon',
      desc: 'MacBook Air (AST-1010) warranty expires in 15 days.',
      time: '2h ago',
      type: 'alert',
      unread: true
    },
    {
      id: 4,
      title: 'Disposal Request Approved',
      desc: 'Old router batch AST-0890 disposal has been completed.',
      time: '5h ago',
      type: 'success',
      unread: true
    },
    {
      id: 5,
      title: 'Monthly Inventory Audit',
      desc: 'Upcoming hardware audit scheduled for May 25, 2024.',
      time: '1d ago',
      type: 'info',
      unread: true
    }
  ];

  return (
    <header className="top-header">
      <div className="header-left">
        <button 
          className="mobile-menu-btn" 
          onClick={onMenuToggle}
          aria-label="Toggle navigation menu"
        >
          <Menu size={22} />
        </button>
        <div className="header-title-wrapper">
          <h1 className="header-page-title">{activeTabTitle}</h1>
          <p className="header-greeting">Welcome back, Admin!</p>
        </div>
      </div>

      <div className="header-right">
        {/* Search Bar */}
        <div className="search-bar-container">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            className="search-input"
            placeholder="Search assets, users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              className="clear-search-btn"
              onClick={() => setSearchQuery('')}
            >
              ✕
            </button>
          )}
        </div>

        {/* Notifications */}
        <div className="dropdown-wrapper" ref={notifRef}>
          <button 
            className={`notification-btn ${showNotifications ? 'active' : ''}`}
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="Notifications"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="notification-badge">{unreadCount}</span>
            )}
          </button>

          {showNotifications && (
            <div className="dropdown-panel notification-dropdown">
              <div className="dropdown-header">
                <div className="dropdown-title">
                  <span>Notifications</span>
                  <span className="badge-pill-count">{unreadCount} New</span>
                </div>
                {unreadCount > 0 && (
                  <button 
                    className="mark-all-read-btn"
                    onClick={() => setUnreadCount(0)}
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="notifications-list">
                {notifications.map((n) => (
                  <div key={n.id} className={`notification-item ${n.unread ? 'unread' : ''}`}>
                    <div className="notif-indicator"></div>
                    <div className="notif-content">
                      <p className="notif-title">{n.title}</p>
                      <p className="notif-desc">{n.desc}</p>
                      <span className="notif-time">{n.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Chip */}
        <div className="dropdown-wrapper" ref={profileRef}>
          <button 
            className="user-profile-chip"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="avatar-wrapper">
              <img 
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" 
                alt="Admin avatar" 
                className="user-avatar-img"
              />
              <span className="online-status-dot"></span>
            </div>
            <div className="user-details">
              <span className="user-name">Admin</span>
              <span className="user-role">Super Admin</span>
            </div>
          </button>

          {showProfileMenu && (
            <div className="dropdown-panel profile-dropdown">
              <div className="profile-dropdown-header">
                <p className="profile-name-full">System Administrator</p>
                <p className="profile-email">admin@assetpulse.com</p>
              </div>
              <div className="profile-menu-links">
                <button className="profile-menu-item">
                  <User size={16} />
                  <span>My Profile</span>
                </button>
                <button className="profile-menu-item">
                  <Settings size={16} />
                  <span>Account Settings</span>
                </button>
                <button className="profile-menu-item">
                  <ShieldCheck size={16} />
                  <span>Permissions & Roles</span>
                </button>
                <div className="dropdown-divider"></div>
                <button className="profile-menu-item logout">
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
