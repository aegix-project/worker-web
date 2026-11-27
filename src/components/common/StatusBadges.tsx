/**
 * AEGIX - Semantic Status Badges & Indicators
 * Enforces accessible text labels paired with colors.
 */

import React from 'react';
import { SeverityLevel, ReviewStatus, BadgeAlertStatus, StreamStatus } from '../../types';

export const SeverityBadge: React.FC<{ severity: SeverityLevel }> = ({ severity }) => {
  switch (severity) {
    case 'critical':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-red-100 text-red-800 border border-red-200">
          <span className="w-1.5 h-1.5 rounded-full bg-red-600" aria-hidden="true" />
          CRITICAL
        </span>
      );
    case 'high':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-orange-100 text-orange-900 border border-orange-300">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-600" aria-hidden="true" />
          HIGH
        </span>
      );
    case 'medium':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" aria-hidden="true" />
          MEDIUM
        </span>
      );
    case 'low':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" aria-hidden="true" />
          LOW
        </span>
      );
  }
};

export const ReviewStatusBadge: React.FC<{ status: ReviewStatus }> = ({ status }) => {
  switch (status) {
    case 'confirmed':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200">
          ✓ Confirmed
        </span>
      );
    case 'rejected':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-700 border border-slate-300">
          ✕ Rejected
        </span>
      );
    case 'marked_followup':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-purple-50 text-purple-800 border border-purple-200">
          ⚑ Follow-up
        </span>
      );
    case 'pending_review':
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-900 border border-amber-300">
          ⏳ Pending Review
        </span>
      );
  }
};

export const BadgeAlertStatusBadge: React.FC<{ status: BadgeAlertStatus }> = ({ status }) => {
  switch (status) {
    case 'acknowledged':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
          <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
          Acknowledged by Worker
        </span>
      );
    case 'received_by_badge':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800 border border-blue-300">
          <span className="w-2 h-2 rounded-full bg-blue-600" />
          Received by Badge
        </span>
      );
    case 'sent':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-sky-50 text-sky-800 border border-sky-200">
          ↑ Dispatched / In Flight
        </span>
      );
    case 'delivery_failed':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 border border-red-300">
          ⚠ Delivery Failed (Offline)
        </span>
      );
    case 'status_unknown':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 border border-slate-300">
          ? Status Unknown
        </span>
      );
    case 'not_sent':
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-slate-50 text-slate-500 border border-slate-200">
          ○ Not Sent
        </span>
      );
  }
};

export const StreamStatusBadge: React.FC<{ status: StreamStatus }> = ({ status }) => {
  switch (status) {
    case 'connected_streaming':
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Live RTSP
        </span>
      );
    case 'connected_no_frames':
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          No Frames
        </span>
      );
    case 'ai_unavailable':
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium bg-orange-50 text-orange-800 border border-orange-200">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
          AI Offline
        </span>
      );
    case 'disconnected':
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-800 border border-red-200">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          Disconnected
        </span>
      );
  }
};
