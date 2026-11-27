/**
 * AEGIX - Worker Dashboard (worker/dashboard.html)
 * Worker personal safety portal, wearable battery telemetry, and zone status.
 */

import React from 'react';
import { User, Incident, WorkerRecord } from '../../types';
import { SeverityBadge, BadgeAlertStatusBadge } from '../../components/common/StatusBadges';

interface WorkerDashboardViewProps {
  currentUser: User;
  workerRecord?: WorkerRecord;
  myAlerts: Incident[];
  onNavigate: (route: string) => void;
  onSelectAlert: (id: string) => void;
}

export const WorkerDashboardView: React.FC<WorkerDashboardViewProps> = ({
  currentUser,
  workerRecord,
  myAlerts,
  onNavigate,
  onSelectAlert
}) => {
  const activeAlert = myAlerts.find(a => a.badgeStatus !== 'acknowledged');
  const batteryPct = workerRecord?.badgeBattery ?? 0;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0B1F33] to-[#163B5C] rounded-xl p-6 text-white shadow-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/image_e70d073d.png"
              alt="AEGIX Official Logo"
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white p-1 object-contain shadow-md shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono bg-blue-500/30 text-blue-200 px-2.5 py-0.5 rounded border border-blue-400/30 font-semibold">
                  WORKER ID: {currentUser.workerId}
                </span>
                <span className="text-xs text-slate-300">
                  {currentUser.department}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold mt-2 text-white tracking-tight">
                Welcome back, {currentUser.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Active Shift Station: <strong className="text-white">{currentUser.assignedZone}</strong>
              </p>
            </div>
          </div>

          {/* Smart Badge Pill */}
          <div className="bg-black/30 backdrop-blur-xs p-3.5 rounded-lg border border-slate-700/80 text-xs font-mono shrink-0">
            <div className="flex items-center justify-between gap-3 mb-1">
              <span className="text-slate-400">SMART SAFETY ID:</span>
              <span className="text-slate-200 font-bold uppercase">
                {workerRecord?.badgeStatus.replace(/_/g, ' ') ?? 'Unavailable'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-24 bg-slate-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${batteryPct < 20 ? 'bg-red-500' : 'bg-emerald-400'}`}
                  style={{ width: `${batteryPct}%` }}
                />
              </div>
              <span className="font-bold text-white">{workerRecord ? `${batteryPct}% Battery` : 'No battery data'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Current Safety Status Banner */}
      {activeAlert ? (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-lg shrink-0">
              ⚠
            </div>
            <div>
              <h2 className="text-base font-bold text-amber-950">
                Active Safety Alert on Your Badge: {activeAlert.type.replace(/_/g, ' ').toUpperCase()}
              </h2>
              <p className="text-xs text-amber-800">
                Detected at {activeAlert.timestamp} on {activeAlert.cameraName}
              </p>
            </div>
          </div>

          <div className="p-3 bg-white rounded-lg border border-amber-200 text-xs text-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="font-bold text-slate-900 block mb-0.5">Recommended Safety Action:</span>
              <p className="text-slate-600">{activeAlert.recommendedAction}</p>
            </div>
            <button
              onClick={() => onSelectAlert(activeAlert.id)}
              className="aegix-primary px-4 py-2 hover:bg-blue-600 text-white font-bold text-xs rounded transition-colors whitespace-nowrap cursor-pointer shadow-xs"
            >
              View &amp; Acknowledge Alert →
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex items-center gap-4 text-emerald-900 shadow-xs">
          <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
            ✓
          </div>
          <div>
            <h2 className="text-sm font-bold text-emerald-950">
              Shift Status Nominal — Zero Active Safety Warnings
            </h2>
            <p className="text-xs text-emerald-800">
              Your PPE compliance is verified across active CCTV camera zones. Safe working condition confirmed.
            </p>
          </div>
        </div>
      )}

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <button
          onClick={() => onNavigate('worker_my_alerts')}
          className="bg-white p-5 rounded-lg border border-slate-200 hover:border-slate-300 shadow-xs text-left transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-50 aegix-accent flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <h2 className="text-sm font-bold text-slate-900">
            My Safety Alerts ({myAlerts.length})
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Review past notifications and badge delivery confirmations.
          </p>
        </button>

        <button
          onClick={() => onNavigate('worker_safety_guidelines')}
          className="bg-white p-5 rounded-lg border border-slate-200 hover:border-slate-300 shadow-xs text-left transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h2 className="text-sm font-bold text-slate-900">
            PPE Safety Guidelines
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Zone mandatory gear, fall precautions, and emergency guidelines.
          </p>
        </button>

        <button
          onClick={() => onNavigate('worker_id_status')}
          className="bg-white p-5 rounded-lg border border-slate-200 hover:border-slate-300 shadow-xs text-left transition-all cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
            </svg>
          </div>
          <h2 className="text-sm font-bold text-slate-900">
            Smart Safety ID Status
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Check wearable hardware battery, sync time, and test vibration alert.
          </p>
        </button>

      </div>

      {/* Recent Alerts Feed for This Worker */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Recent Personal Safety Notifications
            </h2>
            <p className="text-xs text-slate-500">
              Only alerts dispatched to your Smart Safety ID badge
            </p>
          </div>
          <button
            onClick={() => onNavigate('worker_my_alerts')}
            className="aegix-accent text-xs font-semibold hover:underline cursor-pointer"
          >
            All Alerts →
          </button>
        </div>

        {myAlerts.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">
            No incidents recorded for your account. Keep up the high safety standard!
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {myAlerts.slice(0, 3).map(alert => (
              <div
                key={alert.id}
                onClick={() => onSelectAlert(alert.id)}
                className="p-4 hover:bg-slate-50 cursor-pointer transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-900 text-sm capitalize">
                      {alert.type.replace(/_/g, ' ')}
                    </span>
                    <SeverityBadge severity={alert.severity} />
                    <span className="font-mono text-xs text-slate-400">
                      {alert.timestamp}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">
                    Location: {alert.cameraName} ({alert.zone})
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">
                    {alert.recommendedAction}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                  <BadgeAlertStatusBadge status={alert.badgeStatus} />
                  <span className="aegix-accent text-xs font-semibold">
                    View Details →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
