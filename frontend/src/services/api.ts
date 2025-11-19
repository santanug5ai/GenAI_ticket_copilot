/**
 * API Service for TCS Digital Portal
 * Handles all backend communication
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export interface ConversationRequest {
  message: string;
  conversation_id?: string | null;
  user_profile?: any;
}

export interface ConversationResponse {
  conversation_id: string;
  message: string;
  intent?: string;
  confidence: number;
  recommendations: any[];
  knowledge_items: any[];
  suggested_actions: string[];
  requires_input: boolean;
}

/**
 * Send a message to the conversational AI
 */
export const sendMessage = async (request: ConversationRequest): Promise<ConversationResponse> => {
  const response = await fetch(`${API_BASE_URL}/api/conversation`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.statusText}`);
  }

  return response.json();
};

/**
 * Get portfolio information
 */
export const getPortfolio = async (category?: string, search?: string) => {
  const params = new URLSearchParams();
  if (category) params.append('category', category);
  if (search) params.append('search', search);

  const response = await fetch(`${API_BASE_URL}/api/portfolio?${params}`);
  if (!response.ok) throw new Error('Failed to fetch portfolio');
  return response.json();
};

/**
 * Get skills catalog
 */
export const getSkills = async (domain?: string, level?: string) => {
  const params = new URLSearchParams();
  if (domain) params.append('domain', domain);
  if (level) params.append('level', level);

  const response = await fetch(`${API_BASE_URL}/api/skills?${params}`);
  if (!response.ok) throw new Error('Failed to fetch skills');
  return response.json();
};

/**
 * Get certifications
 */
export const getCertifications = async (technology?: string) => {
  const params = new URLSearchParams();
  if (technology) params.append('technology', technology);

  const response = await fetch(`${API_BASE_URL}/api/certifications?${params}`);
  if (!response.ok) throw new Error('Failed to fetch certifications');
  return response.json();
};

/**
 * Submit pre-sales request
 */
export const submitPresalesRequest = async (requestData: any) => {
  const response = await fetch(`${API_BASE_URL}/api/presales-request`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestData),
  });

  if (!response.ok) throw new Error('Failed to submit pre-sales request');
  return response.json();
};

/**
 * Submit incubation request
 */
export const submitIncubationRequest = async (requestData: any) => {
  const response = await fetch(`${API_BASE_URL}/api/incubation-request`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(requestData),
  });

  if (!response.ok) throw new Error('Failed to submit incubation request');
  return response.json();
};

/**
 * Get incubation status
 */
export const getIncubationStatus = async (requestId: string) => {
  const response = await fetch(`${API_BASE_URL}/api/incubation-status/${requestId}`);
  if (!response.ok) throw new Error('Failed to fetch incubation status');
  return response.json();
};

/**
 * Get projects
 */
export const getProjects = async (status?: string, client?: string) => {
  const params = new URLSearchParams();
  if (status) params.append('status', status);
  if (client) params.append('client', client);

  const response = await fetch(`${API_BASE_URL}/api/projects?${params}`);
  if (!response.ok) throw new Error('Failed to fetch projects');
  return response.json();
};

/**
 * Get smart AI recommendations
 */
export const getSmartRecommendations = async (context: string, userRole?: string) => {
  const params = new URLSearchParams({ context });
  if (userRole) params.append('user_role', userRole);

  const response = await fetch(`${API_BASE_URL}/api/recommendations/smart?${params}`);
  if (!response.ok) throw new Error('Failed to fetch recommendations');
  return response.json();
};

/**
 * Get conversation analytics
 */
export const getConversationInsights = async () => {
  const response = await fetch(`${API_BASE_URL}/api/analytics/conversation-insights`);
  if (!response.ok) throw new Error('Failed to fetch insights');
  return response.json();
};
