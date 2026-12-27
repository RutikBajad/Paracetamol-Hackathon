import { FileSearch2 } from 'lucide-react';

export default function TimelineEvidenceSummary({ documentCount, referenceCount, yearOnlyCount, hasRecords }) {
  return (
    <aside aria-labelledby="timeline-evidence-title" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex items-center gap-2 border-b border-outline-variant pb-gutter-md">
        <FileSearch2 size={17} className="text-primary" aria-hidden="true" />
        <h2 id="timeline-evidence-title" className="font-headline text-headline-md text-on-surface">Evidence coverage</h2>
      </header>
      {hasRecords ? (
        <>
          <dl className="mt-gutter-md grid grid-cols-2 gap-2">
            <EvidenceValue label="Source documents" value={documentCount} />
            <EvidenceValue label="Reference markers" value={referenceCount} />
            <EvidenceValue label="Year-only dates" value={yearOnlyCount} />
            <EvidenceValue label="Lab-result sources" value="None supplied" />
          </dl>
          <p className="mt-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-sm leading-5 text-on-surface-variant">
            Entries are assembled from this patient’s fictional Copilot sample documents. No lab-result document is included; absence from this sample is not a clinical negative.
          </p>
        </>
      ) : (
        <p className="mt-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-sm leading-5 text-on-surface-variant">
          No patient-specific Copilot documents or timeline entries are supplied for this directory sample.
        </p>
      )}
    </aside>
  );
}

function EvidenceValue({ label, value }) {
  return (
    <div className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2.5">
      <dt className="font-label text-label-sm text-on-surface-variant">{label}</dt>
      <dd className="mt-1 break-words font-label text-label-md text-on-surface">{value}</dd>
    </div>
  );
}
