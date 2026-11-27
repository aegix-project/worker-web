'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bell, BookOpen, CreditCard, LayoutDashboard, LogOut, Moon, Sun, UserRound } from 'lucide-react';
import { useState } from 'react';
import { acknowledge, signOut } from '../../app/actions';
import { LanguageSelector, useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import type { WorkerState } from '../server/worker-service';
import { WorkerDashboardView } from '../views/worker/WorkerDashboardView';
import { MyAlertsView } from '../views/worker/MyAlertsView';
import { WorkerAlertDetailsView } from '../views/worker/WorkerAlertDetailsView';
import { SmartIdStatusView } from '../views/worker/SmartIdStatusView';
import { SafetyGuidelinesView } from '../views/worker/SafetyGuidelinesView';
import { WorkerProfileView } from '../views/worker/WorkerProfileView';
import { alertPath, workerPaths } from '../worker-routes';

const links = [
  { path: workerPaths.worker_dashboard, label: 'Dashboard', icon: LayoutDashboard, mobile: 'Home' },
  { path: workerPaths.worker_my_alerts, label: 'My Alerts', icon: Bell, mobile: 'Alerts' },
  { path: workerPaths.worker_id_status, label: 'Smart ID Status', icon: CreditCard, mobile: 'Smart ID' },
  { path: workerPaths.worker_safety_guidelines, label: 'Safety Guidelines', icon: BookOpen, mobile: 'Guidelines' },
  { path: workerPaths.worker_profile, label: 'My Profile', icon: UserRound, mobile: 'Profile' },
];

export function WorkerPortal({ state, section, alertId, demoMode }: {
  state: WorkerState;
  section?: string;
  alertId?: string;
  demoMode: boolean;
}) {
  const router = useRouter();
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [acknowledgedAlert, setAcknowledgedAlert] = useState<WorkerState['myAlerts'][number]>();
  const { user, myWorkerRecord } = state;
  const myAlerts = state.myAlerts.map((alert) => alert.id === acknowledgedAlert?.id ? acknowledgedAlert : alert);
  const currentPath = section ? `/worker/${section}` : workerPaths.worker_dashboard;
  const unseen = myAlerts.filter((alert) => alert.badgeStatus !== 'acknowledged').length;

  const onNavigate = (route: string) => {
    if (Object.hasOwn(workerPaths, route)) router.push(workerPaths[route as keyof typeof workerPaths]);
  };
  const onSelectAlert = (id: string) => router.push(alertPath(id));
  const onAcknowledge = async (id: string) => {
    const result = await acknowledge(id);
    if (result.incident) setAcknowledgedAlert(result.incident);
    return result.error;
  };

  const alert = myAlerts.find((item) => item.id === alertId);
  let content;
  switch (section) {
    case 'alerts':
      content = alert
        ? <WorkerAlertDetailsView key={alert.id} alert={alert} onAcknowledgeAlert={onAcknowledge} onNavigate={onNavigate} />
        : <MyAlertsView myAlerts={myAlerts} onSelectAlert={onSelectAlert} onNavigate={onNavigate} />;
      break;
    case 'id-status':
      content = <SmartIdStatusView currentUser={user} workerRecord={myWorkerRecord ?? undefined} myAlerts={myAlerts} />;
      break;
    case 'safety-guidelines':
      content = <SafetyGuidelinesView />;
      break;
    case 'profile':
      content = <WorkerProfileView currentUser={user} onLogout={signOut} demoMode={demoMode} />;
      break;
    default:
      content = <WorkerDashboardView currentUser={user} workerRecord={myWorkerRecord ?? undefined} myAlerts={myAlerts}
        onNavigate={onNavigate} onSelectAlert={onSelectAlert} />;
  }

  return (
    <div className="min-h-dvh">
      <a href="#worker-main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
        Skip to content
      </a>
      <header className="aegix-header sticky top-0 z-20 flex min-h-16 items-center justify-between gap-2 px-3 text-white shadow-sm sm:px-6">
        <Link href="/worker" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Image src="/assets/aistudio/image_e70d073d.png" width={34} height={34} alt="" className="shrink-0 rounded bg-white" />
          <span className="min-w-0">
            <span className="block text-sm font-extrabold tracking-widest sm:text-base">AEGIX</span>
            <span className="block truncate text-[10px] font-semibold text-slate-300 sm:text-xs">Worker Portal</span>
          </span>
        </Link>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {demoMode && <span className="hidden rounded bg-blue-950 px-2 py-1 text-xs text-blue-100 sm:inline">Demo</span>}
          <LanguageSelector />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            aria-pressed={theme === 'dark'}
            title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-600/80 text-white transition-colors hover:bg-[#163B5C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
          >
            {theme === 'light' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <Link href="/worker/alerts" aria-label={t('My Alerts')} data-no-translate="true"
            className="relative hidden rounded-md p-2 hover:bg-[#163B5C] sm:block">
            <Bell size={19} />
            {unseen > 0 && <span className="absolute end-1 top-1 h-2 w-2 rounded-full bg-amber-400" />}
          </Link>
        </div>
      </header>
      <div className="lg:grid lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[15rem_minmax(0,1fr)]">
        <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] flex-col border-e border-slate-200 bg-white lg:flex">
          <div className="min-w-0 border-b border-slate-100 p-5">
            <p className="truncate font-bold text-slate-900" data-no-translate="true">{user.name}</p>
            <p className="mt-1 font-mono text-xs text-slate-500">{user.workerId}</p>
          </div>
          <nav aria-label="Worker navigation" className="flex-1 space-y-1 overflow-y-auto p-3">
            {links.map(({ path, label, icon: Icon }) => (
              <Link key={path} href={path} aria-current={currentPath === path ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold ${currentPath === path
                  ? 'bg-blue-50 text-blue-800' : 'text-slate-600 hover:bg-slate-100'}`}>
                <Icon size={17} aria-hidden="true" className="shrink-0" />
                <span className="grow">{label}</span>
                {path === workerPaths.worker_my_alerts && unseen > 0 && (
                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-xs text-amber-900">{unseen}</span>
                )}
              </Link>
            ))}
          </nav>
          <form action={signOut} className="border-t border-slate-100 p-3">
            <button className="flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-100">
              <LogOut size={17} aria-hidden="true" /> Sign Out
            </button>
          </form>
        </aside>
        <main id="worker-main" className="min-w-0 pb-[calc(5rem+env(safe-area-inset-bottom))] lg:pb-8">
          {content}
        </main>
      </div>
      <nav aria-label="Worker navigation"
        className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-lg lg:hidden">
        {links.map(({ path, mobile, icon: Icon }) => (
          <Link key={path} href={path} aria-current={currentPath === path ? 'page' : undefined}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 px-0.5 py-2.5 text-center text-[10px] leading-tight sm:text-xs ${currentPath === path
              ? 'bg-blue-50 font-bold text-blue-800' : 'font-semibold text-slate-600 hover:bg-slate-50'}`}>
            <span className="relative">
              <Icon size={17} aria-hidden="true" />
              {path === workerPaths.worker_my_alerts && unseen > 0 && (
                <span className="absolute -end-1 -top-1 h-2 w-2 rounded-full bg-amber-500" />
              )}
            </span>
            <span>{mobile}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
