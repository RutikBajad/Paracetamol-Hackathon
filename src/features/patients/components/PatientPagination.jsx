import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function PatientPagination({ page, pageCount, pageSize, total, onPageChange, onPageSizeChange }) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);
  const pageButtons = Array.from({ length: pageCount }, (_, index) => index + 1);
  const visiblePages = pageButtons.length <= 5
    ? pageButtons
    : [...new Set([1, page - 1, page, page + 1, pageCount].filter((value) => value > 0 && value <= pageCount))].sort((a, b) => a - b);

  return (
    <footer className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-variant bg-surface-container-low px-gutter-lg py-3.5">
      <div className="flex flex-wrap items-center gap-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          <label htmlFor="rows-per-page" className="font-body text-body-sm text-on-surface-variant">Rows per page:</label>
          <select
            id="rows-per-page"
            value={pageSize}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            className="rounded border border-outline-variant bg-surface-container px-2.5 py-1 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none"
          >
            {[8, 15, 25].map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </div>
        <span aria-live="polite" className="font-body text-body-sm text-on-surface-variant tabular-nums">
          {total === 0 ? 'Showing 0 matching sample records' : `Showing ${start}–${end} of ${total} sample records`}
        </span>
      </div>

      <nav aria-label="Patient directory pagination" className="flex flex-wrap items-center gap-gutter-xs">
        <button type="button" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className="inline-flex items-center gap-1 rounded border border-outline-variant bg-surface-container px-2.5 py-1.5 font-label text-label-md text-on-surface disabled:cursor-not-allowed disabled:opacity-40">
          <ChevronLeft size={14} aria-hidden="true" /><span className="hidden sm:inline">Previous</span>
        </button>
        {visiblePages.map((number, index) => (
          <span key={number} className="contents">
            {index > 0 && number - visiblePages[index - 1] > 1 && <span aria-hidden="true" className="px-1 font-body text-body-sm text-on-surface-variant">…</span>}
            <button
              type="button"
              aria-current={page === number ? 'page' : undefined}
              aria-label={`Page ${number}`}
              onClick={() => onPageChange(number)}
              className={`h-8 min-w-8 rounded border px-2 font-label text-label-md tabular-nums ${
                page === number
                  ? 'border-primary/30 bg-primary-container text-on-primary-container'
                  : 'border-outline-variant bg-surface-container text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {number}
            </button>
          </span>
        ))}
        <button type="button" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} className="inline-flex items-center gap-1 rounded border border-outline-variant bg-surface-container px-2.5 py-1.5 font-label text-label-md text-on-surface disabled:cursor-not-allowed disabled:opacity-40">
          <span className="hidden sm:inline">Next</span><ChevronRight size={14} aria-hidden="true" />
        </button>
      </nav>
    </footer>
  );
}
