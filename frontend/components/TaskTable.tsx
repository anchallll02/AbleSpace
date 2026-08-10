'use client';

import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, MoreHorizontal } from 'lucide-react';
import { Avatar } from './Avatar';
import { PriorityBadge } from './PriorityBadge';
import { STATUS_LABELS, type Task, type TaskStatus } from '@/lib/types';

const GROUP_ORDER: TaskStatus[] = ['backlog', 'todo', 'doing', 'on_hold', 'completed'];

function formatDate(d?: string) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function TaskTable({
  tasks,
  onOpenTask,
  onAddTask,
}: {
  tasks: Task[];
  onOpenTask: (t: Task) => void;
  onAddTask: (status: TaskStatus) => void;
}) {
  const groups = GROUP_ORDER.map((status) => ({
    status,
    items: tasks.filter((t) => t.status === status),
  })).filter((g) => g.items.length > 0 || ['todo', 'doing', 'completed'].includes(g.status));

  return (
    <div className="flex flex-col gap-6 p-6">
      {groups.map((group) => (
        <TaskGroup key={group.status} status={group.status} items={group.items} onOpenTask={onOpenTask} onAddTask={onAddTask} />
      ))}
    </div>
  );
}

function TaskGroup({
  status,
  items,
  onOpenTask,
  onAddTask,
}: {
  status: TaskStatus;
  items: Task[];
  onOpenTask: (t: Task) => void;
  onAddTask: (status: TaskStatus) => void;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-1.5 border-b border-border px-4 py-2.5 text-left"
      >
        {open ? <ChevronDown className="h-3.5 w-3.5 text-zinc-400" /> : <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />}
        <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{STATUS_LABELS[status]}</span>
        <span className="text-xs text-zinc-400">{items.length}</span>
      </button>

      {open && (
        <div>
          <div className="grid grid-cols-[1fr_120px_100px_120px_40px] gap-2 border-b border-border px-4 py-2 text-xs font-medium text-zinc-400">
            <span>Task</span>
            <span>Priority</span>
            <span>Members</span>
            <span>Due Date</span>
            <span></span>
          </div>
          {items.map((task) => (
            <button
              key={task._id}
              onClick={() => onOpenTask(task)}
              className="grid w-full grid-cols-[1fr_120px_100px_120px_40px] items-center gap-2 border-b border-border px-4 py-2.5 text-left text-sm hover:bg-surface-muted"
            >
              <span className="truncate text-zinc-700 dark:text-zinc-200">{task.title}</span>
              <PriorityBadge priority={task.priority} />
              <div className="flex -space-x-1.5">
                {task.members.slice(0, 3).map((m) => (
                  <Avatar key={m._id} name={m.fullName} size="sm" />
                ))}
              </div>
              <span className="text-xs text-zinc-500">{formatDate(task.dueDate)}</span>
              <MoreHorizontal className="h-4 w-4 text-zinc-400" />
            </button>
          ))}
          <button
            onClick={() => onAddTask(status)}
            className="flex w-full items-center gap-1.5 px-4 py-2.5 text-left text-sm text-zinc-400 hover:bg-surface-muted hover:text-accent"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Task
          </button>
        </div>
      )}
    </div>
  );
}
