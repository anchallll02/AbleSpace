'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ListTodo, FolderKanban, ChevronsUpDown, Sun, Moon, Palette, Settings, LogOut } from 'lucide-react';
import { Avatar } from './Avatar';
import { useAuth } from './AuthProvider';
import { useTheme } from './ThemeProvider';
import type { ColorMode } from '@/lib/types';

const COLOR_OPTIONS: { value: ColorMode; label: string; swatch: string }[] = [
  { value: 'amber', label: 'Amber', swatch: 'bg-amber-500' },
  { value: 'blue', label: 'Blue', swatch: 'bg-blue-600' },
  { value: 'pink', label: 'Pink', swatch: 'bg-pink-600' },
  { value: 'rose', label: 'Rose', swatch: 'bg-rose-600' },
  { value: 'emerald', label: 'Emerald', swatch: 'bg-emerald-600' },
  { value: 'black', label: 'Black', swatch: 'bg-zinc-900' },
];

const NAV = [
  { href: '/tasks', label: 'Tasks', Icon: ListTodo },
  { href: '/projects', label: 'Projects', Icon: FolderKanban },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const { theme, setTheme, colorMode, setColorMode } = useTheme();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sub, setSub] = useState<'theme' | 'color' | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
        setSub(null);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  if (!user) return null;

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-border bg-surface">
      <div className="relative border-b border-border p-3" ref={menuRef}>
        <button
          onClick={() => {
            setMenuOpen((v) => !v);
            setSub(null);
          }}
          className="flex w-full items-center gap-2 rounded-lg p-1.5 text-left hover:bg-surface-muted"
        >
          <Avatar name={user.fullName} size="sm" />
          <span className="flex-1 truncate text-sm font-medium text-zinc-800 dark:text-zinc-100">
            {user.fullName}
          </span>
          <ChevronsUpDown className="h-3.5 w-3.5 text-zinc-400" />
        </button>

        {menuOpen && (
          <div className="absolute left-3 top-16 z-20 w-56 rounded-xl border border-border bg-surface p-1.5 shadow-lg">
            {sub === null && (
              <>
                <div className="flex items-center gap-2 border-b border-border px-2 py-2">
                  <Avatar name={user.fullName} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-800 dark:text-zinc-100">{user.fullName}</p>
                    <p className="truncate text-xs text-zinc-400">{user.email || 'Guest session'}</p>
                  </div>
                </div>
                <MenuButton icon={theme === 'dark' ? Moon : Sun} label="Change Theme" onClick={() => setSub('theme')} />
                <MenuButton icon={Palette} label="Color Mode" onClick={() => setSub('color')} />
                <Link
                  href="/settings"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-zinc-700 hover:bg-surface-muted dark:text-zinc-200"
                >
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
                <MenuButton icon={LogOut} label="Log out" onClick={logout} />
              </>
            )}

            {sub === 'theme' && (
              <>
                <p className="px-2 py-1 text-xs font-medium text-zinc-400">Theme</p>
                {(['light', 'dark'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm capitalize hover:bg-surface-muted"
                  >
                    <span className="flex items-center gap-2">
                      {t === 'light' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                      {t}
                    </span>
                    {theme === t && <span className="text-accent">✓</span>}
                  </button>
                ))}
              </>
            )}

            {sub === 'color' && (
              <>
                <p className="px-2 py-1 text-xs font-medium text-zinc-400">Color Mode</p>
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setColorMode(c.value)}
                    className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm hover:bg-surface-muted"
                  >
                    <span className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${c.swatch}`} />
                      {c.label}
                    </span>
                    {colorMode === c.value && <span className="text-accent">✓</span>}
                  </button>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      <p className="px-4 pt-4 text-xs font-medium text-zinc-400">Workspace</p>
      <nav className="flex flex-col gap-0.5 p-2">
        {NAV.map(({ href, label, Icon }) => {
          const active = pathname?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium transition ${
                active
                  ? 'bg-accent/10 text-accent'
                  : 'text-zinc-600 hover:bg-surface-muted dark:text-zinc-300'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

function MenuButton({ icon: Icon, label, onClick }: { icon: any; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm text-zinc-700 hover:bg-surface-muted dark:text-zinc-200"
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}
