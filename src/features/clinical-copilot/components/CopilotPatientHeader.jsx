import { ArrowUpRight, Clock3, FilePlus2, ShieldAlert, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CopilotPatientHeader({ patient, patients, sourceCount, onPatientChange, onUploadClick, uploadMessage }) {
  const initials = patient.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('');
  const location = patient.location.replace(' · ', ', ');

  return (
    <section className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container">
      <div className="flex flex-col gap-5 border-b border-outline-variant p-gutter-xl lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-secondary/30 bg-secondary/15 font-headline text-title-md text-on-secondary-container">
            <Sparkles size={21} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-label text-label-sm uppercase tracking-[0.12em] text-secondary">ClinixAI · Evidence workspace</p>
            <h1 className="mt-1 font-headline text-headline-lg text-on-surface">AI Clinical Copilot</h1>
            <p className="mt-1 max-w-2xl font-body text-body-md leading-5 text-on-surface-variant">
              Source-linked review of synthetic sample records. No AI model or clinical verification is connected.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onUploadClick}
            className="inline-flex items-center gap-2 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-md text-on-surface transition-colors hover:border-secondary/60"
          >
            <FilePlus2 size={15} aria-hidden="true" />
            Add source files
          </button>
          <Link
            to={`/patients/${patient.id}`}
            className="inline-flex items-center gap-2 rounded bg-secondary px-3 py-2 font-label text-label-md text-on-secondary transition-opacity hover:opacity-90"
          >
            Patient profile
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link
            to={`/timeline/${patient.id}`}
            className="inline-flex items-center gap-2 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-md text-on-surface transition-colors hover:border-primary/50"
          >
            <Clock3 size={14} aria-hidden="true" />
            Clinical Timeline
          </Link>
        </div>
      </div>

      <div className="grid gap-gutter-lg p-gutter-xl md:grid-cols-[minmax(240px,1.3fr)_repeat(4,minmax(120px,1fr))]">
        <div className="flex min-w-0 flex-col justify-center">
          <label htmlFor="copilot-patient" className="mb-1.5 font-label text-label-sm text-on-surface-variant">Patient context</label>
          <select
            id="copilot-patient"
            value={patient.id}
            onChange={(event) => onPatientChange(event.target.value)}
            className="w-full rounded border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-md text-on-surface outline-none focus:border-secondary"
          >
            {patients.map((option) => (
              <option key={option.id} value={option.id}>{option.name} · {option.id}</option>
            ))}
          </select>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-container-high font-headline text-label-lg text-on-surface">
              {initials}
            </span>
            <div className="min-w-0">
              <p className="truncate font-headline text-title-md text-on-surface">{patient.name}</p>
              <p className="font-label text-label-sm text-on-surface-variant">{patient.id} · {patient.age} yrs · {patient.gender}</p>
            </div>
          </div>
        </div>

        <ContextValue label="Department" value={patient.department} />
        <ContextValue label="Primary physician" value={patient.doctor} />
        <ContextValue label="Patient status" value={patient.status} />
        <ContextValue label="Sample sources" value={`${sourceCount} documents`} />
      </div>

      <div className="flex flex-col gap-2 border-t border-outline-variant bg-warning-container/20 px-gutter-xl py-3 sm:flex-row sm:items-center">
        <ShieldAlert className="shrink-0 text-warning" size={15} aria-hidden="true" />
        <p className="font-body text-body-sm leading-5 text-on-warning-container">
          Synthetic demo data only · Not verified clinical information · No diagnosis, treatment recommendation, or order is generated.
        </p>
        {uploadMessage && <p className="font-label text-label-sm text-on-surface-variant sm:ml-auto" role="status">{uploadMessage}</p>}
      </div>
    </section>
  );
}

function ContextValue({ label, value }) {
  return (
    <div className="flex min-w-0 flex-col justify-center gap-1">
      <span className="font-label text-label-sm text-on-surface-variant">{label}</span>
      <span className="break-words font-body text-body-md text-on-surface">{value}</span>
    </div>
  );
}
