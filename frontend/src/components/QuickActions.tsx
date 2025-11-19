import React from 'react';
import './QuickActions.css';

interface QuickActionsProps {
  onActionClick: (action: string) => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ onActionClick }) => {
  const actions = [
    {
      id: 'portfolio',
      icon: '📊',
      title: 'Portfolio & Case Studies',
      description: 'Explore our success stories'
    },
    {
      id: 'skills',
      icon: '💼',
      title: 'Find Skills',
      description: 'Search for expertise and talent'
    },
    {
      id: 'certifications',
      icon: '🏆',
      title: 'Certifications',
      description: 'View our accreditations'
    },
    {
      id: 'presales',
      icon: '👥',
      title: 'Pre-sales Support',
      description: 'Connect with SMEs'
    },
    {
      id: 'incubation',
      icon: '🚀',
      title: 'Incubation Request',
      description: 'Innovation & POC support'
    },
    {
      id: 'projects',
      icon: '📈',
      title: 'Project Status',
      description: 'Track projects and reports'
    }
  ];

  return (
    <div className="quick-actions">
      <div className="quick-actions-header">
        <h3>Quick Actions</h3>
        <p>Select an option to get started</p>
      </div>

      <div className="actions-grid">
        {actions.map(action => (
          <button
            key={action.id}
            className="action-card"
            onClick={() => onActionClick(action.id)}
          >
            <div className="action-icon">{action.icon}</div>
            <div className="action-content">
              <h4>{action.title}</h4>
              <p>{action.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
