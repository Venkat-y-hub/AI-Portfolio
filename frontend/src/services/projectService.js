import { apiClient } from './api';

export const projectService = {
  getAll: () => apiClient('/projects'),
  getById: (id) => apiClient(`/projects/${id}`),
};
