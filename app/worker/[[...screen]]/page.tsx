import { notFound, redirect } from 'next/navigation';
import { workerToken } from '../../../src/server/session';
import { demoMode, readWorkerState, WorkerError } from '../../../src/server/worker-service';
import { alertPath, workerPaths } from '../../../src/worker-routes';
import { WorkerPortal } from '../../../src/components/worker-portal';

export default async function WorkerPage({ params }: { params: Promise<{ screen?: string[] }> }) {
  const parts = (await params).screen ?? [];
  const [section, alertId] = parts;
  const path = parts.length === 0
    ? workerPaths.worker_dashboard
    : parts.length === 1 && ['alerts', 'id-status', 'safety-guidelines', 'profile'].includes(section)
      ? `/worker/${section}`
      : parts.length === 2 && section === 'alerts' && /^[A-Za-z0-9_-]{1,100}$/.test(alertId)
        ? alertPath(alertId)
        : null;
  if (!path) notFound();
  const token = await workerToken();
  if (!token) redirect(`/login?next=${encodeURIComponent(path)}`);

  let state;
  try {
    state = await readWorkerState(token);
  } catch (error) {
    return (
      <main className="mx-auto max-w-xl p-8">
        <h1 className="text-xl font-bold">Worker Portal Unavailable</h1>
        <p className="my-3 text-sm text-slate-600">
          {error instanceof WorkerError ? error.message : 'Refresh the page to try again.'}
        </p>
        <a className="font-semibold text-blue-700 underline" href={path}>Try Again</a>
      </main>
    );
  }
  if (!state) redirect(`/login?next=${encodeURIComponent(path)}`);
  if (alertId && !state.myAlerts.some((alert) => alert.id === alertId)) notFound();

  return <WorkerPortal key={path} state={state} section={section} alertId={alertId} demoMode={demoMode} />;
}
