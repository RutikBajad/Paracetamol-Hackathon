import { Search } from 'lucide-react';

const selectClass = 'w-full rounded border border-outline-variant bg-surface-container-low px-2.5 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-0';

export default function PatientFilters({ filters, options, onChange, onReset }) {
  return (
    <section aria-label="Search and filter patient records" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <div className="grid grid-cols-1 items-center gap-gutter-sm sm:grid-cols-2 xl:grid-cols-12">
        <div className="flex min-w-0 items-center rounded border border-outline-variant bg-surface-container-low px-3 py-2 transition-colors focus-within:border-primary xl:col-span-3">
          <Search size={16} className="mr-2 shrink-0 text-on-surface-variant" aria-hidden="true" />
          <label htmlFor="directory-search-input" className="sr-only">Search by patient name or patient ID</label>
          <input
            id="directory-search-input"
            type="search"
            value={filters.query}
            onChange={(event) => onChange('query', event.target.value)}
            placeholder="Search name or ID..."
            className="w-full min-w-0 border-0 bg-transparent p-0 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
          />
        </div>

        <label className="sr-only" htmlFor="filter-department">Filter by department</label>
        <select id="filter-department" className={`${selectClass} xl:col-span-2`} value={filters.department} onChange={(event) => onChange('department', event.target.value)}>
          <option value="all">All Departments</option>
          {options.departments.map((department) => <option key={department}>{department}</option>)}
        </select>

        <label className="sr-only" htmlFor="filter-status">Filter by admission status</label>
        <select id="filter-status" className={`${selectClass} xl:col-span-2`} value={filters.status} onChange={(event) => onChange('status', event.target.value)}>
          <option value="all">All Statuses</option>
          {options.statuses.map((status) => <option key={status}>{status}</option>)}
        </select>

        <label className="sr-only" htmlFor="filter-gender">Filter by gender</label>
        <select id="filter-gender" className={`${selectClass} xl:col-span-2`} value={filters.gender} onChange={(event) => onChange('gender', event.target.value)}>
          <option value="all">All Genders</option>
          {options.genders.map((gender) => <option key={gender}>{gender}</option>)}
        </select>

        <label className="sr-only" htmlFor="filter-date">Filter by admission date range</label>
        <select id="filter-date" className={`${selectClass} xl:col-span-2`} value={filters.dateRange} onChange={(event) => onChange('dateRange', event.target.value)}>
          <option value="30d">Last 30 Days</option>
          <option value="7d">Last 7 Days</option>
          <option value="90d">Last 90 Days</option>
          <option value="all">All Dates</option>
        </select>

        <button type="button" onClick={onReset} className="w-full rounded border border-outline-variant bg-surface-container-high px-2.5 py-2 font-label text-label-md text-on-surface-variant transition-colors hover:border-primary/50 hover:text-primary xl:col-span-1">
          Clear
        </button>
      </div>
    </section>
  );
}
