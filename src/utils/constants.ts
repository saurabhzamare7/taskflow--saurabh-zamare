// API configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';
export const MOCK_JWT_TOKEN = import.meta.env.VITE_MOCK_JWT_TOKEN || 'mock-jwt-token';

// Local Storage keys
export const TOKEN_KEY = 'taskflow_token';
export const USER_KEY = 'taskflow_user';

// Query keys for React Query
export const QUERY_KEYS = {
  projects: ['projects'],
  project: (id: string) => ['projects', id],
  tasks: (projectId: string) => ['tasks', projectId],
  task: (id: string) => ['task', id],
};
