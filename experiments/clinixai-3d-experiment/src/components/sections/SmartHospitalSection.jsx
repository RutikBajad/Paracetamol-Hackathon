import React from 'react';
import { Building2, Activity } from 'lucide-react';
import { HOSPITAL_WINGS, DEMO_BADGE_TEXT } from '../../data/mockClinicalData';
import { useExperiment } from '../../context/ExperimentContext';

export default function SmartHospitalSection({ selectedWingId, onSelectWing }) {
  const { pushFeedback } = useExperiment();
  const activeWing = HOSPITAL_WINGS.find((w) => w.id === selectedWingId) || HOSPITAL_WINGS[0];

  return (
    <section
      id="section-4"
      className="relative min-h-screen flex items-center py-24 px-4 sm:px-8 max-w-7xl mx-auto pointer-events-none"
    >
      <div className="w-full grid lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-5 space-y-4 pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-[11px] font-semibold uppercase tracking-wider text-[#D4AF37]">
            <Building2 className="w-3.5 h-3.5" />
            05 · Explorable 3D Smart Hospital
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Live Campus Capacity Twin
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Click any 3D hospital tower in the viewport or select a wing below to inspect
            real-time bed telemetry.
          </p>
          <p className="text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
            {DEMO_BADGE_TEXT}
          </p>
        </div>

        <div className="lg:col-span-7 space-y-4 pointer-events-auto">
          <div className="grid sm:grid-cols-2 gap-3">
            {HOSPITAL_WINGS.map((wing) => {
              const selected = wing.id === activeWing.id;
              return (
                <button
                  key={wing.id}
                  type="button"
                  onClick={() => {
                    onSelectWing(wing);
                    pushFeedback(`Focused 3D wing: ${wing.name}`, 'gold');
                  }}
                  className={`text-left rounded-2xl p-4 transition-all cursor-pointer ${
                    selected ? 'glass-panel-glow' : 'glass-panel hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: wing.color }}
                    />
                    <span className="text-xs font-mono tabular-nums text-[var(--text-muted)]">
                      {wing.beds} beds
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {wing.name}
                  </h3>
                  <div className="flex items-center justify-between mt-2 text-xs">
                    <span className="text-[var(--text-secondary)]">Occupancy</span>
                    <span className="font-bold tabular-nums" style={{ color: wing.color }}>
                      {wing.occupancy}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-[#16D9CB] shrink-0" />
              <div>
                <p className="text-xs font-bold text-[var(--text-primary)]">
                  {activeWing.name} — {activeWing.status}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">{activeWing.notes}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
