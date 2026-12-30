import React from 'react';
import { Sparkles, RotateCcw } from 'lucide-react';
import { HoldToConfirmButton } from '../ui/InteractionSystems';
import { useExperiment } from '../../context/ExperimentContext';
import { DEMO_BADGE_TEXT } from '../../data/mockClinicalData';

export default function ClosingSection({ onBackToTop }) {
  const { pushFeedback } = useExperiment();

  return (
    <section
      id="section-5"
      className="relative min-h-screen flex items-center justify-center py-24 px-4 sm:px-8 max-w-5xl mx-auto text-center pointer-events-none"
    >
      <div className="glass-panel-glow rounded-3xl p-8 sm:p-12 space-y-6 pointer-events-auto max-w-2xl w-full">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16D9CB]/15 border border-[#16D9CB]/40 text-xs font-semibold uppercase tracking-wider text-[#16D9CB]">
          <Sparkles className="w-3.5 h-3.5" />
          ClinixAI · Isolated 3D Experiment
        </div>

        <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Clinical Intelligence.{' '}
          <span className="text-[#16D9CB]">Ready for Command.</span>
        </h2>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-lg mx-auto leading-relaxed">
          All 12 persistent capsules have completed their descent across the clinical
          stages. Use the hold-to-confirm control below to finalize a demonstration
          handoff brief.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <HoldToConfirmButton
            label="Hold to Finalize Demo Brief"
            confirmLabel="Demo Brief Finalized"
            holdMs={1200}
            onConfirm={() =>
              pushFeedback('Demonstration handoff brief finalized (sandbox only)', 'gold')
            }
          />

          <button
            type="button"
            onClick={() => {
              pushFeedback('Reversing scroll to Hero stage', 'cyan');
              onBackToTop();
            }}
            className="px-5 py-3 rounded-xl glass-panel text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2 hover:border-[#16D9CB]/50 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-[#16D9CB]" />
            Replay From Top
          </button>
        </div>

        <p className="text-[11px] uppercase tracking-widest text-[var(--text-muted)] pt-2">
          {DEMO_BADGE_TEXT}
        </p>
      </div>
    </section>
  );
}
