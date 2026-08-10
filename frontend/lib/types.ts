export type Priority = 'no_priority' | 'urgent' | 'high' | 'medium' | 'low';
export type TaskStatus = 'backlog' | 'todo' | 'doing' | 'on_hold' | 'completed';
export type ThemeMode = 'light' | 'dark';
export type ColorMode = 'amber' | 'blue' | 'pink' | 'rose' | 'emerald' | 'black';

export interface User {
  _id: string;
  fullName: string;
  username: string;
  title?: string;
  email?: string;
  avatarUrl?: string;
  isGuest: boolean;
  theme: ThemeMode;
  colorMode: ColorMode;
}

export interface Project {
  _id: string;
  name: string;
  description?: string;
  priority: Priority;
  lead?: User | null;
  dueDate?: string;
  createdAt: string;
}

export interface Subtask {
  _id: string;
  title: string;
  priority: Priority;
  members: User[];
  dueDate?: string;
  done: boolean;
}

export interface Comment {
  _id: string;
  text: string;
  author: User;
  createdAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  project?: Project | null;
  status: TaskStatus;
  priority: Priority;
  members: User[];
  reporter?: User | null;
  labels: string[];
  startDate?: string;
  dueDate?: string;
  subtasks: Subtask[];
  comments: Comment[];
  createdAt: string;
}

export const STATUS_LABELS: Record<TaskStatus, string> = {
  backlog: 'Backlog',
  todo: 'To Do',
  doing: 'Doing',
  on_hold: 'On Hold',
  completed: 'Completed',
};

export const PRIORITY_LABELS: Record<Priority, string> = {
  no_priority: 'No Priority',
  urgent: 'Urgent',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};
