import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { FEATURED_WORK } from '../mock/mock';

export const useProjects = () =>
  useQuery({
    queryKey: ['projects'],
    queryFn: async () => (await api.get('/projects')).data,
    placeholderData: FEATURED_WORK,
  });

export const useProject = (id) =>
  useQuery({
    queryKey: ['project', id],
    queryFn: async () => (await api.get(`/projects/${id}`)).data,
    enabled: !!id,
    placeholderData: () => FEATURED_WORK.find((w) => w.id === id),
  });