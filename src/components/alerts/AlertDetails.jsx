import { ArrowUpRight, Check, Clock3, FileText, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const statusStyles = {
  'Awaiting review': 'bg-warning-container text-on-warning-container',
  'In review': 'bg-primary-container text-on-primary-container',
  Reviewed: 'bg-surface-container-high text-on-surface-variant',
  Resolved: 'bg-success-container text-on-success-container',
};

export default function AlertDetails({ alert, patient, status, onStatusChange }) {
  if (!alert) {
    return (
      <section aria-label="Alert details" className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-gutter-xl text-center">
        <FileText size={19} className="text-on-surface-variant" aria-hidden="true" />
        <h2 className="mt-3 font-headline text-title-md text-on-surface">Select a review signal</h2>
        <p className="mt-1 font-body text-body-sm text-on-surface-variant">Its source excerpts and available actions will appear here.</p>
      </section>
    );
  }

  return (
    <article aria-label="Selected alert details" className="flex min-w-0 flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-gutter-md">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">Alert details</h2>
          <p className="mt-1 font-label text-label-sm text-on-surface-variant">{alert.severity} · {alert.type}</p>
        </div>
        <span className={`rounded-full px-2.5 py-1 font-label text-label-sm ${statusStyles[status] ?? statusStyles['Awaiting review']}`}>{status}</span>
      </header>

      <div>
        <h3 className="font-headline text-title-md text-on-surface">{alert.title}</h3>
        <p className="mt-1 font-label text-label-sm text-on-surface-variant">{patient.name} · {patient.id} · {patient.department}</p>
        <p className="mt-2 font-body text-body-md leading-5 text-on-surface-variant">{alert.description}</p>
      </div>

      <aside className="rounded-md border border-warning/30 bg-warning-container/20 p-gutter-md">
        <h3 className="flex items-center gap-2 font-label text-label-md text-on-warning-container">
          <ShieldAlert size={15} aria-hidden="true" /> Potential issue — review required
        </h3>
        <p className="mt-1 font-body text-body-sm leading-5 text-on-warning-container">
          {alert.type === 'Missing documentation'
            ? 'This signal identifies information that is not specified in the cited sample record. Missing documentation is not confirmation of a clinical problem.'
            : 'The supplied notes differ in their recorded descriptions. The available sources do not clarify whether they describe separate events.'}
        </p>
      </aside>

      <section aria-label="Supporting source evidence" className="space-y-3">
        <h3 className="font-label text-label-md text-on-surface">Supporting source evidence</h3>
        {alert.evidence.length > 0 ? alert.evidence.map((evidence) => (
          <article key={evidence.citationId} className="min-w-0 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="break-words font-label text-label-md text-on-surface">{evidence.documentTitle}</p>
                <p className="mt-1 font-body text-body-sm text-on-surface-variant">{evidence.sectionHeading} · {evidence.documentDate} · {evidence.page}</p>
              </div>
              <Link
                to={`/copilot/${patient.id}?citation=${encodeURIComponent(evidence.citationId)}`}
                className="inline-flex shrink-0 items-center gap-1 font-label text-label-sm text-primary hover:underline"
              >
                Open source <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
            <blockquote className="mt-3 break-words border-l-2 border-primary pl-3 font-body text-body-sm leading-5 text-on-surface">
              “{evidence.excerpt}”
            </blockquote>
            {evidence.additionalContext && (
              <p className="mt-2 font-body text-body-sm leading-5 text-on-surface-variant">{evidence.additionalContext}</p>
            )}
          </article>
        )) : (
          <p className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-sm text-on-surface-variant">
            Supporting source evidence is unavailable in the supplied synthetic records.
          </p>
        )}
      </section>

      <div className="flex flex-wrap items-center gap-2 border-t border-outline-variant pt-gutter-md">
        {status !== 'Reviewed' && status !== 'Resolved' && (
          <button type="button" onClick={() => onStatusChange(alert.statusKey, 'Reviewed')} className="inline-flex items-center gap-1.5 rounded bg-primary px-3 py-2 font-label text-label-md text-on-primary hover:opacity-90">
            <Check size={14} aria-hidden="true" /> Acknowledge / mark reviewed
          </button>
        )}
        {status === 'Awaiting review' && (
          <button type="button" onClick={() => onStatusChange(alert.statusKey, 'In review')} className="inline-flex items-center gap-1.5 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-md text-on-surface hover:border-primary/50">
            <Clock3 size={14} aria-hidden="true" /> Start review
          </button>
        )}
        {status !== 'Resolved' && (
          <button type="button" onClick={() => onStatusChange(alert.statusKey, 'Resolved')} className="rounded border border-success/35 bg-success-container/40 px-3 py-2 font-label text-label-md text-on-success-container hover:border-success/70">
            Mark resolved
          </button>
        )}
        {status !== 'Awaiting review' && (
          <button type="button" onClick={() => onStatusChange(alert.statusKey, 'Awaiting review')} className="rounded border border-outline-variant px-3 py-2 font-label text-label-md text-on-surface-variant hover:text-on-surface">
            Reopen
          </button>
        )}
      </div>
      <p className="font-body text-body-sm leading-5 text-on-surface-variant">
        Status changes are stored only in this browser tab’s session. They are not sent to or persisted by a backend.
      </p>
      <Link to={`/patients/${patient.id}`} className="inline-flex items-center gap-1.5 self-start font-label text-label-md text-primary hover:underline">
        View patient profile <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
    </article>
  );
}
