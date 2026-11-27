'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import type { Incident } from '../src/types';
import { validNextPath } from '../src/worker-routes';
import { workerCookie, workerToken } from '../src/server/session';
import {
  acknowledgeWorkerAlert, changeDemoPassword, loginWorker, logoutWorker, sessionLifetime, WorkerError,
} from '../src/server/worker-service';

export async function signIn(_state: string, form: FormData) {
  const identifier = form.get('identifier');
  const password = form.get('password');
  if (typeof identifier !== 'string' || typeof password !== 'string' ||
      !identifier.trim() || !password || identifier.length > 254 || password.length > 256) {
    return 'Enter your work email or username and password.';
  }

  let token: string | null;
  try {
    token = await loginWorker(identifier, password);
  } catch (error) {
    return error instanceof WorkerError ? error.message : 'Sign-in is currently unavailable.';
  }
  if (!token) return 'Sign-in failed. Check your credentials and worker account approval.';
  (await cookies()).set(workerCookie, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: sessionLifetime,
  });
  redirect(validNextPath(form.get('next')));
}

export async function signOut() {
  const token = await workerToken();
  if (token) {
    try {
      await logoutWorker(token);
    } catch {
      // Clear the local session even when the upstream service is unreachable.
    }
  }
  (await cookies()).delete(workerCookie);
  redirect('/login');
}

export async function acknowledge(id: string): Promise<{ incident?: Incident; error?: string }> {
  const token = await workerToken();
  if (!token) return { error: 'Sign in again to acknowledge this alert.' };
  if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{1,100}$/.test(id)) return { error: 'Alert unavailable.' };
  try {
    const incident = await acknowledgeWorkerAlert(token, id);
    return incident ? { incident } : { error: 'The alert is unavailable for this account.' };
  } catch (error) {
    return { error: error instanceof WorkerError ? error.message : 'Unable to acknowledge the alert.' };
  }
}

export async function updatePassword(_state: { message: string; success?: boolean }, form: FormData) {
  const token = await workerToken();
  if (!token) return { message: 'Sign in again to change your password.' };
  const current = form.get('current');
  const next = form.get('next');
  const confirmation = form.get('confirmation');
  if (typeof current !== 'string' || typeof next !== 'string' || current.length > 256 ||
      next.length < 8 || next.length > 128 || next !== confirmation) {
    return { message: 'Enter your current password and matching new passwords of 8–128 characters.' };
  }
  try {
    changeDemoPassword(token, current, next);
    return { message: 'Demo password updated.', success: true };
  } catch (error) {
    return { message: error instanceof WorkerError ? error.message : 'Unable to update the password.' };
  }
}
