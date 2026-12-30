import { Activity, ArrowUpRight, BrainCircuit, Clock3, UserRoundSearch } from 'lucide-react';
import { Link } from 'react-router-dom';

function getPatientLabel(patient) {
  return `${patient.name} · ${patient.id}`;
}

export default function TimelinePatientHeader({ patient, patients, onPatientChange }) {
  const listId = 'timeline-patient-options';
  const wing = patient.location.split(' · ')[0];

  const handlePatientSearch = (event) => {
    const value = event.target.value.trim().toLocaleLowerCase();
    const match = patients.find((option) => (
      getPatientLabel(option).toLocaleLowerCase() === value
      || option.id.toLocaleLowerCase() === value
      || option.name.toLocaleLowerCase() === value
    ));

    if (match) onPatientChange(match.id);
  };

  return (
    <section aria-label="Clinical timeline header and selected patient" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-xl">
      <div className="flex flex-col gap-gutter-lg xl:flex-row xl:items-start xl:justify-between">
        <div>
          <div className="flex items-center gap-gutter-sm">
            <Activity size={19} className="text-primary" aria-hidden="true" />
            <h1 className="font-headline text-headline-lg text-on-surface">Clinical Timeline</h1>
          </div>
          <p className="mt-1.5 font-body text-body-md text-on-surface-variant">
            A chronological view of available patient history and clinical events.
          </p>
        </div>

        <div className="flex w-full flex-col gap-gutter-sm sm:flex-row xl:w-auto">
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded border border-outline-variant bg-surface-container-low px-3 py-2 focus-within:border-primary xl:w-[290px]">
            <UserRoundSearch size={16} className="shrink-0 text-primary" aria-hidden="true" />
            <label htmlFor="timeline-patient-search" className="sr-only">Search patients by name or ID</label>
            <input
              id="timeline-patient-search"
              type="search"
              list={listId}
              defaultValue={getPatientLabel(patient)}
              onChange={handlePatientSearch}
              placeholder="Search patient name or ID"
              className="min-w-0 flex-1 bg-transparent font-body text-body-sm text-on-surface placeholder:text-on-surface-variant outline-none"
            />
            <datalist id={listId}>
              {patients.map((option) => (
                <option key={option.id} value={getPatientLabel(option)} />
              ))}
            </datalist>
          </div>

          <Link
            to={`/patients/${patient.id}`}
            className="inline-flex items-center justify-center gap-2 rounded border border-outline-variant bg-surface-container-high px-3 py-2 font-label text-label-md text-on-surface transition-colors hover:border-primary/50"
          >
            Patient Profile
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link
            to={`/copilot/${patient.id}`}
            className="inline-flex items-center justify-center gap-2 rounded border border-secondary/40 bg-secondary/10 px-3 py-2 font-label text-label-md text-on-secondary-container transition-colors hover:border-secondary/70"
          >
            <BrainCircuit size={14} aria-hidden="true" />
            Copilot
          </Link>
        </div>
      </div>

      <div className="mt-gutter-lg flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-outline-variant pt-gutter-md font-body text-body-md text-on-surface-variant">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" aria-hidden="true" />
          <strong className="font-semibold text-on-surface">{patient.name}</strong>
        </span>
        <span className="tabular-nums">ID: <strong className="font-medium text-on-surface">{patient.id}</strong></span>
        <span className="tabular-nums">Age: <strong className="font-medium text-on-surface">{patient.age} yrs ({patient.gender})</strong></span>
        <span>Department: <strong className="font-medium text-on-surface">{patient.department}{wing ? ` · ${wing}` : ''}</strong></span>
        <span>Assigned Doctor: <strong className="font-medium text-on-surface">{patient.doctor}</strong></span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-warning-container/50 px-2 py-1 font-label text-label-sm text-on-warning-container">
          <Clock3 size={12} aria-hidden="true" />
          Synthetic demo records
        </span>
      </div>
    </section>
  );
}
