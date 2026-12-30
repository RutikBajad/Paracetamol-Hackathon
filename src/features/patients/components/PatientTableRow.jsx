import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MoreVertical } from 'lucide-react';

const statusClassNames = {
  Critical: 'bg-error-container text-on-error-container',
  'Under Observation': 'bg-warning-container text-on-warning-container',
  Admitted: 'bg-primary-container text-on-primary-container',
  Outpatient: 'bg-secondary-container text-on-secondary-container',
  Discharged: 'bg-success-container text-on-success-container',
};

const avatarClassNames = {
  error: 'bg-error-container text-on-error-container',
  warning: 'bg-warning-container text-on-warning-container',
  primary: 'bg-primary-container text-on-primary-container',
  violet: 'bg-secondary-container text-on-secondary-container',
  success: 'bg-success-container text-on-success-container',
};

export default function PatientTableRow({ patient }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const initials = patient.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('');
  const profilePath = `/patients/${encodeURIComponent(patient.id)}`;

  return (
    <tr
      className="cursor-pointer transition-colors hover:bg-surface-container-high focus-within:bg-surface-container-high"
      onClick={() => navigate(profilePath)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' && event.target === event.currentTarget) navigate(profilePath);
      }}
      tabIndex={0}
      aria-label={`Open patient profile for ${patient.name}`}
    >
      <td className="whitespace-nowrap px-4 py-3.5">
        <div className="flex items-center gap-gutter-md">
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-label text-label-md ${avatarClassNames[patient.avatarTone]}`}>
            {initials}
          </div>
          <div className="flex flex-col">
            <Link to={profilePath} onClick={(event) => event.stopPropagation()} className="font-label text-label-lg text-on-surface hover:text-primary">
              {patient.name}
            </Link>
            <span className="font-body text-body-sm text-on-surface-variant">{patient.location}</span>
          </div>
        </div>
      </td>
      <td className="whitespace-nowrap px-4 py-3.5 font-body text-body-md text-on-surface tabular-nums">{patient.id}</td>
      <td className="whitespace-nowrap px-4 py-3.5 font-body text-body-md text-on-surface-variant tabular-nums">{patient.age} yrs · {patient.gender}</td>
      <td className="whitespace-nowrap px-4 py-3.5 font-body text-body-md text-on-surface">{patient.department}</td>
      <td className="whitespace-nowrap px-4 py-3.5 font-body text-body-md text-on-surface-variant">{patient.doctor}</td>
      <td className="whitespace-nowrap px-4 py-3.5 font-body text-body-md text-on-surface-variant tabular-nums">{patient.admissionDate}</td>
      <td className="whitespace-nowrap px-4 py-3.5">
        <span className={`rounded-full px-2 py-1 font-label text-label-sm ${statusClassNames[patient.status]}`}>{patient.status}</span>
      </td>
      <td className="px-4 py-3.5 text-right" onClick={(event) => event.stopPropagation()}>
        <div className="relative inline-flex items-center justify-end gap-gutter-sm">
          <button type="button" onClick={() => navigate(profilePath)} className="whitespace-nowrap rounded border border-outline-variant bg-surface-container-low px-3 py-1.5 font-label text-label-md text-primary transition-colors hover:border-primary/60">
            Profile
          </button>
          <button
            type="button"
            aria-label={`More actions for ${patient.name}`}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary/50 hover:text-on-surface"
          >
            <MoreVertical size={16} aria-hidden="true" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-10 z-30 w-48 rounded-md border border-outline-variant bg-surface-container-high py-1 text-left shadow-xl">
              <button type="button" onClick={() => navigate(profilePath)} className="w-full px-3 py-2 text-left font-body text-body-md text-on-surface hover:bg-surface-container">
                View Clinical Chart
              </button>
              <button type="button" onClick={() => navigate('/appointments')} className="w-full px-3 py-2 text-left font-body text-body-md text-on-surface hover:bg-surface-container">
                Schedule Follow-up
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}
