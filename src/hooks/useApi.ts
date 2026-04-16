import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { projectAPI, taskAPI } from '../services/api.js';
import { QUERY_KEYS } from '../utils/constants.js';
import type { Task, CreateProjectRequest, CreateTaskRequest, UpdateTaskRequest } from '../types';

// Projects
export const useProjects = () => {
  return useQuery({
    queryKey: QUERY_KEYS.projects,
    queryFn: () => projectAPI.getAll(),
  });
};

export const useProject = (id: string) => {
  return useQuery({
    queryKey: QUERY_KEYS.project(id),
    queryFn: () => projectAPI.getById(id),
    enabled: !!id,
  });
};

export const useCreateProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateProjectRequest) => projectAPI.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.projects });
    },
  });
};

// Tasks
export const useTasks = (projectId: string) => {
  return useQuery({
    queryKey: QUERY_KEYS.tasks(projectId),
    queryFn: () => taskAPI.getByProject(projectId),
    enabled: !!projectId,
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTaskRequest) => taskAPI.create(data),
    onSuccess: (newTask: Task) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.tasks(newTask.projectId),
      });
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskRequest }) =>
      taskAPI.update(id, data),
    onSuccess: (updatedTask: Task) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.tasks(updatedTask.projectId),
      });
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => taskAPI.delete(id),
    onSuccess: () => {
      // Invalidate all task queries
      queryClient.invalidateQueries({
        queryKey: ['tasks'],
      });
    },
  });
};
