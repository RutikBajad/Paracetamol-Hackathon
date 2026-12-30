import React, { useState } from 'react';
import { FileText, CheckCircle2, Plus } from 'lucide-react';
import { CLINICAL_DOC_FRAGMENTS, DEMO_BADGE_TEXT } from '../../data/mockClinicalData';
import { useExperiment } from '../../context/ExperimentContext';
import { SkeletonCard } from '../ui/InteractionSystems';

export default function DocumentationSection() {
  const { contentLoaded, selectedItems, toggleSelectItem, pushFeedback } = useExperiment();
  const [assembledIds, setAssembledIds] = useState(['doc-hpi', 'doc-labs']);

  const toggleAssemble = (frag) => {
    setAssembledIds((prev) => {
      const exists = prev.includes(frag.id);
      pushFeedback(
        exists ? `Detached ${frag.category}` : `Assembled ${frag.category} into clinical note`,
        'teal'
      );
      return exists ? prev.filter((id) => id !== frag.id) : [...prev, frag.id];
    });
  };

  return (
    <section
      id="section-1"
      className="relative min-h-screen flex items-center py-24 px-4 sm:px-8 max-w-7xl mx-auto pointer-events-none"
    >
      <div className="w-full grid lg:grid-cols-12 gap-8 items-center">
        {/* Left: Section Narrative */}
        <div className="lg:col-span-5 space-y-4 pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-[11px] font-semibold uppercase tracking-wider text-[#16D9CB]">
            <FileText className="w-3.5 h-3.5" />
            02 · AI Clinical Documentation
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Assembling the Clinical Report in Real Time
          </h2>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            As capsules land and settle on the documentation stage, ambient telemetry
            fragments synthesize into structured, citation-backed clinical notes.
          </p>
          <p className="text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
            {DEMO_BADGE_TEXT}
          </p>
        </div>

        {/* Right: Assembling Report Cards */}
        <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 pointer-events-auto">
          {!contentLoaded
            ? Array.from({ length: 4 }).map((_, idx) => <SkeletonCard key={idx} />)
            : CLINICAL_DOC_FRAGMENTS.map((frag) => {
                const isAssembled = assembledIds.includes(frag.id);
                const isStacked = selectedItems.some((s) => s.id === frag.id);
                return (
                  <div
                    key={frag.id}
                    className={`rounded-2xl p-5 transition-all ${
                      isAssembled ? 'glass-panel-glow' : 'glass-panel opacity-80'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#16D9CB]">
                        {frag.category}
                      </span>
                      <span className="text-[11px] tabular-nums text-[var(--text-muted)]">
                        {Math.round(frag.confidence * 100)}% conf · {frag.timestamp}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed mb-4">
                      {frag.snippet}
                    </p>
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => toggleAssemble(frag)}
                        className="text-xs font-semibold flex items-center gap-1.5 text-[#22E6FF] hover:underline cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isAssembled ? 'In Report' : 'Assemble'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          toggleSelectItem({
                            id: frag.id,
                            title: frag.category,
                            kind: 'Doc Fragment',
                          })
                        }
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium flex items-center gap-1 border cursor-pointer transition-colors ${
                          isStacked
                            ? 'border-[#16D9CB] bg-[#16D9CB]/20 text-[#16D9CB]'
                            : 'border-white/15 text-[var(--text-secondary)] hover:border-white/30'
                        }`}
                      >
                        <Plus className="w-3 h-3" />
                        {isStacked ? 'Stacked' : 'Stack'}
                      </button>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
}
