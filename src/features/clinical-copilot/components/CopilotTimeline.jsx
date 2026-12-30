import { Clock3 } from 'lucide-react';
import { useState } from 'react';
import CitationChip from '../../../components/shared/CitationChip';
import CopilotEmptyState from './CopilotEmptyState';

export default function CopilotTimeline({ events, citations, onCitationClick }) {
  const [selectedEventId, setSelectedEventId] = useState(events[0]?.id ?? '');

  if (events.length === 0) {
    return (
      <section aria-labelledby="copilot-timeline-title" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
        <h2 id="copilot-timeline-title" className="mb-4 flex items-center gap-2 font-headline text-headline-md text-on-surface">
          <Clock3 size={17} className="text-primary" aria-hidden="true" />
          Patient timeline
        </h2>
        <CopilotEmptyState title="No timeline events" description="No patient-specific dated events are supplied in this demo." />
      </section>
    );
  }

  return (
    <section aria-labelledby="copilot-timeline-title" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 id="copilot-timeline-title" className="flex items-center gap-2 font-headline text-headline-md text-on-surface">
            <Clock3 size={17} className="text-primary" aria-hidden="true" />
            Patient timeline
          </h2>
          <p className="mt-1 font-body text-body-sm text-on-surface-variant">Ordered by date · historical and record-snapshot events distinguished</p>
        </div>
        <span className="rounded-full border border-outline-variant px-2 py-1 font-label text-label-sm text-on-surface-variant">{events.length} events</span>
      </header>

      <ol className="space-y-3">
        {events.map((event) => (
          <li key={event.id} className="relative pl-5">
            <span className="absolute left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 border-primary bg-surface" aria-hidden="true" />
            <article className={`rounded-md border p-3 transition-colors ${
              selectedEventId === event.id ? 'border-primary/50 bg-primary/5' : 'border-outline-variant bg-surface-container-low'
            }`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <time dateTime={event.date} className="font-label text-label-sm tabular-nums text-primary">{event.displayDate}</time>
                <span className={`rounded-full px-2 py-0.5 font-label text-label-sm ${
                  event.timeframe === 'Historical'
                    ? 'bg-surface-container-high text-on-surface-variant'
                    : 'bg-primary-container text-on-primary-container'
                }`}>
                  {event.timeframe}
                </span>
              </div>
              <button
                type="button"
                aria-pressed={selectedEventId === event.id}
                onClick={() => setSelectedEventId(event.id)}
                className="mt-1 text-left font-label text-label-md text-on-surface hover:text-primary"
              >
                {event.title}
              </button>
              <p className="mt-1 font-body text-body-sm leading-5 text-on-surface-variant">{event.detail}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {event.citationIds.map((citationId) => (
                  <CitationChip key={citationId} citation={citations[citationId]} onClick={() => onCitationClick(citationId)} />
                ))}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
