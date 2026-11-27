/**
 * AEGIX - Worker Alert Details (worker/alert-details.html)
 * Worker incident inspection and badge acknowledgment. Strictly no confirmation/rejection controls.
 */

import React, { useState } from 'react';
import { Incident } from '../../types';
import { SeverityBadge, BadgeAlertStatusBadge } from '../../components/common/StatusBadges';

interface WorkerAlertDetailsViewProps {
  alert: Incident;
  onAcknowledgeAlert: (id: string) => Promise<string | undefined>;
  onNavigate: (route: string) => void;
}

export const WorkerAlertDetailsView: React.FC<WorkerAlertDetailsViewProps> = ({
  alert,
  onAcknowledgeAlert,
  onNavigate
}) => {
  const acknowledged = alert.badgeStatus === 'acknowledged';
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();

  const handleAcknowledge = async () => {
    setPending(true);
    setError(undefined);
    try {
      setError(await onAcknowledgeAlert(alert.id));
    } catch {
      setError('Could not acknowledge the alert. Please try again.');
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
      
      {/* Breadcrumb */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <button
          onClick={() => onNavigate('worker_my_alerts')}
          className="aegix-accent text-xs font-mono hover:underline cursor-pointer"
        >
          ← Back to My Alerts
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-mono">Incident:</span>
          <span className="font-mono font-bold text-slate-900 text-xs">{alert.id}</span>
        </div>
      </div>

      {/* Main Alert Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
        
        {/* Header Strip */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 capitalize">
                {alert.type.replace(/_/g, ' ')}
              </h1>
              <SeverityBadge severity={alert.severity} />
            </div>
            <p className="text-xs text-slate-500">
              Recorded at {alert.timestamp} on {alert.cameraName}
            </p>
          </div>
          <BadgeAlertStatusBadge status={alert.badgeStatus} />
        </div>

        {/* Action Callout Box */}
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg space-y-1">
          <span className="text-xs font-bold text-amber-950 uppercase font-mono tracking-wider">
            Required Safety Protocol:
          </span>
          <p className="text-sm font-semibold text-amber-900 leading-relaxed">
            {alert.recommendedAction}
          </p>
        </div>

        {/* Evidence Frame Simulation */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-700 block">
            CCTV Keyframe Observation
          </span>
          <div className="bg-slate-950 rounded-lg p-4 text-center min-h-[220px] flex flex-col items-center justify-center relative overflow-hidden border border-slate-800">
            {/* Visual bounding box */}
            <div className="border-2 border-red-500 rounded p-4 bg-red-950/30 max-w-sm w-full">
              <span className="bg-red-600 text-white font-mono text-[10px] font-bold px-1.5 py-0.5 rounded -mt-6 block self-start">
                OPTICAL DETECTION [{alert.aiConfidence}% CONFIDENCE]
              </span>
              <p className="text-xs text-slate-200 font-mono mt-2">
                Camera: {alert.cameraName}
              </p>
              <p className="text-[11px] text-slate-400 font-mono">
                Zone: {alert.zone}
              </p>
            </div>
            <span className="text-[10px] text-slate-500 font-mono mt-3">
              CCTV KEYFRAME SENSOR DATA LOGGED SECURELY
            </span>
          </div>
        </div>

        {/* Smart Safety ID Hardware Delivery Life-Cycle */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-3 text-xs">
          <h2 className="font-bold text-slate-900 uppercase font-mono tracking-wider text-[11px]">
            Smart Safety ID Badge Communication
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <span className="text-slate-500 block text-[11px]">Transmission Time</span>
              <span className="font-mono font-semibold text-slate-800">{alert.badgeDeliveredAt || 'Immediate Dispatch'}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Haptic Response</span>
              <span className="font-mono font-semibold text-blue-700">Level 2 Vibration (1.5s)</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[11px]">Acknowledgment Status</span>
              <span className={`font-mono font-bold ${acknowledged ? 'text-emerald-600' : 'text-amber-600'}`}>
                {acknowledged ? '✓ ACKNOWLEDGED' : 'PENDING WORKER RECEIPT'}
              </span>
            </div>
          </div>
        </div>

        {/* Worker Acknowledgment Control */}
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500">
            {acknowledged ? (
              <span className="text-emerald-700 font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                You have confirmed receipt of this safety alert. Safe working!
              </span>
            ) : (
              <span>
                Please rectify your protective gear and acknowledge receipt.
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!acknowledged && (
              <button
                onClick={handleAcknowledge}
                disabled={pending}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-md shadow-sm transition-colors cursor-pointer flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                {pending ? 'Acknowledging…' : 'Acknowledge Alert on Badge'}
              </button>
            )}
            <button
              onClick={() => onNavigate('worker_safety_guidelines')}
              className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-md border border-slate-200 cursor-pointer"
            >
              View Guidelines
            </button>
          </div>
        </div>

        {/* Explicit Role Boundary Notice */}
        <div className="text-[11px] text-slate-400 italic text-center pt-2 border-t border-slate-100">
          Notice: Worker accounts do not have permission to confirm or reject AI detections. Formal incident determinations are audited by certified safety officers.
        </div>

      </div>

    </div>
  );
};
