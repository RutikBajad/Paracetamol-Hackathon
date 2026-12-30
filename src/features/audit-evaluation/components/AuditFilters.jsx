import { RotateCcw, Search } from 'lucide-react';

export default function AuditFilters({
  eventTypes,
  verificationStatuses,
  search,
  onSearchChange,
  eventType,
  onEventTypeChange,
  verificationStatus,
  onVerificationStatusChange,
  dateRange,
  onDateRangeChange,
  onReset,
  resultCount,
}) {
  return (
    <section aria-label="Audit event filters" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <div className="grid min-w-0 gap-gutter-md xl:grid-cols-[minmax(240px,1fr)_repeat(3,minmax(150px,0.65fr))_auto]">
        <div className="flex min-w-0 items-center gap-2 rounded border border-outline-variant bg-surface-container-low px-3 py-2 focus-within:border-primary">
          <Search size={15} className="shrink-0 text-on-surface-variant" aria-hidden="true" />
          <label htmlFor="audit-search" className="sr-only">Search audit events</label>
          <input
            id="audit-search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search ID, patient, event, or summary"
            className="min-w-0 flex-1 bg-transparent font-body text-body-sm text-on-surface outline-none placeholder:text-on-surface-variant"
          />
        </div>

        <label className="sr-only" htmlFor="audit-event-type">Filter by event type</label>
        <select
          id="audit-event-type"
          value={eventType}
          onChange={(event) => onEventTypeChange(event.target.value)}
          className="min-w-0 rounded border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-sm text-on-surface outline-none focus:border-primary"
        >
          <option value="all">All event types</option>
          {eventTypes.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>

        <label className="sr-only" htmlFor="audit-verification">Filter by verification status</label>
        <select
          id="audit-verification"
          value={verificationStatus}
          onChange={(event) => onVerificationStatusChange(event.target.value)}
          className="min-w-0 rounded border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-sm text-on-surface outline-none focus:border-primary"
        >
          <option value="all">All verification statuses</option>
          {verificationStatuses.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>

        <label className="sr-only" htmlFor="audit-date-range">Filter by date</label>
        <select
          id="audit-date-range"
          value={dateRange}
          onChange={(event) => onDateRangeChange(event.target.value)}
          className="min-w-0 rounded border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-sm text-on-surface outline-none focus:border-primary"
        >
          <option value="all">All dates</option>
          <option value="24h">Last 24 hours</option>
        </select>

        <button type="button" onClick={onReset} className="inline-flex items-center justify-center gap-1.5 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-md text-on-surface hover:border-primary/50">
          <RotateCcw size={14} aria-hidden="true" /> Reset
        </button>
      </div>
      <p className="mt-3 font-label text-label-sm text-on-surface-variant" aria-live="polite">{resultCount} events shown · local demo session only</p>
    </section>
  );
}
