import { ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { useState } from 'react';
import CitationChip from '../../../components/shared/CitationChip';
import TimelineEmptyState from './TimelineEmptyState';

export default function TimelineEventDetails({ event, selectedCitationId, onCitationSelect }) {
  const [expanded, setExpanded] = useState(true);

  if (!event) {
    return (
      <section aria-label="Selected event details" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
        <TimelineEmptyState title="Event details" description="Select a timeline entry to inspect its dated context and source evidence." />
      </section>
    );
  }

  const activeSource = event.sourceRefs.find((reference) => reference.id === selectedCitationId) ?? event.sourceRefs[0];

  return (
    <section aria-labelledby="event-details-title" className="min-w-0 rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex items-center justify-between gap-3 border-b border-outline-variant pb-gutter-md">
        <h2 id="event-details-title" className="font-headline text-headline-md text-on-surface">Event Details</h2>
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="timeline-event-detail-content"
          onClick={() => setExpanded((current) => !current)}
          className="inline-flex items-center gap-1 rounded border border-outline-variant px-2.5 py-1.5 font-label text-label-sm text-on-surface-variant hover:border-primary/50 hover:text-on-surface"
        >
          {expanded ? 'Collapse' : 'Expand'}
          {expanded ? <ChevronUp size={13} aria-hidden="true" /> : <ChevronDown size={13} aria-hidden="true" />}
        </button>
      </header>

      <div id="timeline-event-detail-content" hidden={!expanded} className="mt-gutter-md space-y-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-label-sm text-primary">{event.category}</span>
            <span className="rounded-full bg-surface-container-high px-2.5 py-1 font-label text-label-sm text-on-surface-variant">{event.timeframe}</span>
          </div>
          <h3 className="font-headline text-title-md text-on-surface">{event.title}</h3>
          <p className="font-body text-body-sm leading-5 text-on-surface-variant">{event.description ?? event.detail}</p>

          {event.datePrecision === 'year' && (
            <p className="rounded border border-warning/30 bg-warning-container/20 px-3 py-2 font-body text-body-sm text-on-warning-container">
              Only the year is present in the source; no month or day has been inferred.
            </p>
          )}

          <div className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
            <div className="flex items-center gap-2 font-label text-label-md text-on-surface">
              <FileText size={14} className="text-primary" aria-hidden="true" />
              Source references
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {event.sourceRefs.map((reference) => (
                <CitationChip
                  key={reference.id}
                  citation={reference}
                  active={activeSource?.id === reference.id}
                  onClick={() => onCitationSelect(reference.id)}
                />
              ))}
            </div>
          </div>

          {activeSource && (
            <div className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="font-label text-label-md text-on-surface">{activeSource.documentTitle}</h4>
                  <p className="mt-1 font-body text-body-sm text-on-surface-variant">{activeSource.documentDate} · {activeSource.page} · {activeSource.sectionHeading}</p>
                </div>
                <span className="font-label text-label-sm text-primary">{activeSource.id}</span>
              </div>
              <blockquote className="mt-3 border-l-2 border-primary pl-3 font-body text-body-sm leading-6 text-on-surface">
                <mark className="rounded bg-primary-container/70 px-1 text-on-surface">“{activeSource.quote}”</mark>
              </blockquote>
              {activeSource.additionalContext && (
                <p className="mt-2 font-body text-body-sm leading-5 text-on-surface-variant">{activeSource.additionalContext}</p>
              )}
              <p className="mt-3 font-body text-body-sm text-on-surface-variant">Fictional source excerpt · not independently verified</p>
            </div>
          )}
        </div>
    </section>
  );
}
