import { RotateCcw, Search } from 'lucide-react';

const severityOptions = ['All severities', 'Critical', 'Warning', 'Informational'];

export default function AlertFilters({
  categories,
  severity,
  onSeverityChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  search,
  onSearchChange,
  onReset,
  resultCount,
}) {
  return (
    <section aria-label="Filter clinical alerts" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <div className="flex flex-col gap-gutter-md xl:flex-row xl:items-center xl:justify-between">
        <div className="flex min-w-0 flex-wrap gap-2" role="group" aria-label="Filter by severity">
          {severityOptions.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={severity === option}
              onClick={() => onSeverityChange(option)}
              className={`rounded-full border px-3 py-1.5 font-label text-label-md transition-colors ${severity === option ? 'border-primary/40 bg-primary-container text-on-primary-container' : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-on-surface'}`}
            >
              {option}
            </button>
          ))}
        </div>
        <div className="grid min-w-0 gap-2 sm:grid-cols-2 xl:w-[min(100%,520px)] xl:grid-cols-[1fr_1fr_auto]">
          <label className="sr-only" htmlFor="alerts-category">Filter by alert category</label>
          <select
            id="alerts-category"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="min-w-0 rounded border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-sm text-on-surface outline-none focus:border-primary"
          >
            <option value="all">All categories</option>
            {categories.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
          <label className="sr-only" htmlFor="alerts-status">Filter by status</label>
          <select
            id="alerts-status"
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            className="min-w-0 rounded border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-sm text-on-surface outline-none focus:border-primary"
          >
            <option value="all">All statuses</option>
            <option value="Awaiting review">Awaiting review</option>
            <option value="In review">In review</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Resolved">Resolved</option>
          </select>
          <button type="button" onClick={onReset} className="inline-flex items-center justify-center gap-1.5 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-md text-on-surface hover:border-primary/50">
            <RotateCcw size={14} aria-hidden="true" /> Reset
          </button>
        </div>
      </div>
      <div className="mt-gutter-md flex flex-col gap-2 border-t border-outline-variant pt-gutter-md sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor="alerts-search" className="sr-only">Search by patient or alert text</label>
        <div className="flex min-w-0 items-center gap-2 rounded border border-outline-variant bg-surface-container-low px-3 py-2 focus-within:border-primary sm:w-full sm:max-w-lg">
          <Search size={15} className="shrink-0 text-on-surface-variant" aria-hidden="true" />
          <input
            id="alerts-search"
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search patient, ID, or alert text"
            className="min-w-0 flex-1 bg-transparent font-body text-body-sm text-on-surface outline-none placeholder:text-on-surface-variant"
          />
        </div>
        <span className="shrink-0 font-label text-label-sm text-on-surface-variant" aria-live="polite">{resultCount} signals shown</span>
      </div>
    </section>
  );
}
