/**
 * AEGIX - Smart Safety ID Status (worker/id-status.html)
 * Wearable badge hardware diagnostics, battery health, and prototype haptic alert test.
 */

import React, { useState } from 'react';
import { User, WorkerRecord, Incident } from '../../types';

interface SmartIdStatusViewProps {
  currentUser: User;
  workerRecord?: WorkerRecord;
  myAlerts: Incident[];
}

export const SmartIdStatusView: React.FC<SmartIdStatusViewProps> = ({
  currentUser,
  workerRecord,
  myAlerts
}) => {
  const [isSimulatingAlert, setIsSimulatingAlert] = useState(false);
  const [testResult, setTestResult] = useState<string | null>(null);

  const badgeId = workerRecord?.badgeId || 'Badge unavailable';
  const battery = workerRecord?.badgeBattery ?? 0;
  const latestAlert = myAlerts[0];

  const handleTriggerTestAlert = () => {
    setIsSimulatingAlert(true);
    setTestResult(null);

    setTimeout(() => {
      setIsSimulatingAlert(false);
      setTestResult('Demo complete. Simulated two 800ms vibration pulses and an amber LED blink.');
    }, 1200);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
      
      {/* Title */}
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Smart Safety ID Wearable Status
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Hardware telemetry, battery management, and radio connectivity link for your electronic safety badge.
        </p>
      </div>

      {/* Main Hardware Display Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
        
        {/* Hardware Identity & Battery Strip */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div className="flex min-w-0 items-center gap-4">
            {/* Visual Badge Device Icon */}
            <div className="w-16 h-20 shrink-0 rounded-lg bg-[#0B1F33] text-white flex flex-col justify-between p-2 shadow-md border border-slate-700">
              <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono">
                <img
                  src="/assets/aistudio/image_e70d073d.png"
                  alt="AEGIX Official Logo"
                  className="w-5 h-5 rounded-xs bg-white p-0.5 object-contain"
                />
                <span className={`w-1.5 h-1.5 rounded-full ${workerRecord?.badgeStatus === 'online' ? 'bg-emerald-400' : 'bg-slate-400'}`} />
              </div>
              <div className="text-center font-mono font-bold text-[10px] text-blue-300">
                {currentUser.workerId}
              </div>
              <div className="w-full bg-slate-800 rounded-xs h-1">
                <div className="bg-emerald-400 h-1 rounded-xs" style={{ width: `${battery}%` }} />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="break-words text-xl font-bold text-slate-900">
                  {badgeId}
                </h2>
                <span className="px-2 py-0.5 rounded text-xs font-mono font-bold text-slate-700 bg-slate-100 border border-slate-200 uppercase">
                  {workerRecord?.badgeStatus.replace(/_/g, ' ') ?? 'Unavailable'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Assigned Wearer: <strong className="text-slate-800">{currentUser.name}</strong> ({currentUser.workerId})
              </p>
              <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                Network: 868MHz LoRa Mesh Node #42 · Firmware v2.1.8-SEC
              </p>
            </div>
          </div>

          {/* Battery Status */}
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-right w-full sm:w-auto">
            <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
              Remaining Battery Cell
            </span>
            <span className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
              {workerRecord ? `${battery}%` : '—'}
            </span>
            <div className="w-full sm:w-28 bg-slate-200 rounded-full h-2 mt-1">
              <div
                className={`h-2 rounded-full ${battery < 20 ? 'bg-red-500' : 'bg-emerald-500'}`}
                style={{ width: `${battery}%` }}
              />
            </div>
          </div>
        </div>

        {/* Diagnostics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono break-words">
          <div className="p-3 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-400 block text-[10px]">MESH LINK RSSI</span>
            <span className="font-bold text-slate-800">Unavailable</span>
          </div>
          <div className="p-3 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-400 block text-[10px]">LAST HEARTBEAT</span>
            <span className="font-bold text-slate-800">{workerRecord?.lastSyncTime ?? 'Unavailable'}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-400 block text-[10px]">HAPTIC MOTOR</span>
            <span className="font-bold text-slate-800">Unavailable</span>
          </div>
          <div className="p-3 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-400 block text-[10px]">CHARGING CRADLE</span>
            <span className="font-bold text-slate-800">Unavailable</span>
          </div>
        </div>

        {/* Latest Alert Dispatched to Badge */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2 text-xs">
          <span className="font-bold text-slate-900 uppercase font-mono tracking-wider text-[11px] block">
            Most Recent Alert Dispatched to Badge
          </span>
          {latestAlert ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-bold text-slate-800 capitalize">
                  {latestAlert.type.replace(/_/g, ' ')}
                </span>
                <span className="text-slate-500 font-mono text-[11px] ml-2">
                  ({latestAlert.timestamp})
                </span>
                <p className="text-slate-600 text-[11px] mt-0.5">
                  {latestAlert.recommendedAction}
                </p>
              </div>
              <span className="font-mono text-emerald-700 font-bold self-start sm:self-center">
                Status: {latestAlert.badgeStatus.toUpperCase()}
              </span>
            </div>
          ) : (
            <p className="text-slate-500 italic">No alerts dispatched to this badge today.</p>
          )}
        </div>

        {/* Test Alert Simulator Button */}
        <div className="p-4 bg-blue-50/70 border border-blue-200 rounded-lg space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-bold text-blue-950 uppercase font-mono tracking-wider">
                Badge Haptic &amp; LED Operational Test
              </h3>
              <p className="text-xs text-blue-800">
                Simulate a vibration and warning light in the portal.
              </p>
            </div>
            <span className="text-[10px] font-mono bg-blue-200/80 text-blue-900 font-bold px-2 py-0.5 rounded">
              PROTOTYPE DEMONSTRATION
            </span>
          </div>

          <button
            onClick={handleTriggerTestAlert}
            disabled={isSimulatingAlert}
            className="aegix-primary px-4 py-2 hover:bg-blue-600 text-white font-bold text-xs rounded transition-colors cursor-pointer flex items-center gap-2 shadow-xs"
          >
            {isSimulatingAlert ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4" stroke="currentColor" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Simulating Badge Signal...
              </>
            ) : (
              '⚡ Trigger Haptic Test Alert'
            )}
          </button>

          {testResult && (
            <div className="p-3 bg-white rounded border border-blue-200 text-xs text-blue-900 font-mono">
              ✓ {testResult}
            </div>
          )}
        </div>

        {/* Troubleshooting Guidance */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2 text-xs text-slate-600">
          <h3 className="font-bold text-slate-900">
            Troubleshooting Your Smart Safety ID Badge
          </h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>If the status LED flashes amber rapidly, battery is below 15%. Return badge to Bay A charging cradle at shift break.</li>
            <li>If badge vibrates unexpectedly, stop work and inspect your helmet buckle or vest reflective striping.</li>
            <li>Press the center physical button once to acknowledge an active safety warning.</li>
          </ul>
        </div>

      </div>

    </div>
  );
};
