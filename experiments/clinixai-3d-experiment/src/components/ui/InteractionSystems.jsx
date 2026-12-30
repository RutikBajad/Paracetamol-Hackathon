import React, { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Layers, X, Check, Activity, Sparkles } from 'lucide-react';
import { useExperiment } from '../../context/ExperimentContext';

// 1. Functional Dark/Light Theme Switching
export function ThemeToggle() {
  const { theme, toggleTheme } = useExperiment();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-xs font-medium tracking-wide transition-all hover:border-[#16D9CB]/60 cursor-pointer"
    >
      {theme === 'dark' ? (
        <>
          <Sun className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-[#806BFF]" />
          <span className="hidden sm:inline">Obsidian</span>
        </>
      )}
    </button>
  );
}

// 2. Skeleton Loading for Content and 3D Assets
export function SkeletonCard({ className = '' }) {
  return (
    <div className={`rounded-2xl glass-panel p-5 space-y-3 ${className}`} aria-hidden="true">
      <div className="flex items-center justify-between">
        <div className="h-3 w-24 rounded-full skeleton-shimmer" />
        <div className="h-4 w-12 rounded-full skeleton-shimmer" />
      </div>
      <div className="h-5 w-3/4 rounded-lg skeleton-shimmer" />
      <div className="h-3 w-full rounded-lg skeleton-shimmer" />
      <div className="h-3 w-5/6 rounded-lg skeleton-shimmer" />
    </div>
  );
}

export function SceneSkeletonOverlay() {
  const { sceneReady } = useExperiment();
  if (sceneReady) return null;

  return (
    <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#05070B]/95 backdrop-blur-md transition-opacity duration-500">
      <div className="w-72 space-y-4 text-center">
        <div className="mx-auto w-14 h-14 rounded-2xl border border-[#16D9CB]/40 flex items-center justify-center skeleton-shimmer">
          <Sparkles className="w-6 h-6 text-[#16D9CB]" />
        </div>
        <div className="space-y-2">
          <p className="font-display text-sm font-semibold tracking-wider uppercase text-[#16D9CB]">
            Initializing 3D Physics Studio
          </p>
          <div className="h-1.5 w-full rounded-full overflow-hidden bg-slate-800/80">
            <div className="h-full w-2/3 rounded-full skeleton-shimmer" />
          </div>
          <p className="text-xs text-slate-400">
            Loading Rapier RigidBodies &amp; studio shaders...
          </p>
        </div>
      </div>
    </div>
  );
}

// 3. Live Feedback for User Interactions
export function LiveFeedbackBar() {
  const { feedbacks } = useExperiment();
  if (feedbacks.length === 0) return null;

  const toneColors = {
    teal: 'border-[#16D9CB]/50 text-[#16D9CB]',
    cyan: 'border-[#22E6FF]/50 text-[#22E6FF]',
    violet: 'border-[#806BFF]/50 text-[#806BFF]',
    gold: 'border-[#D4AF37]/50 text-[#D4AF37]',
    silver: 'border-slate-400/40 text-slate-300',
  };

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-xs w-full pointer-events-none"
    >
      {feedbacks.map((fb) => (
        <div
          key={fb.id}
          className={`glass-panel rounded-xl px-3.5 py-2.5 text-xs flex items-center justify-between gap-3 border ${
            toneColors[fb.tone] || toneColors.teal
          } pointer-events-auto transition-all`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Activity className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate font-medium text-[var(--text-primary)]">{fb.message}</span>
          </div>
          <span className="text-[10px] tabular-nums text-[var(--text-muted)] shrink-0">
            {fb.timestamp}
          </span>
        </div>
      ))}
    </div>
  );
}

// 4. Multi-Selection with Spatial Selection Stacking
export function SpatialSelectionStack() {
  const { selectedItems, clearSelection, toggleSelectItem, pushFeedback } = useExperiment();
  const [expanded, setExpanded] = useState(false);

  if (selectedItems.length === 0) return null;

  const visibleStack = expanded ? selectedItems : selectedItems.slice(-3);

  return (
    <div className="fixed bottom-5 left-5 z-50 w-72">
      <div className="relative">
        {/* Stacked cards visual */}
        <div className="space-y-1.5">
          {visibleStack.map((item, idx) => {
            const depthOffset = expanded ? 0 : (visibleStack.length - 1 - idx) * 4;
            return (
              <div
                key={item.id}
                style={{
                  transform: expanded ? 'none' : `translateY(${depthOffset}px) scale(${1 - (visibleStack.length - 1 - idx) * 0.025})`,
                }}
                className="glass-panel-glow rounded-xl p-3 transition-transform duration-200 flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Layers className="w-3 h-3 text-[#16D9CB] shrink-0" />
                    <span className="text-[10px] uppercase tracking-wider text-[#16D9CB] font-semibold">
                      {item.kind || 'Clinical Item'}
                    </span>
                  </div>
                  <p className="text-xs font-semibold truncate text-[var(--text-primary)] mt-0.5">
                    {item.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSelectItem(item)}
                  aria-label={`Remove ${item.title}`}
                  className="p-1 rounded-md hover:bg-white/10 text-[var(--text-muted)] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Stack summary & batch actions */}
        <div className="mt-2 glass-panel rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="font-semibold text-[#22E6FF] hover:underline cursor-pointer tabular-nums"
          >
            {selectedItems.length} stacked {expanded ? '(collapse)' : '(expand)'}
          </button>
          <div className="flex items-center gap-2">
            <HoldToConfirmButton
              label="Hold to Sync"
              confirmLabel="Synced"
              holdMs={900}
              compact
              onConfirm={() => {
                pushFeedback(`Synthesized ${selectedItems.length} stacked items into demo brief`, 'gold');
                clearSelection();
              }}
            />
            <button
              type="button"
              onClick={clearSelection}
              className="text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. Hold-to-Confirm for Consequential Actions
export function HoldToConfirmButton({
  label = 'Hold to Confirm',
  confirmLabel = 'Confirmed',
  holdMs = 1100,
  onConfirm,
  compact = false,
  className = '',
}) {
  const [progress, setProgress] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef(null);
  const startRef = useRef(null);

  const stopHold = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    startRef.current = null;
    if (!confirmed) setProgress(0);
  };

  const startHold = () => {
    if (confirmed) return;
    startRef.current = performance.now();
    const tick = (now) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / holdMs);
      setProgress(pct);
      if (pct >= 1) {
        setConfirmed(true);
        onConfirm?.();
        setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
        }, 1600);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <button
      type="button"
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onPointerCancel={stopHold}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !startRef.current) {
          startHold();
        }
      }}
      onKeyUp={stopHold}
      className={`relative overflow-hidden select-none cursor-pointer font-semibold transition-all ${
        compact
          ? 'px-2.5 py-1 rounded-lg text-[11px] border border-[#D4AF37]/50 text-[#D4AF37]'
          : 'px-5 py-3 rounded-xl text-sm border border-[#D4AF37]/60 text-[var(--text-primary)] glass-panel'
      } ${className}`}
    >
      {/* Progress fill */}
      <span
        aria-hidden="true"
        style={{ width: `${progress * 100}%` }}
        className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#16D9CB]/35 to-[#D4AF37]/45 transition-none pointer-events-none"
      />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {confirmed ? (
          <>
            <Check className="w-4 h-4 text-[#2EE59D]" />
            <span>{confirmLabel}</span>
          </>
        ) : (
          <span>{progress > 0 ? `Holding ${Math.round(progress * 100)}%` : label}</span>
        )}
      </span>
    </button>
  );
}
