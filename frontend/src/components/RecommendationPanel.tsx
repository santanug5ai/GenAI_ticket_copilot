import React from 'react';
import { Recommendation } from '../types';
import './RecommendationPanel.css';

interface RecommendationPanelProps {
  recommendations: Recommendation[];
  onClose: () => void;
  onRecommendationClick: (recommendation: Recommendation) => void;
}

export const RecommendationPanel: React.FC<RecommendationPanelProps> = ({
  recommendations,
  onClose,
  onRecommendationClick
}) => {
  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      'case_study': '📚',
      'engagement': '🤝',
      'resource': '📁',
      'action': '⚡',
      'service': '🛠️',
      'trending': '🔥',
      'popular': '⭐',
      'personalized': '🎯',
      'new': '✨'
    };
    return icons[category] || '💡';
  };

  const getRelevanceColor = (score: number) => {
    if (score >= 0.9) return '#10b981';
    if (score >= 0.7) return '#3b82f6';
    return '#6366f1';
  };

  return (
    <div className="recommendation-panel">
      <div className="panel-header">
        <div className="header-content">
          <h3>
            <span className="ai-badge">AI</span>
            Smart Recommendations
          </h3>
          <p>Powered by GenAI</p>
        </div>
        <button className="close-button" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="recommendations-list">
        {recommendations.map((rec, index) => (
          <div
            key={rec.id}
            className="recommendation-card"
            onClick={() => onRecommendationClick(rec)}
          >
            <div className="card-header">
              <span className="category-icon">{getCategoryIcon(rec.category)}</span>
              <span className="category-label">{rec.category.replace(/_/g, ' ')}</span>
              <div
                className="relevance-indicator"
                style={{ backgroundColor: getRelevanceColor(rec.relevance_score) }}
              >
                {Math.round(rec.relevance_score * 100)}%
              </div>
            </div>

            <h4 className="recommendation-title">{rec.title}</h4>
            <p className="recommendation-description">{rec.description}</p>

            <div className="card-footer">
              <button className="action-link">
                Take Action →
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="panel-footer">
        <div className="ai-insight">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span>These recommendations are tailored based on your conversation context</span>
        </div>
      </div>
    </div>
  );
};
