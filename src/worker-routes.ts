export const workerPaths = {
  worker_dashboard: '/worker',
  worker_my_alerts: '/worker/alerts',
  worker_id_status: '/worker/id-status',
  worker_safety_guidelines: '/worker/safety-guidelines',
  worker_profile: '/worker/profile',
} as const;

export const alertPath = (id: string) => `/worker/alerts/${encodeURIComponent(id)}`;

export function validNextPath(path: unknown) {
  if (typeof path === 'string' && (
    Object.values<string>(workerPaths).includes(path) || /^\/worker\/alerts\/[A-Za-z0-9_-]+$/.test(path)
  )) return path;
  return workerPaths.worker_dashboard;
}
