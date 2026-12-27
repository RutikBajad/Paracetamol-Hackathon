import { ChevronRight, CircleAlert, Info, TriangleAlert } from 'lucide-react';

const severityStyles = {
  Critical: 'border-error/40 bg-error-container text-on-error-container',
  Warning: 'border-warning/40 bg-warning-container text-on-warning-container',
  Informational: 'border-primary/30 bg-primary-container text-on-primary-container',
};

const statusStyles = {
  'Awaiting review': 'text-warning',
  'In review': 'text-primary',
  Reviewed: 'text-on-surface-variant',
  Resolved: 'text-success',
};

const severityIcons = {
  Critical: CircleAlert,
  Warning: TriangleAlert,
  Informational: Info,
};

export default function AlertList({ alerts, statuses, selectedAlertId, onSelect, onReset }) {
  if (alerts.length === 0) {
    return (
      <section aria-label="Clinical alert results" className="flex min-h-56 flex-col items-center justify-center rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-gutter-xl text-center">
        <Info size={20} className="text-on-surface-variant" aria-hidden="true" />
        <h2 className="mt-3 font-headline text-title-md text-on-surface">No matching review signals</h2>
        <p className="mt-1 max-w-lg font-body text-body-sm leading-5 text-on-surface-variant">
          No source-supported alerts match this patient and filter selection. This does not indicate the absence of clinical risks or documentation gaps.
        </p>
        <button type="button" onClick={onReset} className="mt-4 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-md text-on-surface hover:border-primary/50">
          Clear filters
        </button>
      </section>
    );
  }

  return (
    <section aria-label="Clinical alert results" className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container">
      <ul className="divide-y divide-outline-variant/70">
        {alerts.map((alert) => {
          const Icon = severityIcons[alert.severity] ?? Info;
          const statusValue = statuses[alert.statusKey] ?? 'Awaiting review';
          const selected = alert.id === selectedAlertId;

          return (
            <li key={alert.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(alert.id)}
                className={`grid w-full min-w-0 gap-3 p-gutter-lg text-left transition-colors md:grid-cols-[minmax(0,1fr)_auto] md:items-center ${selected ? 'bg-surface-container-high' : 'hover:bg-surface-container-low'}`}
              >
                <span className="flex min-w-0 items-start gap-3">
                  <span className={`mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-label text-label-sm ${severityStyles[alert.severity] ?? severityStyles.Informational}`}>
                    <Icon size={13} aria-hidden="true" /> {alert.severity}
                  </span>
                  <span className="min-w-0">
                    <span className="block break-words font-label text-label-md text-on-surface">{alert.title}</span>
                    <span className="mt-1 block break-words font-body text-body-sm leading-5 text-on-surface-variant">{alert.description}</span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-label text-label-sm text-on-surface-variant">
                      <span>{alert.type}</span>
                      <span>{alert.evidence.length ? `${alert.evidence.length} source ${alert.evidence.length === 1 ? 'excerpt' : 'excerpts'}` : 'Supporting evidence unavailable'}</span>
                    </span>
                  </span>
                </span>
                <span className="flex items-center justify-between gap-3 md:justify-end">
                  <span className={`font-label text-label-sm ${statusStyles[statusValue] ?? statusStyles['Awaiting review']}`}>{statusValue}</span>
                  <ChevronRight size={16} className="shrink-0 text-on-surface-variant" aria-hidden="true" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
