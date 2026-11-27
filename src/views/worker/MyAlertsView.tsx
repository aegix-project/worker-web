/**
 * AEGIX - My Alerts (worker/my-alerts.html)
 * Worker personal alert feed with status filters and acknowledgment tracking.
 */

import React, { useState } from 'react';
import { Incident } from '../../types';
import { SeverityBadge, BadgeAlertStatusBadge } from '../../components/common/StatusBadges';

interface MyAlertsViewProps {
  myAlerts: Incident[];
  onSelectAlert: (id: string) => void;
  onNavigate: (route: string) => void;
}

export const MyAlertsView: React.FC<MyAlertsViewProps> = ({
  myAlerts,
  onSelectAlert,
  onNavigate
}) => {
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = myAlerts.filter(a => {
    const matchesType = typeFilter === 'all' || a.type === typeFilter;
    const matchesStatus = statusFilter === 'all' || a.badgeStatus === statusFilter;
    return matchesType && matchesStatus;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Safety Alerts &amp; Badge Logs
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Personal incident notifications dispatched to your wearable Smart Safety ID badge.
          </p>
        </div>

        <button
          onClick={() => onNavigate('worker_safety_guidelines')}
          className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-md transition-colors cursor-pointer self-start sm:self-auto"
        >
          Review PPE Guidelines
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold">Violation Type:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded text-slate-800 focus:ring-1 focus:ring-blue-600"
            >
              <option value="all">All Types ({myAlerts.length})</option>
              <option value="missing_helmet">Missing Hard Hat</option>
              <option value="missing_vest">Missing Hi-Vis Vest</option>
              <option value="missing_gloves">Missing Cut Gloves</option>
              <option value="restricted_zone_entry">Restricted Zone</option>
              <option value="fall_detected">Fall Detection</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500 font-semibold">Delivery State:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-2 py-1.5 bg-slate-50 border border-slate-300 rounded text-slate-800 focus:ring-1 focus:ring-blue-600"
            >
              <option value="all">All States</option>
              <option value="received_by_badge">Pending Acknowledgment</option>
              <option value="acknowledged">Acknowledged</option>
              <option value="sent">Dispatched</option>
            </select>
          </div>
        </div>

        <span className="font-mono text-slate-400 text-[11px]">
          Showing {filtered.length} of {myAlerts.length} Personal Alerts
        </span>
      </div>

      {/* Alerts List */}
      {filtered.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-lg border border-slate-200 shadow-xs space-y-2 text-slate-500">
          <svg className="w-12 h-12 text-slate-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="font-bold text-slate-800 text-sm">No safety alerts match this selection.</p>
          <p className="text-xs">You have zero unread safety violations in this category.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(alert => (
            <div
              key={alert.id}
              onClick={() => onSelectAlert(alert.id)}
              className="bg-white p-5 rounded-lg border border-slate-200 hover:border-slate-300 shadow-xs cursor-pointer transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono font-bold text-xs text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                    {alert.id}
                  </span>
                  <span className="font-bold text-slate-900 text-sm capitalize">
                    {alert.type.replace(/_/g, ' ')}
                  </span>
                  <SeverityBadge severity={alert.severity} />
                  <span className="text-slate-400 font-mono text-[11px]">
                    {alert.timestamp}
                  </span>
                </div>

                <p className="text-xs text-slate-600">
                  <strong className="text-slate-700">Location:</strong> {alert.cameraName} ({alert.zone})
                </p>

                <p className="text-xs text-slate-600">
                  <strong className="text-slate-700">Action:</strong> {alert.recommendedAction}
                </p>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                <BadgeAlertStatusBadge status={alert.badgeStatus} />
                <span className="aegix-accent text-xs font-semibold group-hover:underline">
                  Inspect &amp; Acknowledge →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
