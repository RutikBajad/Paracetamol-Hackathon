import { ArrowUpRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAuditSourceEvidence } from '../../data/audit';
import { patients } from '../../data/patients';

export default function AuditEventDetails({ event }) {
  if (!event) {
    return (
      <section aria-label="Audit event details" className="flex min-h-48 flex-col items-center justify-center rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-gutter-lg text-center">
        <FileText size={18} className="text-on-surface-variant" aria-hidden="true" />
        <h2 className="mt-2 font-headline text-title-md text-on-surface">Select an event to inspect</h2>
        <p className="mt-1 font-body text-body-sm text-on-surface-variant">Details and patient-scoped citation links appear here.</p>
      </section>
    );
  }

  const patient = patients.find((record) => record.id === event.patientId);
  const evidence = event.citationIds
    .map((citationId) => getAuditSourceEvidence(event.patientId, citationId))
    .filter(Boolean);

  return (
    <article aria-label="Selected audit event details" className="min-w-0 rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-outline-variant pb-gutter-md">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">Event details</h2>
          <p className="mt-1 font-label text-label-sm text-on-surface-variant">{event.id} · {event.eventType}</p>
        </div>
        <span className="rounded-full border border-warning/30 bg-warning-container/30 px-2.5 py-1 font-label text-label-sm text-on-warning-container">{event.verificationStatus}</span>
      </header>

      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        <Detail label="Patient ID" value={event.patientId} />
        <Detail label="Timestamp" value={new Date(event.timestamp).toLocaleString()} />
        <Detail label="Model / version" value={event.modelVersion} />
        {event.responseStatus && <Detail label="Static demo response label · not verification" value={event.responseStatus} />}
      </dl>
      <div className="mt-3 rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
        <p className="font-label text-label-sm text-on-surface-variant">Action / query summary</p>
        <p className="mt-1 break-words font-body text-body-sm leading-5 text-on-surface">{event.summary}</p>
      </div>

      {evidence.length > 0 ? (
        <section aria-label="Event source evidence" className="mt-4 space-y-3">
          <h3 className="font-label text-label-md text-on-surface">Source evidence</h3>
          {evidence.map((source) => (
            <article key={source.citationId} className="min-w-0 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="break-words font-label text-label-md text-on-surface">{source.documentTitle}</p>
                  <p className="mt-1 font-body text-body-sm text-on-surface-variant">{source.sectionHeading} · {source.documentDate} · {source.page}</p>
                </div>
                <Link
                  to={`/copilot/${event.patientId}?citation=${encodeURIComponent(source.citationId)}`}
                  className="inline-flex shrink-0 items-center gap-1 font-label text-label-sm text-primary hover:underline"
                >
                  Open source <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>
              <blockquote className="mt-3 break-words border-l-2 border-primary pl-3 font-body text-body-sm leading-5 text-on-surface">
                “{source.quotation}”
              </blockquote>
              {source.additionalContext && (
                <p className="mt-2 break-words font-body text-body-sm leading-5 text-on-surface-variant">
                  Source context: {source.additionalContext}
                </p>
              )}
            </article>
          ))}
        </section>
      ) : (
        <p className="mt-4 rounded-md border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-sm text-on-surface-variant">
          No source citation was attached to this demo interaction.
        </p>
      )}

      {patient && (
        <nav aria-label="Audit event patient navigation" className="mt-4 flex flex-wrap gap-2 border-t border-outline-variant pt-3">
          <Link to={`/patients/${patient.id}`} className="inline-flex items-center gap-1 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-sm text-on-surface hover:border-primary/50">
            Patient profile <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
          <Link to={`/copilot/${patient.id}`} className="inline-flex items-center gap-1 rounded border border-secondary/40 bg-secondary/10 px-3 py-2 font-label text-label-sm text-on-secondary-container hover:border-secondary/70">
            Copilot <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </nav>
      )}
      <p className="mt-3 font-body text-body-sm text-on-surface-variant">This interaction is not a persisted audit record or verification result.</p>
    </article>
  );
}

function Detail({ label, value }) {
  return (
    <div className="min-w-0 rounded-md border border-outline-variant bg-surface-container-low px-3 py-2.5">
      <dt className="font-label text-label-sm text-on-surface-variant">{label}</dt>
      <dd className="mt-1 break-words font-label text-label-md text-on-surface">{value}</dd>
    </div>
  );
}
