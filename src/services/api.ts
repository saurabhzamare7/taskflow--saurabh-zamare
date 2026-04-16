import apiClient from './apiClient';
import { MOCK_JWT_TOKEN } from '../utils/constants';
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  Project,
  CreateProjectRequest,
  Task,
  CreateTaskRequest,
  UpdateTaskRequest,
} from '../types';

// Auth endpoints
export const authAPI = {
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.get('/users', {
      params: {
        email: credentials.email,
        password: credentials.password,
      },
    });

    const user = response.data[0];

    if (!user) {
      throw new Error('Invalid credentials');
    }

    return {
      token: MOCK_JWT_TOKEN,
      user,
    };
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await apiClient.post('/users', data);

    return {
      token: MOCK_JWT_TOKEN,
      user: response.data,
    };
  },

  logout: async (): Promise<void> => {
    // just frontend logout
    return Promise.resolve();
  },
};

// Project endpoints
export const projectAPI = {
  getAll: async (): Promise<Project[]> => {
    const response = await apiClient.get('/projects');
    return response.data;
  },

  getById: async (id: string): Promise<Project> => {
    const response = await apiClient.get(`/projects/${id}`);
    return response.data;
  },

  create: async (data: CreateProjectRequest): Promise<Project> => {
    const response = await apiClient.post('/projects', data);
    return response.data;
  },

  update: async (id: string, data: Partial<CreateProjectRequest>): Promise<Project> => {
    const response = await apiClient.patch(`/projects/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/projects/${id}`);
  },
};

// Task endpoints
export const taskAPI = {
 getByProject: async (projectId: string): Promise<Task[]> => {
  const response = await apiClient.get('/tasks', {
    params: { projectId },
  });
  return response.data;
},

  getById: async (id: string): Promise<Task> => {
    const response = await apiClient.get(`/tasks/${id}`);
    return response.data;
  },

  create: async (data: CreateTaskRequest): Promise<Task> => {
    const response = await apiClient.post('/tasks', data);
    return response.data;
  },

  update: async (id: string, data: UpdateTaskRequest): Promise<Task> => {
    const response = await apiClient.patch(`/tasks/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },
};
