import React from 'react';
import { ArrowDownRight, Sparkles, ChevronDown } from 'lucide-react';
import { useExperiment } from '../../context/ExperimentContext';

export default function HeroSection({ onExplore, onEnterPlatform }) {
  const { pushFeedback } = useExperiment();

  return (
    <section
      id="section-0"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-10 px-4 sm:px-8 max-w-7xl mx-auto pointer-events-none"
    >
      {/* Top Hero Badge & Headline */}
      <div className="max-w-2xl space-y-5 pointer-events-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-[#16D9CB]/40 text-xs font-semibold tracking-wider uppercase text-[#16D9CB]">
          <Sparkles className="w-3.5 h-3.5" />
          ClinixAI · Spatial Clinical Intelligence
        </div>

        <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-[var(--text-primary)]">
          Clinical Intelligence.{' '}
          <span className="bg-gradient-to-r from-[#16D9CB] via-[#22E6FF] to-[#806BFF] bg-clip-text text-transparent">
            Reimagined.
          </span>
        </h1>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-xl leading-relaxed">
          An experimental 3D telemetry workspace where ambient clinical documentation,
          patient acuity, and hospital capacity converge in real-time physics.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              pushFeedback('Initiating scroll-driven physics sequence', 'teal');
              onExplore();
            }}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#16D9CB] to-[#22E6FF] text-[#05070B] font-bold text-sm flex items-center gap-2 shadow-[0_0_28px_rgba(22,217,203,0.4)] hover:brightness-110 transition-all cursor-pointer"
          >
            Explore ClinixAI
            <ArrowDownRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              pushFeedback('Navigating to Platform Entry', 'violet');
              onEnterPlatform();
            }}
            className="px-6 py-3 rounded-xl glass-panel border border-[#806BFF]/50 text-sm font-semibold text-[var(--text-primary)] hover:border-[#806BFF] transition-all cursor-pointer"
          >
            Enter Platform
          </button>
        </div>
      </div>

      {/* Bottom Scroll Hint & Demo Telemetry Strip */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-12 pointer-events-auto">
        <div className="glass-panel rounded-2xl px-4 py-3 flex items-center gap-4 text-xs">
          <div>
            <span className="text-[var(--text-muted)] block text-[10px] uppercase tracking-wider">
              Physics Engine
            </span>
            <span className="font-semibold text-[#16D9CB] tabular-nums">Rapier 3D · 12 Persistent Bodies</span>
          </div>
          <div className="h-6 w-px bg-white/10" />
          <div>
            <span className="text-[var(--text-muted)] block text-[10px] uppercase tracking-wider">
              Stage
            </span>
            <span className="font-semibold text-[var(--text-primary)]">Scroll to Release Capsules</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onExplore}
          className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[#16D9CB] transition-colors cursor-pointer self-start sm:self-auto"
        >
          <span>Scroll to trigger container collision</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
