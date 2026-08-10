'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Avatar } from './Avatar';
import { PriorityBadge } from './PriorityBadge';
import { STATUS_LABELS, type Task, type TaskStatus } from '@/lib/types';

const COLUMNS: TaskStatus[] = ['todo', 'doing', 'completed', 'on_hold'];

function formatDate(d?: string) {
  if (!d) return null;
  return new Date(d).toLocaleDateString('en-US', { day: '2-digit', month: 'short' });
}

export function TaskBoard({
  tasks,
  onOpenTask,
  onAddTask,
  onMoveTask,
}: {
  tasks: Task[];
  onOpenTask: (t: Task) => void;
  onAddTask: (status: TaskStatus) => void;
  onMoveTask: (taskId: string, status: TaskStatus) => void;
}) {
  const [dragOverCol, setDragOverCol] = useState<TaskStatus | null>(null);

  return (
    <div className="flex h-full gap-4 overflow-x-auto p-6">
      {COLUMNS.map((status) => {
        const items = tasks.filter((t) => t.status === status);
        return (
          <div
            key={status}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverCol(status);
            }}
            onDragLeave={() => setDragOverCol(null)}
            onDrop={(e) => {
              const taskId = e.dataTransfer.getData('text/task-id');
              if (taskId) onMoveTask(taskId, status);
              setDragOverCol(null);
            }}
            className={`flex w-72 shrink-0 flex-col rounded-xl border border-border bg-surface transition ${
              dragOverCol === status ? 'ring-2 ring-accent' : ''
            }`}
          >
            <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
              <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                {STATUS_LABELS[status]}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-zinc-400">{items.length}</span>
                <button
                  onClick={() => onAddTask(status)}
                  className="rounded p-0.5 text-zinc-400 hover:bg-surface-muted hover:text-accent"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-2">
              {items.map((task) => (
                <div
                  key={task._id}
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/task-id', task._id)}
                  onClick={() => onOpenTask(task)}
                  className="cursor-pointer rounded-lg border border-border bg-surface p-3 shadow-sm hover:border-accent"
                >
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">{task.title}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex -space-x-1.5">
                      {task.members.slice(0, 3).map((m) => (
                        <Avatar key={m._id} name={m.fullName} size="sm" />
                      ))}
                    </div>
                    {formatDate(task.dueDate) && (
                      <span className="text-xs text-zinc-400">{formatDate(task.dueDate)}</span>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <PriorityBadge priority={task.priority} />
                    {task.labels?.[0] && (
                      <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] text-zinc-500">
                        {task.labels[0]}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
