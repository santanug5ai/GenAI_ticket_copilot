/**
 * Type definitions for TCS Digital Portal
 */

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  metadata?: {
    intent?: string;
    confidence?: number;
    suggested_actions?: string[];
    error?: boolean;
    [key: string]: any;
  };
}

export interface UserProfile {
  user_id?: string;
  name?: string;
  email?: string;
  role?: string;
  department?: string;
  preferences?: Record<string, any>;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  category: string;
  relevance_score: number;
  action_url?: string;
  metadata?: Record<string, any>;
}

export interface KnowledgeItem {
  id: string;
  title: string;
  content: string;
  category: string;
  tags: string[];
  relevance_score: number;
}

export interface PortfolioItem {
  id: string;
  title: string;
  industry: string;
  description: string;
  technologies: string[];
  outcomes: string[];
  case_study_url: string;
  category: string;
}

export interface Skill {
  name: string;
  level: string;
  certified_count: number;
}

export interface SkillDomain {
  id: string;
  domain: string;
  skills: Skill[];
  description: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  status: string;
  progress: number;
  start_date: string;
  end_date: string;
  team_size: number;
  milestones?: Array<{
    name: string;
    status: string;
    date: string;
  }>;
  outcomes?: string[];
}
