import React from 'react';
import { Users, HeartPulse, Layers } from 'lucide-react';
import { PATIENT_PANELS, DEMO_BADGE_TEXT } from '../../data/mockClinicalData';
import { useExperiment } from '../../context/ExperimentContext';
import { SkeletonCard } from '../ui/InteractionSystems';

export default function PatientSummarySection() {
  const { contentLoaded, selectedItems, toggleSelectItem } = useExperiment();

  return (
    <section
      id="section-2"
      className="relative min-h-screen flex items-center py-24 px-4 sm:px-8 max-w-7xl mx-auto pointer-events-none"
    >
      <div className="w-full space-y-8">
        <div className="max-w-xl space-y-3 pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-[11px] font-semibold uppercase tracking-wider text-[#22E6FF]">
            <Users className="w-3.5 h-3.5" />
            03 · Spatial Patient Summary
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Multi-Patient Spatial Record Panels
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Select multiple patient panels to stack them into your spatial comparison dock.
            <span className="block text-[11px] uppercase tracking-widest text-[var(--text-muted)] mt-1">
              {DEMO_BADGE_TEXT}
            </span>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pointer-events-auto">
          {!contentLoaded
            ? Array.from({ length: 4 }).map((_, idx) => <SkeletonCard key={idx} />)
            : PATIENT_PANELS.map((pt) => {
                const isSelected = selectedItems.some((s) => s.id === pt.id);
                return (
                  <button
                    key={pt.id}
                    type="button"
                    onClick={() =>
                      toggleSelectItem({
                        id: pt.id,
                        title: `${pt.name} · ${pt.ward}`,
                        kind: 'Patient Panel',
                      })
                    }
                    className={`text-left rounded-2xl p-5 transition-all cursor-pointer ${
                      isSelected
                        ? 'glass-panel-glow -translate-y-1'
                        : 'glass-panel hover:border-[#22E6FF]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-mono text-[var(--text-muted)]">
                        {pt.mrn}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#16D9CB]/15 text-[#16D9CB]">
                        {pt.acuity}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {pt.name}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] mb-3">{pt.ward}</p>

                    <div className="grid grid-cols-3 gap-2 py-2.5 px-3 rounded-xl bg-black/20 border border-white/5 text-center mb-3 tabular-nums">
                      <div>
                        <span className="block text-[10px] text-[var(--text-muted)]">HR</span>
                        <span className="text-xs font-bold text-[#16D9CB]">{pt.hr}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[var(--text-muted)]">SpO2</span>
                        <span className="text-xs font-bold text-[#22E6FF]">{pt.spo2}%</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[var(--text-muted)]">BP</span>
                        <span className="text-xs font-bold text-[var(--text-primary)]">{pt.bp}</span>
                      </div>
                    </div>

                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
                      {pt.summary}
                    </p>

                    <div className="flex items-center justify-between text-[11px] font-semibold text-[#22E6FF]">
                      <span className="flex items-center gap-1">
                        <HeartPulse className="w-3.5 h-3.5" />
                        Live Telemetry
                      </span>
                      <span className="flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" />
                        {isSelected ? 'Stacked' : 'Stack'}
                      </span>
                    </div>
                  </button>
                );
              })}
        </div>
      </div>
    </section>
  );
}
