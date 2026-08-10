'use client';

import { useState } from 'react';
import { List, LayoutGrid, Plus, Search } from 'lucide-react';
import { TaskTable } from '@/components/TaskTable';
import { TaskBoard } from '@/components/TaskBoard';
import { AddTaskModal } from '@/components/AddTaskModal';
import { TaskDetailPanel } from '@/components/TaskDetailPanel';
import { useTasks, useProjects } from '@/lib/hooks';
import { api } from '@/lib/api';
import type { Task, TaskStatus } from '@/lib/types';

export default function TasksPage() {
  const [search, setSearch] = useState('');
  const { tasks, loading, refresh, setTasks } = useTasks({ search: search || undefined });
  const { projects } = useProjects();
  const [view, setView] = useState<'list' | 'board'>('list');
  const [addStatus, setAddStatus] = useState<TaskStatus | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const handleMove = async (taskId: string, status: TaskStatus) => {
    setTasks((prev) => prev.map((t) => (t._id === taskId ? { ...t, status } : t)));
    try {
      await api.patch<Task>(`/tasks/${taskId}`, { status });
    } catch {
      refresh();
    }
  };

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-border bg-surface px-6 py-3">
        <h1 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">Tasks</h1>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5">
            <Search className="h-3.5 w-3.5 text-zinc-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-40 bg-transparent text-sm outline-none placeholder:text-zinc-400"
            />
          </div>
          <div className="flex items-center rounded-lg border border-border p-0.5">
            <button
              onClick={() => setView('list')}
              className={`rounded-md p-1.5 ${view === 'list' ? 'bg-accent text-accent-fg' : 'text-zinc-400'}`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView('board')}
              className={`rounded-md p-1.5 ${view === 'board' ? 'bg-accent text-accent-fg' : 'text-zinc-400'}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
          <button
            onClick={() => setAddStatus('todo')}
            className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-accent-fg"
          >
            <Plus className="h-4 w-4" />
            Add Task
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState onAdd={() => setAddStatus('todo')} />
        ) : view === 'list' ? (
          <TaskTable tasks={tasks} onOpenTask={setActiveTask} onAddTask={setAddStatus} />
        ) : (
          <TaskBoard tasks={tasks} onOpenTask={setActiveTask} onAddTask={setAddStatus} onMoveTask={handleMove} />
        )}
      </div>

      {addStatus && (
        <AddTaskModal
          defaultStatus={addStatus}
          projects={projects}
          onClose={() => setAddStatus(null)}
          onCreated={(task) => {
            setTasks((prev) => [task, ...prev]);
            setAddStatus(null);
          }}
        />
      )}

      {activeTask && (
        <TaskDetailPanel
          task={activeTask}
          onClose={() => setActiveTask(null)}
          onUpdated={(updated) => {
            setActiveTask(updated);
            setTasks((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
          }}
        />
      )}
    </div>
  );
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
      <p className="text-sm text-zinc-400">No tasks yet. Create your first task to get started.</p>
      <button onClick={onAdd} className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-fg">
        + Add Task
      </button>
    </div>
  );
}
