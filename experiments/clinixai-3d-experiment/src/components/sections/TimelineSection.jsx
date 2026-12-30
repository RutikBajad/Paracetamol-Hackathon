import React, { useState } from 'react';
import { Clock, Sparkles } from 'lucide-react';
import { TIMELINE_EVENTS } from '../../data/mockClinicalData';
import { useExperiment } from '../../context/ExperimentContext';

export default function TimelineSection() {
  const [activeId, setActiveId] = useState(TIMELINE_EVENTS[2].id);
  const { pushFeedback, toggleSelectItem, selectedItems } = useExperiment();

  const activeEvent = TIMELINE_EVENTS.find((e) => e.id === activeId) || TIMELINE_EVENTS[0];
  const isStacked = selectedItems.some((s) => s.id === activeEvent.id);

  return (
    <section
      id="section-3"
      className="relative min-h-screen flex items-center py-24 px-4 sm:px-8 max-w-7xl mx-auto pointer-events-none"
    >
      <div className="w-full grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-4 pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-[11px] font-semibold uppercase tracking-wider text-[#806BFF]">
            <Clock className="w-3.5 h-3.5" />
            04 · Interactive Clinical Timeline
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Chronological Care Trajectory
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            Inspect each clinical milestone as capsules cascade onto the timeline stage.
            Select any event to inspect AI concordance and stack it for handoff.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-4 pointer-events-auto">
          {/* Interactive Timeline Rail */}
          <div className="glass-panel rounded-2xl p-4 flex items-center gap-2 overflow-x-auto">
            {TIMELINE_EVENTS.map((ev) => {
              const active = ev.id === activeId;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => {
                    setActiveId(ev.id);
                    pushFeedback(`Inspected timeline milestone ${ev.time} (${ev.phase})`, 'violet');
                  }}
                  className={`shrink-0 px-3.5 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#806BFF]/20 border border-[#806BFF]/60 text-[var(--text-primary)]'
                      : 'hover:bg-white/5 text-[var(--text-secondary)] border border-transparent'
                  }`}
                >
                  <span className="block text-[11px] font-mono tabular-nums text-[#806BFF]">
                    {ev.time}
                  </span>
                  <span className="block text-xs font-semibold">{ev.phase}</span>
                </button>
              );
            })}
          </div>

          {/* Focused Event Detail Card */}
          <div className="glass-panel-glow rounded-2xl p-6 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#806BFF]">
                <Sparkles className="w-3.5 h-3.5" />
                {activeEvent.phase} · {activeEvent.time}
              </span>
              <button
                type="button"
                onClick={() =>
                  toggleSelectItem({
                    id: activeEvent.id,
                    title: `${activeEvent.time} ${activeEvent.title}`,
                    kind: 'Timeline Event',
                  })
                }
                className="px-3 py-1 rounded-lg text-xs font-semibold border border-[#806BFF]/50 text-[#806BFF] hover:bg-[#806BFF]/15 cursor-pointer"
              >
                {isStacked ? 'Stacked in Dock' : 'Stack Milestone'}
              </button>
            </div>
            <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
              {activeEvent.title}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {activeEvent.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
