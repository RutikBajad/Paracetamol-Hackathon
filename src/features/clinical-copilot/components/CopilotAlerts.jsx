import { AlertTriangle, Check } from 'lucide-react';
import { useState } from 'react';
import CitationChip from '../../../components/shared/CitationChip';
import CopilotEmptyState from './CopilotEmptyState';

const severityStyles = {
  Warning: 'border-warning/30 bg-warning-container/30 text-on-warning-container',
  Review: 'border-outline-variant bg-surface-container-high text-on-surface-variant',
  Illustrative: 'border-secondary/30 bg-secondary/10 text-on-secondary-container',
};

export default function CopilotAlerts({ alerts, citations, onCitationClick }) {
  const [seenAlerts, setSeenAlerts] = useState([]);

  const toggleSeen = (alertId) => {
    setSeenAlerts((current) => current.includes(alertId)
      ? current.filter((id) => id !== alertId)
      : [...current, alertId]);
  };

  if (alerts.length === 0) {
    return (
      <section aria-labelledby="copilot-alerts-title" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
        <h2 id="copilot-alerts-title" className="mb-4 flex items-center gap-2 font-headline text-headline-md text-on-surface">
          <AlertTriangle size={17} className="text-warning" aria-hidden="true" />
          Documentation review
        </h2>
        <CopilotEmptyState
          title="No patient-specific demo items"
          description="No alerts are supplied for this patient sample. This does not indicate that the patient has no risks or documentation gaps."
        />
      </section>
    );
  }

  return (
    <section aria-labelledby="copilot-alerts-title" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 id="copilot-alerts-title" className="flex items-center gap-2 font-headline text-headline-md text-on-surface">
            <AlertTriangle size={17} className="text-warning" aria-hidden="true" />
            Documentation review
          </h2>
          <p className="mt-1 font-body text-body-sm text-on-surface-variant">Synthetic review examples · not clinical decision support</p>
        </div>
        <span className="rounded-full border border-warning/30 bg-warning-container/30 px-2 py-1 font-label text-label-sm text-on-warning-container">{alerts.length} items</span>
      </header>

      <div className="space-y-3">
        {alerts.map((alert) => {
          const seen = seenAlerts.includes(alert.id);
          return (
            <article key={alert.id} className={`rounded-md border p-3 ${seen ? 'border-outline-variant bg-surface-container-low opacity-80' : 'border-outline-variant bg-surface-container-low'}`}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className={`inline-flex rounded-full border px-2 py-0.5 font-label text-label-sm ${severityStyles[alert.severity] ?? severityStyles.Review}`}>
                    {alert.severity} · {alert.type}
                  </span>
                  <h3 className="mt-2 font-label text-label-md text-on-surface">{alert.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSeen(alert.id)}
                  aria-pressed={seen}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded border border-outline-variant px-2.5 py-1.5 font-label text-label-sm text-on-surface-variant transition-colors hover:border-primary/50 hover:text-on-surface"
                >
                  {seen && <Check size={13} aria-hidden="true" />}
                  {seen ? 'Seen locally' : 'Mark demo item seen'}
                </button>
              </div>
              <p className="mt-2 font-body text-body-sm leading-5 text-on-surface-variant">{alert.description}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {alert.citationIds.map((citationId) => (
                  <CitationChip key={citationId} citation={citations[citationId]} onClick={() => onCitationClick(citationId)} />
                ))}
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-3 font-body text-body-sm leading-5 text-on-surface-variant">
        “Seen locally” is a temporary interface state; it is not clinician sign-off or a persisted audit record.
      </p>
    </section>
  );
}
