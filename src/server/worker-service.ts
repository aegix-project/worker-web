import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import type { Incident, User, WorkerRecord } from '../types';
import { demoAlerts, demoUsers, demoWorkers } from './demo-data';

export type WorkerState = {
  user: User;
  myAlerts: Incident[];
  myWorkerRecord: WorkerRecord | null;
};

export const sessionLifetime = 8 * 60 * 60;
export const demoMode = !process.env.AEGIX_API_URL;

const demoPassword = 'Safety#2026';
const upstreamUrl = process.env.AEGIX_API_URL;
type Session = { userId: string; expiresAt: number };
type Password = { salt: string; hash: Buffer };

const demoGlobal = globalThis as typeof globalThis & {
  aegixWorkerDemo?: {
    sessions: Map<string, Session>;
    passwords: Map<string, Password>;
    alerts: Incident[];
  };
};
const demo = demoGlobal.aegixWorkerDemo ??= {
  sessions: new Map(),
  passwords: new Map(),
  alerts: structuredClone(demoAlerts),
};

export class WorkerError extends Error {}

function isApprovedWorker(user: User | null | undefined): user is User {
  return user?.role === 'worker' && user.accountStatus === 'approved' && !!user.workerId;
}

function demoUserFor(token: string) {
  const session = demo.sessions.get(token);
  if (!session || session.expiresAt <= Date.now()) {
    demo.sessions.delete(token);
    return null;
  }
  return demoUsers.find((user) => user.id === session.userId) ?? null;
}

function passwordMatches(user: User, password: string) {
  const saved = demo.passwords.get(user.id);
  return saved
    ? timingSafeEqual(saved.hash, scryptSync(password, saved.salt, saved.hash.length))
    : password === demoPassword;
}

async function upstream<T>(path: string, method = 'GET', token?: string, body?: unknown) {
  let response: Response;
  try {
    response = await fetch(new URL(path, upstreamUrl), {
      method,
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new WorkerError('The AEGIX server is unavailable. Try again shortly.');
  }
  if (response.status === 401 || response.status === 403) return null;
  if (!response.ok) throw new WorkerError('The AEGIX server could not complete your request.');
  return await response.json() as T;
}

export async function loginWorker(identifier: string, password: string) {
  if (upstreamUrl) {
    const result = await upstream<{ user: User; token: string }>('/api/auth/login', 'POST', undefined, {
      identifier, password,
    });
    if (!result) return null;
    if (isApprovedWorker(result.user) && result.token) return result.token;
    if (result.token) await logoutWorker(result.token);
    return null;
  }
  const normalized = identifier.trim().toLowerCase();
  const user = demoUsers.find((candidate) =>
    [candidate.email, candidate.username, candidate.name].some((value) => value?.toLowerCase() === normalized)
  );
  if (!isApprovedWorker(user) || !passwordMatches(user, password)) return null;
  const now = Date.now();
  for (const [token, session] of demo.sessions) {
    if (session.expiresAt <= now) demo.sessions.delete(token);
  }
  const token = randomBytes(32).toString('hex');
  demo.sessions.set(token, { userId: user.id, expiresAt: now + sessionLifetime * 1000 });
  return token;
}

export async function logoutWorker(token: string) {
  if (upstreamUrl) {
    await upstream('/api/auth/logout', 'POST', token);
  } else {
    demo.sessions.delete(token);
  }
}

export async function readWorkerState(token: string): Promise<WorkerState | null> {
  if (upstreamUrl) {
    const state = await upstream<WorkerState>('/api/state', 'GET', token);
    if (!isApprovedWorker(state?.user) || !state || !Array.isArray(state.myAlerts)) return null;
    return {
      user: state.user,
      myAlerts: state.myAlerts.filter((alert) => alert.workerId === state.user.workerId),
      myWorkerRecord: state.myWorkerRecord?.workerId === state.user.workerId ? state.myWorkerRecord : null,
    };
  }
  const user = demoUserFor(token);
  if (!isApprovedWorker(user)) return null;
  return {
    user,
    myAlerts: demo.alerts.filter((alert) => alert.workerId === user.workerId),
    myWorkerRecord: demoWorkers.find((record) => record.workerId === user.workerId) ?? null,
  };
}

export async function acknowledgeWorkerAlert(token: string, id: string) {
  if (upstreamUrl) {
    const state = await readWorkerState(token);
    const alert = state?.myAlerts.find((item) => item.id === id);
    if (!alert || alert.badgeStatus === 'acknowledged') return alert ?? null;
    const result = await upstream<{ incident: Incident }>(
      `/api/incidents/${encodeURIComponent(id)}/acknowledge`, 'POST', token,
    );
    return result?.incident?.id === id && result.incident.workerId === state?.user.workerId
      ? result.incident : null;
  }
  const user = demoUserFor(token);
  if (!isApprovedWorker(user)) return null;
  const alert = demo.alerts.find((item) => item.id === id && item.workerId === user.workerId);
  if (!alert) return null;
  if (alert.badgeStatus !== 'acknowledged') {
    alert.badgeStatus = 'acknowledged';
    alert.badgeAcknowledgedAt = new Date().toISOString().replace('T', ' ').slice(0, 19);
  }
  return { ...alert };
}

export function changeDemoPassword(token: string, current: string, next: string) {
  if (!demoMode) throw new WorkerError('Contact your AEGIX administrator to change your password.');
  const user = demoUserFor(token);
  if (!isApprovedWorker(user)) throw new WorkerError('Sign in again to change your password.');
  if (!passwordMatches(user, current)) throw new WorkerError('The current password is incorrect.');
  const salt = randomBytes(16).toString('hex');
  demo.passwords.set(user.id, { salt, hash: scryptSync(next, salt, 64) });
}
