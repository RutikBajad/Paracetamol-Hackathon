import { useState } from 'react';
import { ArrowRight, Bell, Hospital, Menu, Search } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { patients } from '../../data/patients';

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const query = search.trim().toLocaleLowerCase();
  const matchingPatients = query
    ? patients.filter((patient) =>
        [patient.name, patient.id, patient.department, patient.location, patient.doctor]
          .some((value) => value.toLocaleLowerCase().includes(query)),
      )
    : [];

  const submitSearch = (event) => {
    event.preventDefault();
    if (matchingPatients.length === 1) {
      navigate(`/patients/${encodeURIComponent(matchingPatients[0].id)}`);
      setSearch('');
    }
  };

  return (
    <header className={`spatial-topbar relative z-30 flex h-16 shrink-0 items-center justify-between gap-gutter-lg border-b border-outline-variant bg-surface-container-low px-3 md:px-page-margin${pathname === '/dashboard' ? ' is-dashboard' : ''}`}>
      <button
        type="button"
        onClick={onMenuClick}
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant md:hidden"
        aria-label="Open navigation"
      >
        <Menu size={18} />
      </button>

      <div className="relative min-w-0 flex-1 md:w-96 md:flex-none">
        <form
          role="search"
          onSubmit={submitSearch}
          className="flex w-full items-center rounded border border-outline-variant bg-surface-container px-3 py-2 focus-within:border-primary"
        >
          <Search size={16} className="mr-2 shrink-0 text-on-surface-variant" aria-hidden="true" />
          <label htmlFor="global-patient-search" className="sr-only">
            Search sample patients
          </label>
          <input
            id="global-patient-search"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setSearch('');
            }}
            aria-label="Search patient name, ID, department, or ward bed"
            aria-controls="global-patient-search-results"
            aria-expanded={Boolean(query)}
            placeholder="Search name, ID, department, or bed..."
            className="min-w-0 flex-1 border-0 bg-transparent p-0 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
          />
          <button type="submit" className="ml-2 text-on-surface-variant hover:text-primary" aria-label="Open matching patient">
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </form>
        {query && (
          <div
            id="global-patient-search-results"
            role="region"
            aria-label="Patient search results"
            className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 max-h-80 overflow-y-auto rounded-md border border-outline-variant bg-surface-container p-gutter-sm shadow-xl"
          >
            <p role="status" className="px-2 py-1 font-body text-body-sm text-on-surface-variant">
              {matchingPatients.length
                ? `${matchingPatients.length} matching sample patient${matchingPatients.length === 1 ? '' : 's'}`
                : 'No sample patient records match this search.'}
            </p>
            {matchingPatients.length > 0 && (
              <ul className="mt-1 flex flex-col gap-1">
                {matchingPatients.map((patient) => (
                  <li key={patient.id}>
                    <Link
                      to={`/patients/${encodeURIComponent(patient.id)}`}
                      onClick={() => setSearch('')}
                      className="flex flex-col gap-0.5 rounded px-2 py-2 text-on-surface hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <span className="font-label text-label-md">{patient.name} · {patient.id}</span>
                      <span className="font-body text-body-sm text-on-surface-variant">
                        {patient.department} · {patient.location}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-gutter-md">
        <div
          className="hidden items-center gap-gutter-sm rounded border border-outline-variant bg-surface-container px-3 py-2 text-on-surface lg:flex"
          title="Facility selection is not connected in this demo"
        >
            <Hospital size={16} className="text-primary" aria-hidden="true" />
            <span className="font-label text-label-md">Demo facility</span>
            <span className="rounded-full border border-outline-variant px-1.5 py-0.5 font-label text-[9px] text-on-surface-variant">SAMPLE</span>
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Open clinical notifications"
            aria-expanded={notificationsOpen}
            onClick={() => setNotificationsOpen((open) => !open)}
            className="relative flex h-10 w-10 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/50 hover:text-primary"
          >
            <Bell size={18} aria-hidden="true" />
          </button>
          {notificationsOpen && (
            <div className="absolute right-0 top-[calc(100%+8px)] w-72 rounded-md border border-outline-variant bg-surface-container p-gutter-md shadow-xl">
              <p className="font-title text-title-md text-on-surface">Clinical notifications</p>
              <p className="mt-gutter-xs font-body text-body-sm text-on-surface-variant">
                Synthetic demo signals only · no live clinical notifications are connected.
              </p>
            </div>
          )}
        </div>

        <div className="hidden items-center gap-gutter-md border-l border-outline-variant pl-gutter-sm sm:flex">
          <img
            src="/images/maya-lin.png"
            alt="Dr. Maya Lin"
            className="h-9 w-9 shrink-0 rounded-full border border-primary/40 object-cover"
          />
          <div className="hidden flex-col leading-tight xl:flex">
            <span className="font-label text-label-lg text-on-surface">Dr. Maya Lin</span>
            <span className="font-body text-body-sm text-on-surface-variant">Chief Medical Officer</span>
          </div>
        </div>
      </div>
    </header>
  );
}
