import React, { useEffect, useState } from 'react';
import { getSmartRecommendations, getPortfolio, getProjects } from '../services/api';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [portfolio, setPortfolio] = useState<any>(null);
  const [projects, setProjects] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [recsData, portfolioData, projectsData] = await Promise.all([
        getSmartRecommendations('dashboard'),
        getPortfolio(),
        getProjects()
      ]);

      setRecommendations(recsData.recommendations || []);
      setPortfolio(portfolioData);
      setProjects(projectsData);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>TCS Digital Portal Dashboard</h1>
        <p>Your comprehensive view of services, projects, and insights</p>
      </div>

      <div className="dashboard-grid">
        {/* Stats Cards */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-icon portfolio">📊</div>
            <div className="stat-content">
              <h3>{portfolio?.total || 500}</h3>
              <p>Success Stories</p>
            </div>
            <div className="stat-trend positive">+12%</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon skills">💼</div>
            <div className="stat-content">
              <h3>15,000+</h3>
              <p>Certified Professionals</p>
            </div>
            <div className="stat-trend positive">+8%</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon projects">📈</div>
            <div className="stat-content">
              <h3>{projects?.total || 156}</h3>
              <p>Active Projects</p>
            </div>
            <div className="stat-trend stable">—</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon satisfaction">⭐</div>
            <div className="stat-content">
              <h3>98.5%</h3>
              <p>Client Satisfaction</p>
            </div>
            <div className="stat-trend positive">+2%</div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>
              <span className="ai-badge-small">AI</span>
              Smart Recommendations
            </h2>
            <button className="refresh-button">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
              </svg>
            </button>
          </div>

          <div className="recommendations-grid">
            {recommendations.map((rec: any) => (
              <div key={rec.id} className="recommendation-card-dashboard">
                <div className="card-badge">{rec.relevance}</div>
                <h3>{rec.title}</h3>
                <p>{rec.description}</p>
                <button className="cta-button">{rec.cta}</button>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Portfolio */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Featured Portfolio</h2>
            <a href="#portfolio" className="view-all">View All →</a>
          </div>

          <div className="portfolio-grid">
            {portfolio?.portfolio_items?.slice(0, 3).map((item: any) => (
              <div key={item.id} className="portfolio-card">
                <div className="portfolio-industry">{item.industry}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="portfolio-tags">
                  {item.technologies.slice(0, 3).map((tech: string) => (
                    <span key={tech} className="tag">{tech}</span>
                  ))}
                </div>
                <div className="portfolio-outcomes">
                  <strong>Key Outcomes:</strong>
                  <ul>
                    {item.outcomes.slice(0, 2).map((outcome: string, idx: number) => (
                      <li key={idx}>{outcome}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Status */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Active Projects</h2>
            <a href="#projects" className="view-all">View All →</a>
          </div>

          <div className="projects-list">
            {projects?.projects?.slice(0, 3).map((project: any) => (
              <div key={project.id} className="project-card">
                <div className="project-header">
                  <div>
                    <h3>{project.name}</h3>
                    <p className="project-client">{project.client}</p>
                  </div>
                  <span className={`status-badge ${project.status.toLowerCase().replace(' ', '-')}`}>
                    {project.status}
                  </span>
                </div>

                <div className="project-progress">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">{project.progress}%</span>
                </div>

                <div className="project-meta">
                  <span>👥 Team: {project.team_size}</span>
                  <span>📅 {project.start_date} - {project.end_date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Quick Actions</h2>
          </div>

          <div className="quick-actions-dashboard">
            <button className="action-card-dashboard">
              <span className="action-icon-large">👥</span>
              <h3>Request SME</h3>
              <p>Get expert consultation</p>
            </button>

            <button className="action-card-dashboard">
              <span className="action-icon-large">🚀</span>
              <h3>Submit Incubation</h3>
              <p>Innovate with TCS labs</p>
            </button>

            <button className="action-card-dashboard">
              <span className="action-icon-large">📊</span>
              <h3>View Reports</h3>
              <p>Access project reports</p>
            </button>

            <button className="action-card-dashboard">
              <span className="action-icon-large">📚</span>
              <h3>Browse Skills</h3>
              <p>Find the right talent</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
