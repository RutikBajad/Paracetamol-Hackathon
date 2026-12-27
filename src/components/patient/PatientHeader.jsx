import { ArrowLeft, Clock3, Download, Edit3, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const statusStyles = {
  Critical: 'bg-error-container text-on-error-container',
  'Under Observation': 'bg-warning-container text-on-warning-container',
  Admitted: 'bg-primary-container text-on-primary-container',
  Outpatient: 'bg-secondary-container text-on-secondary-container',
  Discharged: 'bg-success-container text-on-success-container',
};

const avatarStyles = {
  error: 'bg-error-container text-on-error-container',
  warning: 'bg-warning-container text-on-warning-container',
  primary: 'bg-primary-container text-on-primary-container',
  violet: 'bg-secondary-container text-on-secondary-container',
  success: 'bg-success-container text-on-success-container',
};

export default function PatientHeader({ patient, details }) {
  const initials = patient.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('');
  const location = patient.location.replace(' · ', ', ');

  return (
    <section aria-label="Patient header" className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-xl">
      <Link to="/patients" className="inline-flex items-center gap-1 self-start font-label text-label-md text-primary hover:underline">
        <ArrowLeft size={15} aria-hidden="true" />
        Back to Patient Directory
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-gutter-lg">
        <div className="flex items-center gap-gutter-lg">
          <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-outline-variant font-headline text-headline-lg ${avatarStyles[patient.avatarTone]}`}>
            {initials}
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-gutter-md">
              <h1 className="font-headline text-headline-lg text-on-surface">{patient.name}</h1>
              <span className="rounded border border-outline-variant bg-surface-container-low px-2.5 py-0.5 font-label text-label-md text-on-surface tabular-nums">{patient.id}</span>
              <span className={`rounded-full px-2.5 py-1 font-label text-label-sm ${statusStyles[patient.status] ?? 'bg-surface-container-low text-on-surface-variant'}`}>
                {patient.status}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant">
              <span className="font-body text-body-md tabular-nums">{patient.age} yrs · {patient.gender}</span>
              <span className="font-body text-body-md">{patient.department} · {location}</span>
              <span className="font-body text-body-md">Primary physician: <strong className="font-medium text-on-surface">{details?.displayDoctor ?? patient.doctor}</strong></span>
              <span className="font-body text-body-md tabular-nums">Admitted: {patient.admissionDate}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <Link to={`/timeline/${patient.id}`} className="inline-flex items-center justify-center gap-gutter-sm rounded border border-outline-variant bg-surface-container-high px-4 py-2 font-label text-label-lg text-on-surface transition-colors hover:border-primary/60">
            <Clock3 size={15} aria-hidden="true" /> Clinical Timeline
          </Link>
          <Link to={`/copilot/${patient.id}`} className="inline-flex items-center justify-center gap-gutter-sm rounded border border-secondary/50 bg-secondary/10 px-4 py-2 font-label text-label-lg text-on-secondary-container transition-colors hover:border-secondary">
            <Sparkles size={15} aria-hidden="true" /> Open Copilot
          </Link>
          <button type="button" className="inline-flex items-center justify-center gap-gutter-sm rounded border border-outline-variant bg-surface-container-high px-4 py-2 font-label text-label-lg text-on-surface transition-colors hover:border-primary/60">
            <Edit3 size={15} aria-hidden="true" /> Edit Profile
          </button>
          <button type="button" className="inline-flex items-center justify-center gap-gutter-sm rounded bg-primary px-4 py-2 font-label text-label-lg text-on-primary transition-opacity hover:opacity-90">
            <Download size={15} aria-hidden="true" /> Download Report
          </button>
        </div>
      </div>
      <p className="rounded border border-warning/30 bg-warning-container/40 px-3 py-2 font-body text-body-sm text-on-warning-container">
        Synthetic demonstration record · Not verified clinical information
      </p>
    </section>
  );
}
