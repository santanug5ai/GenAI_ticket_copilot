import React from 'react';
import './Sidebar.css';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const menuItems = [
    {
      id: 'home',
      icon: '🏠',
      label: 'Home',
      active: true
    },
    {
      id: 'portfolio',
      icon: '📊',
      label: 'Portfolio',
      badge: '500+'
    },
    {
      id: 'skills',
      icon: '💼',
      label: 'Skills Directory'
    },
    {
      id: 'certifications',
      icon: '🏆',
      label: 'Certifications'
    },
    {
      id: 'presales',
      icon: '👥',
      label: 'Pre-sales Requests',
      badge: '12'
    },
    {
      id: 'incubation',
      icon: '🚀',
      label: 'Incubation Program'
    },
    {
      id: 'projects',
      icon: '📈',
      label: 'Project Tracking'
    },
    {
      id: 'analytics',
      icon: '📉',
      label: 'Analytics & Insights'
    }
  ];

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Menu</h2>
          <button className="close-sidebar" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${item.active ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="footer-section">
            <h3>Quick Stats</h3>
            <div className="stat-item">
              <span className="stat-label">Active Projects</span>
              <span className="stat-value">156</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Available SMEs</span>
              <span className="stat-value">2,500+</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Success Rate</span>
              <span className="stat-value">98.5%</span>
            </div>
          </div>

          <div className="footer-links">
            <a href="#help">Help & Support</a>
            <a href="#settings">Settings</a>
          </div>
        </div>
      </aside>
    </>
  );
};
