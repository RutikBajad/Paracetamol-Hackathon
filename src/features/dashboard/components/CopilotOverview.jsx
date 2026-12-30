import { ArrowUpRight, BrainCircuit, ClipboardCheck, FileText, MessageSquareText, ScrollText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const workflows = [
  { label: 'Source documents', icon: FileText },
  { label: 'Cited summaries', icon: ClipboardCheck },
  { label: 'Patient timeline', icon: ScrollText },
  { label: 'Clinical Q&A', icon: MessageSquareText },
];

export default function CopilotOverview() {
  const navigate = useNavigate();

  return (
    <article className="spatial-panel spatial-ai-panel flex flex-col gap-4 overflow-hidden rounded-lg border border-secondary/40 bg-surface-container p-gutter-lg xl:col-span-4">
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="spatial-ai-mark flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
            <BrainCircuit size={19} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="spatial-ai-kicker">AI INTELLIGENCE</p>
            <h2 className="mt-1 font-headline text-headline-md text-on-surface">Clinical Copilot</h2>
          </div>
        </div>
        <span className="spatial-demo-pill">Static demo</span>
      </header>

      <p className="font-body text-body-sm leading-5 text-on-surface-variant">
        Explore the existing evidence workspace and its patient-specific review tools.
      </p>

      <ul className="spatial-ai-workflows" aria-label="Copilot workflows">
        {workflows.map(({ label, icon: Icon }) => (
          <li key={label} className="spatial-ai-workflow">
            <Icon size={14} aria-hidden="true" />
            <span>{label}</span>
          </li>
        ))}
      </ul>

      <p className="spatial-ai-disclaimer">Static sample content · No live inference or clinical verification</p>

      <button
        type="button"
        onClick={() => navigate('/copilot')}
        className="spatial-ai-action inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 font-label text-label-lg"
      >
        Open Copilot workspace <ArrowUpRight size={16} aria-hidden="true" />
      </button>
    </article>
  );
}
