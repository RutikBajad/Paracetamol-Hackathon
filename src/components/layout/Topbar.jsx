import { useState } from 'react';
import { ArrowRight, Bell, ChevronDown, Hospital, Menu, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const hospitalOptions = [
  'Metro General — North',
  'Metro General — South',
  'Metro General — East',
];

export default function Topbar({ onMenuClick }) {
  const { pathname } = useLocation();
  const [search, setSearch] = useState('');
  const [hospitalOpen, setHospitalOpen] = useState(false);
  const [hospital, setHospital] = useState(hospitalOptions[0]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const submitSearch = (event) => {
    event.preventDefault();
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

      <form
        role="search"
        onSubmit={submitSearch}
        className="flex w-96 max-w-full items-center rounded border border-outline-variant bg-surface-container px-3 py-2 focus-within:border-primary"
      >
        <Search size={16} className="mr-2 shrink-0 text-on-surface-variant" aria-hidden="true" />
        <label htmlFor="global-patient-search" className="sr-only">
          Global patient search
        </label>
        <input
          id="global-patient-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          aria-label="Search patient, MRN, or ward bed"
          placeholder="Search patient, MRN, or ward bed..."
          className="min-w-0 flex-1 border-0 bg-transparent p-0 text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-0"
        />
        <button type="submit" className="ml-2 text-on-surface-variant hover:text-primary" aria-label="Submit search">
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>

      <div className="flex shrink-0 items-center gap-gutter-md">
        <div className="relative hidden lg:block">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={hospitalOpen}
            onClick={() => setHospitalOpen((open) => !open)}
            className="flex items-center gap-gutter-sm rounded border border-outline-variant bg-surface-container px-3 py-2 text-on-surface hover:border-primary/50"
          >
            <Hospital size={16} className="text-primary" aria-hidden="true" />
            <span className="font-label text-label-md">{hospital}</span>
            <ChevronDown size={16} className="text-on-surface-variant" aria-hidden="true" />
          </button>
          {hospitalOpen && (
            <div
              role="listbox"
              aria-label="Hospital location"
              className="absolute right-0 top-[calc(100%+8px)] w-56 overflow-hidden rounded-md border border-outline-variant bg-surface-container p-gutter-xs shadow-xl"
            >
              {hospitalOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="option"
                  aria-selected={hospital === option}
                  onClick={() => {
                    setHospital(option);
                    setHospitalOpen(false);
                  }}
                  className="block w-full rounded px-3 py-2 text-left font-label text-label-md text-on-surface hover:bg-surface-container-high"
                >
                  {option}
                </button>
              ))}
            </div>
          )}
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
