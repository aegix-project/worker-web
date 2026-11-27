import { demoMode } from '../../src/server/worker-service';
import { validNextPath } from '../../src/worker-routes';
import { LoginForm } from './login-form';

export default async function LoginPage({ searchParams }: {
  searchParams: Promise<{ next?: string }>;
}) {
  return <LoginForm next={validNextPath((await searchParams).next)} demoMode={demoMode} />;
}
