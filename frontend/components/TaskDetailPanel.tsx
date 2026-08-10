'use client';

import { useState } from 'react';
import { X, Plus, Send } from 'lucide-react';
import { Avatar } from './Avatar';
import { PriorityBadge } from './PriorityBadge';
import { api } from '@/lib/api';
import { useAuth } from './AuthProvider';
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  type Priority,
  type Task,
  type TaskStatus,
} from '@/lib/types';

function formatDate(d?: string) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function TaskDetailPanel({
  task,
  onClose,
  onUpdated,
}: {
  task: Task;
  onClose: () => void;
  onUpdated: (t: Task) => void;
}) {
  const { user } = useAuth();
  const [newSubtask, setNewSubtask] = useState('');
  const [comment, setComment] = useState('');
  const [posting, setPosting] = useState(false);

  const patch = async (body: Partial<Task> | Record<string, unknown>) => {
    const updated = await api.patch<Task>(`/tasks/${task._id}`, body);
    onUpdated(updated);
  };

  const addSubtask = async () => {
    if (!newSubtask.trim()) return;
    const subtasks = [...task.subtasks.map((s) => ({ ...s, members: s.members.map((m) => m._id) })), { title: newSubtask }];
    await patch({ subtasks });
    setNewSubtask('');
  };

  const toggleSubtask = async (id: string) => {
    const subtasks = task.subtasks.map((s) => ({
      title: s.title,
      priority: s.priority,
      dueDate: s.dueDate,
      members: s.members.map((m) => m._id),
      done: s._id === id ? !s.done : s.done,
    }));
    await patch({ subtasks });
  };

  const addComment = async () => {
    if (!comment.trim()) return;
    setPosting(true);
    try {
      const updated = await api.post<Task>(`/tasks/${task._id}/comments`, { text: comment });
      onUpdated(updated);
      setComment('');
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-30 flex justify-end bg-black/30">
      <div className="flex h-full w-full max-w-3xl bg-surface shadow-xl">
        {/* Main content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-4 flex items-center justify-between">
            {task.project && (
              <p className="text-xs text-zinc-400">
                Projects <span className="mx-1">›</span> {task.project.name}
              </p>
            )}
            <button onClick={onClose} className="rounded p-1 hover:bg-surface-muted">
              <X className="h-4 w-4" />
            </button>
          </div>

          <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">{task.title}</h1>
          {task.description && (
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{task.description}</p>
          )}

          {/* Subtasks */}
          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200">Subtasks</p>
            <div className="overflow-hidden rounded-lg border border-border">
              <div className="grid grid-cols-[1fr_100px_100px_100px] gap-2 border-b border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-zinc-400">
                <span>Task</span>
                <span>Priority</span>
                <span>Members</span>
                <span>Due Date</span>
              </div>
              {task.subtasks.map((s) => (
                <button
                  key={s._id}
                  onClick={() => toggleSubtask(s._id)}
                  className={`grid w-full grid-cols-[1fr_100px_100px_100px] items-center gap-2 border-b border-border px-3 py-2 text-left text-sm hover:bg-surface-muted ${
                    s.done ? 'text-zinc-400 line-through' : ''
                  }`}
                >
                  <span className="truncate">{s.title}</span>
                  <PriorityBadge priority={s.priority} />
                  <div className="flex -space-x-1.5">
                    {s.members.map((m) => (
                      <Avatar key={m._id} name={m.fullName} size="sm" />
                    ))}
                  </div>
                  <span className="text-xs text-zinc-400">{formatDate(s.dueDate)}</span>
                </button>
              ))}
              <div className="flex items-center gap-2 px-3 py-2">
                <input
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSubtask()}
                  placeholder="Add Subtask"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-400"
                />
                <button onClick={addSubtask} className="text-zinc-400 hover:text-accent">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Comments */}
          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200">Comments</p>
            <div className="flex flex-col gap-3">
              {task.comments.map((c) => (
                <div key={c._id} className="flex gap-2">
                  <Avatar name={c.author?.fullName || 'User'} size="sm" />
                  <div className="flex-1 rounded-lg bg-surface-muted p-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">
                        {c.author?.fullName || 'User'}
                      </span>
                      <span className="text-[10px] text-zinc-400">
                        {new Date(c.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-300">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-border px-3 py-2">
              <Avatar name={user?.fullName || 'You'} size="sm" />
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addComment()}
                placeholder="Leave a reply..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-400"
              />
              <button onClick={addComment} disabled={posting} className="text-zinc-400 hover:text-accent">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Details sidebar */}
        <div className="w-64 shrink-0 overflow-y-auto border-l border-border p-4">
          <p className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-200">Details</p>

          <DetailRow label="Status">
            <select
              value={task.status}
              onChange={(e) => patch({ status: e.target.value as TaskStatus })}
              className="w-full rounded-md border border-border bg-transparent px-2 py-1 text-xs outline-none"
            >
              {Object.entries(STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </DetailRow>

          <DetailRow label="Priority">
            <select
              value={task.priority}
              onChange={(e) => patch({ priority: e.target.value as Priority })}
              className="w-full rounded-md border border-border bg-transparent px-2 py-1 text-xs outline-none"
            >
              {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </DetailRow>

          <DetailRow label="Due Date">
            <input
              type="date"
              defaultValue={task.dueDate ? task.dueDate.slice(0, 10) : ''}
              onChange={(e) => patch({ dueDate: e.target.value || undefined })}
              className="w-full rounded-md border border-border bg-transparent px-2 py-1 text-xs outline-none"
            />
          </DetailRow>

          <DetailRow label="Labels">
            <div className="flex flex-wrap gap-1">
              {task.labels.length
                ? task.labels.map((l) => (
                    <span key={l} className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] text-zinc-500">
                      {l}
                    </span>
                  ))
                : <span className="text-xs text-zinc-400">—</span>}
            </div>
          </DetailRow>

          <DetailRow label="Reporter">
            <span className="text-xs text-zinc-500">{task.reporter?.fullName || '—'}</span>
          </DetailRow>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3">
      <p className="mb-1 text-xs text-zinc-400">{label}</p>
      {children}
    </div>
  );
}
