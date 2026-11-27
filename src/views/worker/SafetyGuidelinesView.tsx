/**
 * AEGIX - Safety Guidelines (worker/safety-guidelines.html)
 * Mandatory industrial PPE requirements, restricted zone hazard rules, and shift checklist.
 */

import React, { useState } from 'react';

export const SafetyGuidelinesView: React.FC = () => {
  const [checklist, setChecklist] = useState({
    helmet: false,
    vest: false,
    gloves: false,
    boots: false,
    badge: true
  });

  const allChecked = checklist.helmet && checklist.vest && checklist.gloves && checklist.boots && checklist.badge;

  const toggleItem = (key: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-5xl mx-auto">
      
      {/* Title */}
      <div className="pb-4 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Factory PPE &amp; Hazard Safety Protocols
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Mandatory compliance rules enforced across all CCTV optical surveillance sectors.
        </p>
      </div>

      {/* Interactive Shift Pre-Entry Checklist */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-900">
              Shift Readiness: Pre-Entry PPE Checklist
            </h2>
            <p className="text-xs text-slate-500">
              Verify your personal protective equipment before entering heavy fabrication or chemical cells.
            </p>
          </div>
          <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold ${
            allChecked ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-900'
          }`}>
            {allChecked ? '✓ SHIFT READY' : 'INCOMPLETE CHECKLIST'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          {[
            { key: 'helmet', label: '1. Hard Hat', desc: 'EN 397 Certified' },
            { key: 'vest', label: '2. Hi-Vis Vest', desc: 'Class-2 Retroreflective' },
            { key: 'gloves', label: '3. Cut Gloves', desc: 'EN 388 Level 4' },
            { key: 'boots', label: '4. Steel Boots', desc: '200J Impact Cap' },
            { key: 'badge', label: '5. Smart Badge', desc: 'Powered & Paired' }
          ].map(item => {
            const isChecked = checklist[item.key as keyof typeof checklist];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => toggleItem(item.key as keyof typeof checklist)}
                className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                  isChecked
                    ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950 ring-1 ring-emerald-400'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1 font-bold">
                  <span>{item.label}</span>
                  <span>{isChecked ? '✓' : '○'}</span>
                </div>
                <span className="text-[10px] text-slate-500 block">{item.desc}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 Core Safety Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Pillar 1: Hard Hat */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              ⛑
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                1. Head Protection (Hard Hat)
              </h3>
              <span className="text-[11px] text-slate-500 font-mono">Mandatory in Zones A, B, C &amp; D</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Industrial protective helmets must be securely buckled whenever working beneath overhead gantry cranes, high-bay racking, or automated transfer conveyors. Chin straps must be fastened during high-altitude catwalk transit.
          </p>
        </div>

        {/* Pillar 2: High-Visibility Vest */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              🦺
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                2. High-Visibility Vest
              </h3>
              <span className="text-[11px] text-slate-500 font-mono">Mandatory in Transit Aisle &amp; Logistics Bay</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Fluorescent neon vests with 360-degree retroreflective striping ensure optical camera and forklift LiDAR detection in low-light and mixed pedestrian-vehicle corridors.
          </p>
        </div>

        {/* Pillar 3: Protective Gloves & Footwear */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
              🧤
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                3. Hand &amp; Foot Protection
              </h3>
              <span className="text-[11px] text-slate-500 font-mono">Cut-Resistant &amp; Steel Toe Reinforced</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            EN 388 rated gloves are mandatory near sheet metal shearing and deburring machines. Steel-toe safety shoes with puncture-resistant soles must be worn plant-wide at all times.
          </p>
        </div>

        {/* Pillar 4: Restricted Zones */}
        <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-red-100 text-red-800 flex items-center justify-center font-bold">
              ▲
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                4. Restricted Zone Entry Rules
              </h3>
              <span className="text-[11px] text-red-600 font-mono font-semibold">Strict Laser Interlock Zones</span>
            </div>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Never breach yellow-and-black hatched perimeter lines around active robotic cells or molten pouring pits without locking out machine power. Crossing these envelopes triggers an immediate high-priority emergency stop warning.
          </p>
        </div>

      </div>

    </div>
  );
};
