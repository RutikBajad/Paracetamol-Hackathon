import React from 'react';
import { Sparkles, ShieldAlert, Eye } from 'lucide-react';
import { SECTIONS, useExperiment } from '../../context/ExperimentContext';
import { ThemeToggle } from './InteractionSystems';

export default function Navbar({ onNavigateSection }) {
  const { activeSection, reducedMotion, toggleReducedMotion, pushFeedback } = useExperiment();

  return (
    <header className="fixed top-0 inset-x-0 z-30 px-4 sm:px-6 pt-3 pointer-events-none">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-4 py-2.5 flex items-center justify-between gap-3 pointer-events-auto">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigateSection(0)}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#16D9CB] to-[#806BFF] flex items-center justify-center shadow-[0_0_20px_rgba(22,217,203,0.4)]">
            <Sparkles className="w-4 h-4 text-[#05070B]" />
          </div>
          <div className="text-left">
            <div className="font-display text-sm font-bold tracking-tight text-[var(--text-primary)] leading-none">
              Clinix<span className="text-[#16D9CB]">AI</span>
            </div>
            <div className="text-[10px] tracking-widest uppercase text-[var(--text-muted)] mt-0.5">
              3D Spatial Lab
            </div>
          </div>
        </button>

        {/* Section Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.index;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => onNavigateSection(sec.index)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#16D9CB]/15 text-[#16D9CB] border border-[#16D9CB]/40'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5'
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <span
            title="All data shown is synthetic demonstration data"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#806BFF]/15 border border-[#806BFF]/35 text-[10px] font-semibold uppercase tracking-wider text-[#806BFF]"
          >
            <ShieldAlert className="w-3 h-3" />
            Demo Sandbox
          </span>

          <button
            type="button"
            onClick={toggleReducedMotion}
            aria-pressed={reducedMotion}
            title="Toggle reduced motion"
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full glass-panel text-xs font-medium cursor-pointer transition-colors ${
              reducedMotion ? 'border-[#806BFF]/60 text-[#806BFF]' : 'text-[var(--text-secondary)]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">{reducedMotion ? 'Motion: Calm' : 'Motion: Full'}</span>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => {
              onNavigateSection(5);
              pushFeedback('Jumping to ClinixAI Platform Entry', 'cyan');
            }}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#16D9CB] to-[#22E6FF] text-[#05070B] text-xs font-bold tracking-wide hover:brightness-110 transition-all cursor-pointer shadow-[0_0_20px_rgba(22,217,203,0.35)]"
          >
            Enter Platform
          </button>
        </div>
      </div>
    </header>
  );
}
