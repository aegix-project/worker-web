/**
 * AEGIX - Worker Profile (worker/profile.html)
 * Worker personal identity profile, credentials management, and security boundary.
 */

import React, { useActionState } from 'react';
import { User } from '../../types';
import { updatePassword } from '../../../app/actions';

interface WorkerProfileViewProps {
  currentUser: User;
  onLogout: () => Promise<void>;
  demoMode: boolean;
}

export const WorkerProfileView: React.FC<WorkerProfileViewProps> = ({
  currentUser,
  onLogout,
  demoMode
}) => {
  const [passwordState, passwordAction, updating] = useActionState(updatePassword, { message: '' });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-3xl mx-auto">
      
      {/* Title */}
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Worker Profile &amp; Account
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Authorized employee credentials, factory department assignment, and security settings.
        </p>
      </div>

      {/* Profile Details Card */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-6">
        
        {/* User Identity Header */}
        <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
          <div className="w-14 h-14 rounded-full bg-[#0B1F33] text-white flex items-center justify-center font-bold text-lg font-mono">
            {currentUser.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {currentUser.name}
            </h2>
            <p className="text-xs text-slate-500 font-mono">
              Worker Employee ID:               <strong className="aegix-accent">{currentUser.workerId}</strong>
            </p>
          </div>
        </div>

        {/* Read-Only Plant Record Information */}
        <div className="space-y-3 text-xs">
          <div className="flex justify-between items-center gap-2 py-2 border-b border-slate-100">
            <span className="text-slate-500">Corporate Email:</span>
            <span className="font-mono font-semibold text-slate-900 break-all">{currentUser.email}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-slate-100">
            <span className="text-slate-500">Operating Department:</span>
            <span className="font-semibold text-slate-900">{currentUser.department}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-slate-100">
            <span className="text-slate-500">Assigned Production Zone:</span>
            <span className="font-semibold text-slate-900">{currentUser.assignedZone}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-slate-100">
            <span className="text-slate-500">Authorized Account Role:</span>
            <span className="font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 uppercase font-bold">
              {currentUser.role} (Personal Access Only)
            </span>
          </div>
        </div>

        {/* Role Boundary Notice */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs text-slate-600 flex items-start gap-2">
          <svg className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <strong className="text-slate-700">Security Boundary:</strong> Role assignments, zone transfers, and employee records are strictly managed by Safety Board Administrators and HR personnel. Workers cannot elevate privileges or modify plant directories.
          </div>
        </div>

        {/* Change Password Form */}
        <div className="pt-4 border-t border-slate-100 space-y-4">
          <h3 className="text-xs font-bold text-slate-900 uppercase font-mono tracking-wider">
            Update Workstation Password
          </h3>

          {passwordState.message && (
            <div role="status" className="p-2.5 bg-blue-50 border border-blue-200 rounded text-xs text-blue-900">
              {passwordState.message}
            </div>
          )}

          {demoMode ? <form action={passwordAction} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-700 font-semibold mb-1" htmlFor="profile-current-pass">
                Current Password
              </label>
              <input
                id="profile-current-pass"
                type="password"
                name="current"
                autoComplete="current-password"
                required
                maxLength={256}
                placeholder="Enter current password"
                className="w-full px-3 py-2 rounded border border-slate-300 font-mono focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-700 font-semibold mb-1" htmlFor="profile-new-pass">
                  New Password
                </label>
                <input
                  id="profile-new-pass"
                  type="password"
                  name="next"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  maxLength={128}
                  placeholder="Minimum 8 characters"
                  className="w-full px-3 py-2 rounded border border-slate-300 font-mono focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1" htmlFor="profile-confirm-pass">
                  Confirm New Password
                </label>
                <input
                  id="profile-confirm-pass"
                  type="password"
                  name="confirmation"
                  autoComplete="new-password"
                  required
                  maxLength={128}
                  placeholder="Repeat new password"
                  className="w-full px-3 py-2 rounded border border-slate-300 font-mono focus:outline-none focus:ring-1 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={updating}
                className="aegix-primary px-4 py-2 text-white font-bold text-xs rounded transition-colors cursor-pointer hover:bg-blue-600"
              >
                Change Password
              </button>
            </div>
          </form> : <p className="text-sm text-slate-600">Contact your AEGIX administrator to update your password.</p>}
        </div>

        {/* Logout Button */}
        <form action={onLogout} className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            className="px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 border border-red-200 rounded transition-colors cursor-pointer"
          >
            Sign Out of Safety Session
          </button>
        </form>

      </div>

    </div>
  );
};
