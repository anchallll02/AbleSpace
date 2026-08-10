'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import type { Task, Project } from './types';

export function useTasks(filters: { project?: string; status?: string; search?: string } = {}) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const refresh = useCallback(() => {
    const params = new URLSearchParams();
    if (filters.project) params.set('project', filters.project);
    if (filters.status) params.set('status', filters.status);
    if (filters.search) params.set('search', filters.search);
    const qs = params.toString();
    setLoading(true);
    api
      .get<Task[]>(`/tasks${qs ? `?${qs}` : ''}`)
      .then(setTasks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.project, filters.status, filters.search]);

  useEffect(() => refresh(), [refresh]);

  return { tasks, loading, error, refresh, setTasks };
}

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setLoading(true);
    api
      .get<Project[]>('/projects')
      .then(setProjects)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => refresh(), [refresh]);

  return { projects, loading, refresh, setProjects };
}
