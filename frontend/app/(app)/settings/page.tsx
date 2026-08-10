'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, User as UserIcon, Sun, Palette, LogOut } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { useTheme } from '@/components/ThemeProvider';
import { Avatar } from '@/components/Avatar';
import { api } from '@/lib/api';
import type { ColorMode } from '@/lib/types';

const COLOR_OPTIONS: { value: ColorMode; label: string; swatch: string }[] = [
  { value: 'amber', label: 'Amber', swatch: 'bg-amber-500' },
  { value: 'blue', label: 'Blue', swatch: 'bg-blue-600' },
  { value: 'pink', label: 'Pink', swatch: 'bg-pink-600' },
  { value: 'rose', label: 'Rose', swatch: 'bg-rose-600' },
  { value: 'emerald', label: 'Emerald', swatch: 'bg-emerald-600' },
  { value: 'black', label: 'Black', swatch: 'bg-zinc-900' },
];

type Tab = 'profile' | 'theme' | 'color';

export default function SettingsPage() {
  const { user, logout, refreshUser } = useAuth();
  const { theme, setTheme, colorMode, setColorMode } = useTheme();
  const [tab, setTab] = useState<Tab>('profile');
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [title, setTitle] = useState(user?.title || '');
  const [username, setUsername] = useState(user?.username || '');
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const saveProfile = async () => {
    setSaving(true);
    try {
      await api.patch('/users/me', { fullName, title, username });
      await refreshUser();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-full bg-surface-muted">
      {/* Settings sidebar */}
      <aside className="flex w-56 shrink-0 flex-col border-r border-border bg-surface p-3">
        <Link href="/tasks" className="mb-3 flex items-center gap-1.5 px-1 text-sm text-zinc-500 hover:text-accent">
          <ArrowLeft className="h-4 w-4" />
          Back to app
        </Link>
        <div className="mb-3 flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5">
          <Search className="h-3.5 w-3.5 text-zinc-400" />
          <span className="text-sm text-zinc-400">Search</span>
        </div>
        <SettingsNavItem icon={UserIcon} label="Profile" active={tab === 'profile'} onClick={() => setTab('profile')} />
        <SettingsNavItem icon={Sun} label="Theme" active={tab === 'theme'} onClick={() => setTab('theme')} />
        <SettingsNavItem icon={Palette} label="Color" active={tab === 'color'} onClick={() => setTab('color')} />
        <button
          onClick={logout}
          className="mt-auto flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm text-red-500 hover:bg-surface-muted"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </aside>

      <div className="flex-1 overflow-y-auto p-8">
        {tab === 'profile' && (
          <div className="mx-auto max-w-lg rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-4 text-lg font-semibold text-zinc-800 dark:text-zinc-100">Profile</h2>

            <Field label="Profile picture">
              <Avatar name={user.fullName} size="lg" />
            </Field>
            <Field label="Email">
              <span className="text-sm text-zinc-500">{user.email || 'Guest session (no email)'}</span>
            </Field>
            <Field label="Full name">
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-48 rounded-md border border-border bg-transparent px-2.5 py-1.5 text-sm outline-none focus:border-accent"
              />
            </Field>
            <Field label="Title" hint="Your job title or role">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Designer"
                className="w-48 rounded-md border border-border bg-transparent px-2.5 py-1.5 text-sm outline-none focus:border-accent"
              />
            </Field>
            <Field label="Username" hint="One word, like a nickname or first name">
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-48 rounded-md border border-border bg-transparent px-2.5 py-1.5 text-sm outline-none focus:border-accent"
              />
            </Field>

            <div className="mt-4 flex justify-end">
              <button
                onClick={saveProfile}
                disabled={saving}
                className="rounded-lg bg-accent px-4 py-1.5 text-sm font-medium text-accent-fg disabled:opacity-60"
              >
                {saving ? 'Saving…' : 'Save changes'}
              </button>
            </div>

            <div className="mt-6 border-t border-border pt-4">
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200">Workspace access</p>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-zinc-400">Remove yourself from the workspace</span>
                <button className="text-sm text-red-500 hover:underline">Leave Workspace</button>
              </div>
            </div>
          </div>
        )}

        {tab === 'theme' && (
          <div className="mx-auto max-w-lg rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-4 text-lg font-semibold text-zinc-800 dark:text-zinc-100">Theme</h2>
            <div className="flex gap-3">
              {(['light', 'dark'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`flex-1 rounded-xl border p-4 text-left capitalize transition ${
                    theme === t ? 'border-accent ring-1 ring-accent' : 'border-border'
                  }`}
                >
                  <div className={`mb-3 h-16 w-full rounded-lg ${t === 'light' ? 'bg-zinc-100' : 'bg-zinc-800'}`} />
                  <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">{t}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === 'color' && (
          <div className="mx-auto max-w-lg rounded-2xl border border-border bg-surface p-6">
            <h2 className="mb-4 text-lg font-semibold text-zinc-800 dark:text-zinc-100">Color Mode</h2>
            <div className="grid grid-cols-3 gap-3">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColorMode(c.value)}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-4 transition ${
                    colorMode === c.value ? 'border-accent ring-1 ring-accent' : 'border-border'
                  }`}
                >
                  <span className={`h-8 w-8 rounded-full ${c.swatch}`} />
                  <span className="text-xs text-zinc-600 dark:text-zinc-300">{c.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SettingsNavItem({ icon: Icon, label, active, onClick }: { icon: any; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-medium ${
        active ? 'bg-accent/10 text-accent' : 'text-zinc-600 hover:bg-surface-muted dark:text-zinc-300'
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
      <div>
        <p className="text-sm text-zinc-700 dark:text-zinc-200">{label}</p>
        {hint && <p className="text-xs text-zinc-400">{hint}</p>}
      </div>
      {children}
    </div>
  );
}
