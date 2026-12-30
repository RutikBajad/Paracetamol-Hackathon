import { AlertCircle, CircleCheck, CircleDot, Clock3 } from 'lucide-react';
import CitationChip from '../../../components/shared/CitationChip';
import TimelineEmptyState from './TimelineEmptyState';

export default function TimelineEventList({ events, selectedEventId, selectedCitationId, onSelectEvent, onSelectSource, onResetFilters }) {
  return (
    <section aria-labelledby="chronological-events-title" className="min-w-0 rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <h2 id="chronological-events-title" className="font-headline text-headline-md text-on-surface">Chronological Events</h2>
          <span className="rounded-full border border-outline-variant bg-surface-container-low px-2 py-0.5 font-label text-label-sm tabular-nums text-on-surface-variant">{events.length} shown</span>
        </div>
        <div className="flex flex-wrap items-center gap-3" aria-label="Event record date legend">
          <LegendItem icon={CircleCheck} label="Historical" className="text-on-surface-variant" />
          <LegendItem icon={CircleDot} label="Record snapshot" className="text-primary" />
          <LegendItem icon={AlertCircle} label="Year-only date" className="text-warning" />
        </div>
      </header>

      {events.length === 0 ? (
        <TimelineEmptyState
          title="No events match these filters"
          description="Try another event type, date range, or search term."
        >
          <button type="button" onClick={onResetFilters} className="mt-3 rounded bg-primary px-3 py-1.5 font-label text-label-md text-on-primary hover:opacity-90">
            Clear filters
          </button>
        </TimelineEmptyState>
      ) : (
        <ol className="relative space-y-gutter-md pl-6">
          <span className="absolute bottom-3 left-[9px] top-3 w-px bg-outline-variant" aria-hidden="true" />
          {events.map((event) => {
            const selected = event.id === selectedEventId;
            return (
              <li key={event.id} className="relative min-w-0">
                <span className={`absolute -left-[22px] top-5 h-3 w-3 rounded-full border-2 border-surface-container ${
                  event.datePrecision === 'year' ? 'bg-warning' : selected ? 'bg-primary' : 'bg-outline'
                }`} aria-hidden="true" />
                <article className={`min-w-0 rounded-md border p-gutter-md transition-colors ${
                  selected ? 'border-2 border-primary bg-surface-container-low' : 'border-outline-variant bg-surface-container-low hover:border-primary/50'
                }`}>
                  <div className="flex flex-wrap items-start justify-between gap-gutter-sm">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <time dateTime={event.date} className="font-label text-label-sm tabular-nums text-on-surface-variant">{event.dateLabel}</time>
                      {event.datePrecision === 'year' && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-warning-container/50 px-2 py-0.5 font-label text-label-sm text-on-warning-container">
                          <Clock3 size={11} aria-hidden="true" /> Year only
                        </span>
                      )}
                      <span className="rounded-full bg-primary-container px-2 py-0.5 font-label text-label-sm text-on-primary-container">{event.category}</span>
                    </div>
                    <span className={`rounded-full px-2 py-0.5 font-label text-label-sm ${
                      event.timeframe === 'Record snapshot'
                        ? 'bg-primary-container/60 text-on-primary-container'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}>
                      {event.timeframe}
                    </span>
                  </div>

                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectEvent(event.id)}
                    className="mt-2 text-left font-headline text-title-md text-on-surface hover:text-primary"
                  >
                    {event.title}
                  </button>
                  <p className="mt-1 font-body text-body-sm leading-5 text-on-surface-variant">{event.description ?? event.detail}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-outline-variant/70 pt-2.5">
                    {event.sourceRefs.map((sourceRef) => (
                      <CitationChip
                        key={sourceRef.id}
                        citation={sourceRef}
                        active={selected && selectedCitationId === sourceRef.id}
                        onClick={() => onSelectSource(event.id, sourceRef.id)}
                      />
                    ))}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

function LegendItem({ icon: Icon, label, className }) {
  return (
    <span className={`inline-flex items-center gap-1 font-label text-label-sm ${className}`}>
      <Icon size={12} aria-hidden="true" />
      {label}
    </span>
  );
}
