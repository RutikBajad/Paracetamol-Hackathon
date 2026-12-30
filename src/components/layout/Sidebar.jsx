import { NavLink } from 'react-router-dom';
import {
  Accessibility,
  Activity,
  Building2,
  CalendarDays,
  ClipboardCheck,
  LayoutDashboard,
  Stethoscope,
  Settings,
  Siren,
  Users,
  Workflow,
  X,
  BrainCircuit,
  FileText,
  ChartNoAxesCombined,
  Map,
} from 'lucide-react';
import { useLocation } from 'react-router-dom';

const navigationItems = [
  { label: 'Hospital Overview', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Patients', to: '/patients', icon: Users },
  { label: 'Human Atlas', to: '/human-atlas', icon: Accessibility },
  { label: 'Doctors', to: '/doctors', icon: Stethoscope },
  { label: 'Appointments', to: '/appointments', icon: CalendarDays },
  { label: 'Departments', to: '/departments', icon: Building2 },
  { label: 'Smart Hospital', to: '/smart-hospital', icon: Map },
  { label: 'AI Clinical Copilot', to: '/copilot', icon: BrainCircuit, accent: 'violet' },
  { label: 'Clinical Timeline', to: '/timeline', icon: Workflow },
  { label: 'Clinical Alerts', to: '/alerts', icon: Siren },
  { label: 'Audit & Evaluation', to: '/audit', icon: ClipboardCheck },
];

const dashboardNavigationItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Patients', to: '/patients', icon: Users },
  { label: 'Human Atlas', to: '/human-atlas', icon: Accessibility },
  { label: 'Doctors', to: '/doctors', icon: Stethoscope },
  { label: 'Hospitals', to: '/departments', icon: Building2 },
  { label: 'Smart Hospital', to: '/smart-hospital', icon: Map },
  { label: 'Appointments', to: '/appointments', icon: CalendarDays },
  { label: 'Clinical Documentation', to: '/timeline', icon: FileText },
  { label: 'Model Performance', to: '/audit', icon: ChartNoAxesCombined },
  { label: 'Predictions', to: '/copilot', icon: BrainCircuit, accent: 'violet' },
  { label: 'Clinical Alerts', to: '/alerts', icon: Siren },
  { label: 'Settings', to: '/settings', icon: Settings },
];

function ClinixLogo() {
  return (
    <div className="flex items-center gap-gutter-md px-2 py-1">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-primary/40 bg-primary-container">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 3V7M12 17V21M3 12H7M17 12H21" stroke="#16D9CB" strokeWidth="2" strokeLinecap="round" />
          <path d="M7.5 12H9.5L11 9L13 15L14.5 12H16.5" stroke="#806BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="9" stroke="#16D9CB" strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-headline text-headline-md leading-none text-on-surface">ClinixAI</span>
        <span className="mt-1 font-label text-label-sm text-primary">Connected Care</span>
      </div>
    </div>
  );
}

export default function Sidebar({ mobileOpen = false, onClose }) {
  const { pathname } = useLocation();
  const isDashboard = pathname === '/dashboard';
  const items = isDashboard ? dashboardNavigationItems : navigationItems;
  const linkClasses = ({ isActive }) =>
    `sidebar-link flex items-center justify-between gap-gutter-sm rounded px-3 py-2.5 transition-colors ${
      isActive
        ? 'border border-primary/30 bg-primary-container text-on-primary-container'
        : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'
    }`;

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-navy-canvas/70 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`spatial-sidebar fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col justify-between border-r border-outline-variant bg-surface-container-low p-gutter-lg transition-transform duration-200 md:relative md:z-20 md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Primary navigation"
      >
        <div className="flex min-h-0 flex-col gap-gutter-xl">
          <div className="flex items-center justify-between">
            <NavLink to="/dashboard" onClick={onClose} aria-label="ClinixAI dashboard">
              <ClinixLogo />
            </NavLink>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface md:hidden"
              aria-label="Close sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex flex-col gap-gutter-xs" aria-label="Primary clinical navigation">
            {items.map(({ label, to, icon: Icon, accent }) => (
              <NavLink key={to} to={to} className={linkClasses} onClick={onClose}>
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-gutter-md">
                      <Icon
                        size={15}
                        strokeWidth={isActive ? 2.2 : 1.8}
                        className={
                          isActive
                            ? 'text-primary'
                            : accent === 'violet'
                              ? 'text-secondary'
                              : 'text-on-surface-variant'
                        }
                        aria-hidden="true"
                      />
                      <span className="font-label text-label-lg">{label}</span>
                    </span>
                    {accent === 'violet' ? (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}

            {!isDashboard && <NavLink to="/settings" className={linkClasses} onClick={onClose}>
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-gutter-md">
                    <Settings
                      size={15}
                      strokeWidth={isActive ? 2.2 : 1.8}
                      className={isActive ? 'text-primary' : 'text-on-surface-variant'}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-lg">Settings</span>
                  </span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />}
                </>
              )}
            </NavLink>}
          </nav>
        </div>

        <div className="rounded-md border border-outline-variant bg-surface-container p-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="flex items-center gap-gutter-xs font-label text-label-sm text-primary">
              <Activity size={13} aria-hidden="true" />
              {isDashboard ? 'Illustrative dataset' : 'HL7 FHIR Sync'}
            </span>
            {isDashboard
              ? <span className="rounded-full border border-outline-variant px-1.5 py-0.5 font-label text-[9px] text-on-surface-variant">DEMO</span>
              : <span className="h-2 w-2 rounded-full bg-success" aria-label="Connected" />}
          </div>
          <p className="mt-gutter-xs font-body text-body-sm text-on-surface-variant tabular-nums">
            {isDashboard ? 'Static sample data · no live sync' : 'All 6 wings connected · 14ms'}
          </p>
        </div>
      </aside>
    </>
  );
}
