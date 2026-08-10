'use client';

import { useState } from 'react';
import { Plus, MoreHorizontal } from 'lucide-react';
import { useProjects } from '@/lib/hooks';
import { Avatar } from '@/components/Avatar';
import { PriorityBadge } from '@/components/PriorityBadge';
import { AddProjectModal } from '@/components/AddProjectModal';

function formatDate(d?: string) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function ProjectsPage() {
  const { projects, loading, setProjects } = useProjects();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-border bg-surface px-6 py-3">
        <h1 className="text-base font-semibold text-zinc-800 dark:text-zinc-100">Projects</h1>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-accent-fg"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        {loading ? (
          <div className="flex h-full items-center justify-center">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
          </div>
        ) : projects.length === 0 ? (
          <p className="text-center text-sm text-zinc-400">No projects yet. Create one to get started.</p>
        ) : (
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="grid grid-cols-[1fr_120px_120px_120px_40px] gap-2 border-b border-border px-4 py-2 text-xs font-medium text-zinc-400">
              <span>Projects</span>
              <span>Priority</span>
              <span>Lead</span>
              <span>Due Date</span>
              <span></span>
            </div>
            {projects.map((p) => (
              <div
                key={p._id}
                className="grid grid-cols-[1fr_120px_120px_120px_40px] items-center gap-2 border-b border-border px-4 py-2.5 text-sm last:border-b-0 hover:bg-surface-muted"
              >
                <span className="truncate font-medium text-zinc-700 dark:text-zinc-200">{p.name}</span>
                <PriorityBadge priority={p.priority} />
                {p.lead ? <Avatar name={p.lead.fullName} size="sm" /> : <span className="text-xs text-zinc-400">—</span>}
                <span className="text-xs text-zinc-500">{formatDate(p.dueDate)}</span>
                <MoreHorizontal className="h-4 w-4 text-zinc-400" />
              </div>
            ))}
          </div>
        )}
      </div>

      {showAdd && (
        <AddProjectModal
          onClose={() => setShowAdd(false)}
          onCreated={(p) => {
            setProjects((prev) => [p, ...prev]);
            setShowAdd(false);
          }}
        />
      )}
    </div>
  );
}
