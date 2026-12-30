import { ShieldAlert } from 'lucide-react';

export default function TimelineScopeNote({ hasSourceRecords }) {
  return (
    <aside className="flex items-start gap-2 rounded-md border border-warning/30 bg-warning-container/20 px-gutter-lg py-3" aria-label="Timeline data limitations">
      <ShieldAlert className="mt-0.5 shrink-0 text-warning" size={15} aria-hidden="true" />
      <p className="font-body text-body-sm leading-5 text-on-warning-container">
        Synthetic demonstration records only · Not clinically verified · {hasSourceRecords
          ? 'Dates and source excerpts are shown as recorded; year-only history is not assigned a month or day.'
          : 'No patient-specific timeline data is supplied for this directory record.'}
        {' '}No diagnoses or treatment recommendations are generated.
      </p>
    </aside>
  );
}
