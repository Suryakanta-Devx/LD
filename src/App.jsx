import React, { useState } from 'react';
import './App.css';

// Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import StatCards from './components/StatCards';
import AssetsOverviewChart from './components/AssetsOverviewChart';
import CategoryDonutChart from './components/CategoryDonutChart';
import RecentAssignments from './components/RecentAssignments';
import MaintenanceRequests from './components/MaintenanceRequests';
import WarrantyExpiring from './components/WarrantyExpiring';
import Footer from './components/Footer';
import ViewAllModal from './components/ViewAllModal';

// Icons for secondary views
import { 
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
  Settings as SettingsIcon,
  Plus,
  Filter
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  // Tab titles lookup
  const tabTitles = {
    dashboard: 'Dashboard',
    assets: 'Assets Inventory',
    categories: 'Asset Categories',
    employees: 'Employees & Users',
    vendors: 'Suppliers & Vendors',
    locations: 'Branches & Locations',
    assignment: 'Asset Assignments',
    requests: 'Asset Requests',
    maintenance: 'Maintenance & Service',
    returns: 'Asset Returns',
    disposals: 'Disposals & Write-offs',
    reports: 'Reports & Analytics',
    users_roles: 'Users & Roles Management',
    settings: 'System Settings'
  };

  const getSectionIcon = (tab) => {
    switch (tab) {
      case 'assets': return Boxes;
      case 'categories': return FolderTree;
      case 'employees': return Users;
      case 'vendors': return Building2;
      case 'locations': return MapPin;
      case 'assignment': return ArrowRightLeft;
      case 'requests': return Clock;
      case 'maintenance': return Wrench;
      case 'returns': return RotateCcw;
      case 'disposals': return Trash2;
      case 'reports': return BarChart3;
      case 'users_roles': return UserCheck;
      case 'settings': return SettingsIcon;
      default: return Boxes;
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileOpen={mobileMenuOpen}
        setMobileOpen={setMobileMenuOpen}
      />

      {/* Main Workspace Area */}
      <div className="main-wrapper">
        {/* Top Header */}
        <Header
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
          activeTabTitle={tabTitles[activeTab] || 'Dashboard'}
        />

        {/* Dynamic Content Body */}
        {activeTab === 'dashboard' ? (
          <main className="dashboard-content">
            {/* 1. Stat Cards Row (5 Cards) */}
            <StatCards 
              onCardClick={(type) => {
                if (type === 'total' || type === 'available' || type === 'assigned') {
                  setActiveModal('assignments');
                } else if (type === 'maintenance') {
                  setActiveModal('maintenance');
                } else if (type === 'disposed') {
                  setActiveModal('categories');
                }
              }}
            />

            {/* 2. Charts Section (Assets Overview & Assets by Category) */}
            <section className="charts-grid">
              <AssetsOverviewChart />
              <CategoryDonutChart 
                onViewAll={() => setActiveModal('categories')}
              />
            </section>

            {/* 3. Bottom Activity Row (Assignments, Maintenance, Warranty) */}
            <section className="activity-cards-grid">
              <RecentAssignments 
                onViewAll={() => setActiveModal('assignments')}
              />
              <MaintenanceRequests 
                onViewAll={() => setActiveModal('maintenance')}
              />
              <WarrantyExpiring 
                onViewAll={() => setActiveModal('warranty')}
              />
            </section>
          </main>
        ) : (
          /* Secondary Page View */
          <main className="dashboard-content">
            <div className="section-placeholder-view">
              <div className="section-icon-placeholder">
                {React.createElement(getSectionIcon(activeTab), { size: 32 })}
              </div>
              <h2 className="section-placeholder-title">{tabTitles[activeTab]}</h2>
              <p className="section-placeholder-desc">
                Manage and monitor all aspects of your organization's {tabTitles[activeTab].toLowerCase()} with real-time audit trails and automated lifecycle tracking.
              </p>
              <button 
                className="back-to-dashboard-btn"
                onClick={() => setActiveTab('dashboard')}
              >
                Back to Dashboard
              </button>
            </div>
          </main>
        )}

        {/* Global Footer */}
        <Footer />
      </div>

      {/* Global View All / Deep Dive Modal */}
      {activeModal && (
        <ViewAllModal
          modalType={activeModal}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
}

export default App;
