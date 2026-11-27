'use client';

import Image from 'next/image';
import { useActionState } from 'react';
import { LanguageSelector } from '../../src/i18n/LanguageContext';
import { signIn } from '../actions';

export function LoginForm({ next, demoMode }: { next: string; demoMode: boolean }) {
  const [message, action, pending] = useActionState(signIn, '');
  const input = 'w-full rounded-md border border-slate-300 px-3 py-2.5 text-sm focus:border-blue-600 focus:outline-2 focus:outline-blue-600';
  return (
    <div className="min-h-dvh">
      <header className="aegix-header flex items-center justify-between px-4 py-3 text-white sm:px-8">
        <span className="font-extrabold tracking-widest">AEGIX</span>
        <LanguageSelector />
      </header>
      <main className="mx-auto max-w-md px-4 py-12 sm:py-20">
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <Image src="/assets/aistudio/image_e70d073d.png" width={52} height={52} alt="" />
          <div>
            <h1 className="text-2xl font-extrabold">Worker Portal</h1>
            <p className="mt-1 text-sm text-slate-600">Sign in to view your safety alerts and Smart Safety ID.</p>
          </div>
          <form action={action} className="space-y-4">
            <input type="hidden" name="next" value={next} />
            <label className="block space-y-1 text-sm font-semibold">
              <span>Work email or username</span>
              <input name="identifier" autoComplete="username" required maxLength={254} className={input} />
            </label>
            <label className="block space-y-1 text-sm font-semibold">
              <span>Password</span>
              <input name="password" type="password" autoComplete="current-password" required maxLength={256} className={input} />
            </label>
            {message && <p role="alert" className="text-sm text-red-700">{message}</p>}
            <button disabled={pending} className="aegix-primary w-full rounded-md px-4 py-2.5 font-bold text-white disabled:opacity-60">
              {pending ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
          {demoMode && (
            <div className="rounded-md bg-blue-50 p-3 text-xs leading-relaxed text-slate-700">
              <p className="font-semibold">Demo account</p>
              <p data-no-translate="true">worker@aegix.local · Safety#2026</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
