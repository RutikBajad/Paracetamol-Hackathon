import { BrainCircuit, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CopilotOverview() {
  const navigate = useNavigate();
  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-lg border border-secondary/40 bg-surface-container xl:col-span-4">
      <div className="relative h-32 w-full overflow-hidden border-b border-outline-variant">
        <img src="/images/neural-network.png" alt="Abstract neural network visualization" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/40 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <BrainCircuit size={18} className="text-secondary" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-on-surface">AI Clinical Copilot</h2>
          </div>
          <span className="rounded-full bg-secondary-container px-2.5 py-1 font-label text-label-sm text-on-secondary-container">Demo</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-gutter-md p-gutter-lg">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-secondary">Illustrative capacity signal</span>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">14:00 EST</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">Sample card to illustrate dashboard insight placement. No patient analysis is performed.</p>
          </div>
          <div className="flex flex-col gap-gutter-xs rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-md text-warning">Screening example</span>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">Ward 4C</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">Demonstration alert card for synthetic dashboard workflow.</p>
          </div>
        </div>
        <button type="button" onClick={() => navigate('/copilot')} className="flex w-full items-center justify-center gap-gutter-sm rounded bg-secondary px-4 py-2.5 font-label text-label-lg text-on-secondary hover:opacity-90">
          <Sparkles size={16} aria-hidden="true" /> Run AI Triage Synthesis
        </button>
      </div>
    </article>
  );
}
