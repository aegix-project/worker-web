import { cookies } from 'next/headers';

export const workerCookie = 'aegix_worker_session';

export async function workerToken() {
  return (await cookies()).get(workerCookie)?.value;
}
