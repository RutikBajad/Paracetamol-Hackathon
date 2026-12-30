import { CalendarDays, RotateCcw, Search } from 'lucide-react';

export default function TimelineFilters({
  categories,
  activeCategory,
  onCategoryChange,
  dateOptions,
  activeDate,
  onDateChange,
  search,
  onSearchChange,
  onReset,
  hasFilters,
}) {
  return (
    <section aria-label="Timeline filters and search" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <div className="flex flex-col gap-gutter-md">
        <div role="group" aria-label="Filter timeline by event category" className="flex flex-wrap items-center gap-gutter-xs">
          <FilterButton label="All events" active={activeCategory === 'all'} onClick={() => onCategoryChange('all')} />
          {categories.map((category) => (
            <FilterButton
              key={category}
              label={category}
              active={activeCategory === category}
              onClick={() => onCategoryChange(category)}
            />
          ))}
        </div>

        <div className="flex flex-col gap-gutter-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-gutter-sm sm:flex-row sm:items-center">
            <div className="flex items-center gap-gutter-xs rounded border border-outline-variant bg-surface-container-low px-2.5 py-2">
              <CalendarDays size={15} className="shrink-0 text-on-surface-variant" aria-hidden="true" />
              <label htmlFor="timeline-date-filter" className="sr-only">Filter timeline by date</label>
              <select
                id="timeline-date-filter"
                value={activeDate}
                onChange={(event) => onDateChange(event.target.value)}
                className="min-w-36 bg-transparent font-label text-label-md text-on-surface outline-none"
              >
                {dateOptions.map((option) => (
                  <option key={option.value} value={option.value} className="bg-surface-container text-on-surface">{option.label}</option>
                ))}
              </select>
            </div>

            <div className="flex min-w-0 items-center gap-gutter-xs rounded border border-outline-variant bg-surface-container-low px-3 py-2 focus-within:border-primary sm:w-[290px]">
              <Search size={15} className="shrink-0 text-on-surface-variant" aria-hidden="true" />
              <label htmlFor="timeline-event-search" className="sr-only">Search within timeline events</label>
              <input
                id="timeline-event-search"
                type="search"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search timeline events…"
                className="min-w-0 flex-1 bg-transparent font-body text-body-sm text-on-surface placeholder:text-on-surface-variant outline-none"
              />
            </div>
          </div>

          {hasFilters && (
            <button type="button" onClick={onReset} className="inline-flex items-center gap-1.5 self-start rounded px-2 py-1 font-label text-label-sm text-on-surface-variant hover:text-primary sm:self-auto">
              <RotateCcw size={13} aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function FilterButton({ label, active, onClick }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 font-label text-label-md transition-colors ${
        active
          ? 'border-primary/40 bg-primary-container text-on-primary-container'
          : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:text-on-surface'
      }`}
    >
      {label}
    </button>
  );
}
