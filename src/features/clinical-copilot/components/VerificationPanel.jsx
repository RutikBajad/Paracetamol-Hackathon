import { ClipboardCheck, CircleHelp } from 'lucide-react';

export default function VerificationPanel({ verification }) {
  return (
    <section aria-labelledby="verification-panel-title" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 id="verification-panel-title" className="flex items-center gap-2 font-headline text-headline-md text-on-surface">
            <ClipboardCheck size={17} className="text-primary" aria-hidden="true" />
            Verification &amp; audit
          </h2>
          <p className="mt-1 font-body text-body-sm text-on-surface-variant">Transparent demo indicators · no verification engine</p>
        </div>
        <span className="rounded-full border border-warning/30 bg-warning-container/30 px-2 py-1 font-label text-label-sm text-on-warning-container">{verification.status}</span>
      </header>

      <div className="grid gap-2 sm:grid-cols-2">
        <AuditValue label="Reference markers" value={`${verification.citationCount} in sample data`} />
        <AuditValue label="Source-linked summary claims" value={`${verification.citedSummarySections} sections`} />
        <AuditValue label="Missing-information flags" value={verification.missingInformationCount} />
        <AuditValue label="Unsupported claims removed" value={verification.unsupportedRemoved} />
        <AuditValue label="Model / version" value={verification.model} />
      </div>
      <div className="mt-3 flex items-start gap-2 rounded-md border border-outline-variant bg-surface-container-low p-3">
        <CircleHelp className="mt-0.5 shrink-0 text-on-surface-variant" size={15} aria-hidden="true" />
        <p className="font-body text-body-sm leading-5 text-on-surface-variant">{verification.note}</p>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-outline-variant pt-3">
        <span className="font-label text-label-sm text-on-surface-variant">Quote-to-source mapping</span>
        <span className="font-label text-label-sm text-warning">Not independently verified</span>
      </div>
    </section>
  );
}

function AuditValue({ label, value }) {
  return (
    <div className="rounded-md border border-outline-variant bg-surface-container-low px-3 py-2.5">
      <p className="font-label text-label-sm text-on-surface-variant">{label}</p>
      <p className="mt-1 font-label text-label-md text-on-surface">{value}</p>
    </div>
  );
}
