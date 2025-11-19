import React from 'react';
import './Header.css';

interface HeaderProps {
  onMenuClick: () => void;
  onViewChange: (view: 'chat' | 'dashboard') => void;
  currentView: 'chat' | 'dashboard';
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, onViewChange, currentView }) => {
  return (
    <header className="app-header">
      <div className="header-left">
        <button className="menu-button" onClick={onMenuClick}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="logo">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="#0033A0"/>
              <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">TCS</text>
            </svg>
          </div>
          <div className="logo-text">
            <h1>TCS Digital Portal</h1>
            <span className="beta-badge">AI-Powered</span>
          </div>
        </div>
      </div>

      <div className="header-center">
        <nav className="view-switcher">
          <button
            className={`view-button ${currentView === 'chat' ? 'active' : ''}`}
            onClick={() => onViewChange('chat')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
            </svg>
            Conversation
          </button>
          <button
            className={`view-button ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => onViewChange('dashboard')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z"/>
            </svg>
            Dashboard
          </button>
        </nav>
      </div>

      <div className="header-right">
        <button className="icon-button" title="Notifications">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
          </svg>
          <span className="notification-badge">3</span>
        </button>

        <div className="user-profile">
          <div className="user-avatar-small">
            <span>U</span>
          </div>
          <span className="user-name">User</span>
        </div>
      </div>
    </header>
  );
};
