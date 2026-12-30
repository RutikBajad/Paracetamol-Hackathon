import { Activity, ArrowUpRight, BrainCircuit, Siren } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AlertsPatientHeader({ patient, patients, onPatientChange }) {
  return (
    <section aria-label="Clinical alerts patient context" className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container">
      <div className="flex flex-col gap-gutter-lg border-b border-outline-variant p-gutter-xl xl:flex-row xl:items-start xl:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-gutter-sm">
            <Siren size={19} className="shrink-0 text-error" aria-hidden="true" />
            <h1 className="font-headline text-headline-lg text-on-surface">Clinical Alerts</h1>
          </div>
          <p className="mt-1.5 max-w-2xl font-body text-body-md text-on-surface-variant">
            Source-linked documentation review signals for the selected patient.
          </p>
        </div>
        <span className="inline-flex max-w-fit items-center rounded-full border border-primary/30 bg-primary-container px-3 py-1.5 font-label text-label-sm text-on-primary-container">
          Review signals only · Clinician verification required
        </span>
      </div>

      <div className="grid gap-gutter-lg p-gutter-xl md:grid-cols-[minmax(240px,1.2fr)_repeat(2,minmax(0,1fr))] xl:grid-cols-[minmax(280px,1.2fr)_repeat(3,minmax(0,1fr))]">
        <div className="min-w-0">
          <label htmlFor="alerts-patient" className="mb-1.5 block font-label text-label-sm text-on-surface-variant">Patient context</label>
          <select
            id="alerts-patient"
            value={patient.id}
            onChange={(event) => onPatientChange(event.target.value)}
            className="w-full rounded border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-md text-on-surface outline-none focus:border-primary"
          >
            {patients.map((option) => (
              <option key={option.id} value={option.id}>{option.name} · {option.id}</option>
            ))}
          </select>
          <p className="mt-2 truncate font-headline text-title-md text-on-surface">{patient.name}</p>
          <p className="font-label text-label-sm text-on-surface-variant">{patient.id} · {patient.age} yrs · {patient.department}</p>
        </div>
        <ContextValue label="Primary physician" value={patient.doctor} />
        <ContextValue label="Location" value={patient.location} />
        <nav aria-label="Patient record navigation" className="flex flex-wrap content-center gap-2">
          <Link to={`/patients/${patient.id}`} className="inline-flex items-center gap-1.5 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-md text-on-surface hover:border-primary/50">
            Patient Profile <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
          <Link to={`/timeline/${patient.id}`} className="inline-flex items-center gap-1.5 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-md text-on-surface hover:border-primary/50">
            <Activity size={14} aria-hidden="true" /> Timeline
          </Link>
          <Link to={`/copilot/${patient.id}`} className="inline-flex items-center gap-1.5 rounded border border-secondary/40 bg-secondary/10 px-3 py-2 font-label text-label-md text-on-secondary-container hover:border-secondary/70">
            <BrainCircuit size={14} aria-hidden="true" /> Copilot
          </Link>
        </nav>
      </div>
      <div className="border-t border-warning/30 bg-warning-container/20 px-gutter-xl py-3">
        <p className="font-body text-body-sm leading-5 text-on-warning-container">
          Synthetic demo data only · Not verified clinical information · Signals distinguish missing documentation from confirmed problems. No diagnosis or treatment advice is provided.
        </p>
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
