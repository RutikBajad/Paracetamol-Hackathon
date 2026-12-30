import { ChevronRight, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';

function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  return Number.isNaN(date.getTime()) ? 'Timestamp unavailable' : date.toLocaleString();
}

export default function AuditEventLog({ events, allEventsExist, selectedEventId, onSelect, onReset }) {
  const emptyMessage = allEventsExist
    ? 'No events match the current search and filters.'
    : 'No Copilot actions have been recorded in this tab session yet.';

  return (
    <section aria-labelledby="audit-event-log-title" className="min-w-0 rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-outline-variant pb-gutter-md">
        <div>
          <h2 id="audit-event-log-title" className="font-headline text-headline-md text-on-surface">Audit event log</h2>
          <p className="mt-1 font-body text-body-sm text-on-surface-variant">
            Actual Copilot demo actions from this tab · no backend audit feed
          </p>
        </div>
        <span className="rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 font-label text-label-sm text-on-surface-variant tabular-nums">
          {events.length} {events.length === 1 ? 'event' : 'events'}
        </span>
      </header>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[980px] border-collapse text-left">
          <thead>
            <tr className="border-b border-outline-variant font-label text-label-sm text-on-surface-variant">
              <th scope="col" className="px-2 py-2.5">Event ID</th>
              <th scope="col" className="px-2 py-2.5">Timestamp</th>
              <th scope="col" className="px-2 py-2.5">Patient ID</th>
              <th scope="col" className="px-2 py-2.5">Event type</th>
              <th scope="col" className="px-2 py-2.5">Action / query summary</th>
              <th scope="col" className="px-2 py-2.5">Verification</th>
              <th scope="col" className="px-2 py-2.5">Model / version</th>
              <th scope="col" className="px-2 py-2.5 text-right">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/60 font-body text-body-sm">
            {events.map((event) => (
              <tr key={event.id} className={event.id === selectedEventId ? 'bg-surface-container-high/70' : 'hover:bg-surface-container-low'}>
                <td className="whitespace-nowrap px-2 py-3 font-label text-label-sm text-on-surface-variant tabular-nums">{event.id}</td>
                <td className="whitespace-nowrap px-2 py-3 text-on-surface-variant tabular-nums">{formatTimestamp(event.timestamp)}</td>
                <td className="whitespace-nowrap px-2 py-3">
                  <Link to={`/patients/${event.patientId}`} className="font-label text-label-sm text-primary hover:underline">{event.patientId}</Link>
                </td>
                <td className="max-w-48 px-2 py-3 text-on-surface">{event.eventType}</td>
                <td className="max-w-80 px-2 py-3 text-on-surface-variant">
                  <span className="line-clamp-2">{event.summary}</span>
                </td>
                <td className="whitespace-nowrap px-2 py-3">
                  <span className="rounded-full border border-warning/30 bg-warning-container/30 px-2 py-1 font-label text-label-sm text-on-warning-container">{event.verificationStatus}</span>
                </td>
                <td className="px-2 py-3 text-on-surface-variant">{event.modelVersion}</td>
                <td className="px-2 py-3 text-right">
                  <button
                    type="button"
                    aria-pressed={event.id === selectedEventId}
                    onClick={() => onSelect(event.id)}
                    className="inline-flex items-center gap-1 rounded px-2 py-1 font-label text-label-sm text-primary hover:bg-primary-container/50"
                  >
                    Inspect <ChevronRight size={13} aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
            {events.length === 0 && (
              <tr>
                <td colSpan="8" className="px-4 py-8 text-center">
                  <ClipboardList size={20} className="mx-auto text-on-surface-variant" aria-hidden="true" />
                  <p className="mt-2 font-label text-label-md text-on-surface">{emptyMessage}</p>
                  <p className="mx-auto mt-1 max-w-xl font-body text-body-sm leading-5 text-on-surface-variant">
                    Query text is not retained for free-text demo input. These in-memory entries clear when the page is reloaded or the tab is closed.
                  </p>
                  {allEventsExist ? (
                    <button type="button" onClick={onReset} className="mt-3 rounded border border-outline-variant px-3 py-1.5 font-label text-label-sm text-on-surface hover:border-primary/50">
                      Clear filters
                    </button>
                  ) : (
                    <Link to="/copilot" className="mt-3 inline-flex rounded border border-outline-variant bg-surface-container-high px-3 py-1.5 font-label text-label-sm text-on-surface hover:border-primary/50">
                      Open Copilot demo
                    </Link>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
