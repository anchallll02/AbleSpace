'use client';

import { useState } from 'react';
import { useAuth } from '@/components/AuthProvider';

export default function LoginPage() {
  const { loginAsGuest, loginWithGoogle } = useAuth();
  const [loading, setLoading] = useState<'guest' | 'google' | null>(null);
  const [error, setError] = useState('');

  const handleGuest = async () => {
    setError('');
    setLoading('guest');
    try {
      await loginAsGuest();
    } catch (e) {
      setError('Could not start guest session. Is the API running?');
    } finally {
      setLoading(null);
    }
  };

  // Simplified: in production this would use Google Identity Services
  // to get a verified ID token, then send it to POST /auth/google.
  const handleGoogle = async () => {
    const email = prompt('Demo Google login — enter an email:');
    if (!email) return;
    setError('');
    setLoading('google');
    try {
      await loginWithGoogle(email);
    } catch (e) {
      setError('Google login failed.');
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-muted px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
              <path d="M12 2 2 20h20L12 2z" />
            </svg>
          </div>
          <span className="text-sm font-medium text-zinc-800 dark:text-zinc-100">Pyramid</span>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm">
          <h1 className="text-center text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            Let&apos;s get back on track
          </h1>
          <p className="mt-1 text-center text-sm text-zinc-500 dark:text-zinc-400">
            Enter your email below to login to your account.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={handleGuest}
              disabled={loading !== null}
              className="w-full rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:opacity-60 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
            >
              {loading === 'guest' ? 'Starting session…' : 'Continue as Guest'}
            </button>

            <button
              onClick={handleGoogle}
              disabled={loading !== null}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-border py-2.5 text-sm font-medium text-zinc-800 transition hover:bg-surface-muted disabled:opacity-60 dark:text-zinc-100"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4">
                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.54-5.17 3.54-8.87z"/>
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3a7.4 7.4 0 0 1-4.05 1.14c-3.11 0-5.75-2.1-6.69-4.93H1.3v3.09A12 12 0 0 0 12 24z"/>
                <path fill="#FBBC05" d="M5.31 14.3a7.2 7.2 0 0 1 0-4.6V6.61H1.3a12 12 0 0 0 0 10.78z"/>
                <path fill="#EA4335" d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.44-3.44C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.3 6.61l4.01 3.09C6.25 6.87 8.89 4.77 12 4.77z"/>
              </svg>
              Login with Google
            </button>
          </div>

          {error && <p className="mt-4 text-center text-sm text-red-500">{error}</p>}

          <p className="mt-6 text-center text-xs text-zinc-400">
            By clicking continue, you agree to our{' '}
            <a className="underline">Terms of Service</a> and{' '}
            <a className="underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
