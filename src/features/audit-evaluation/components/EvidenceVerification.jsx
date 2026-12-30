import { ArrowUpRight, CircleHelp, FileCheck2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EvidenceVerification({ claims, selectedClaimId, onClaimSelect, patient }) {
  const claim = claims.find((item) => item.id === selectedClaimId) ?? claims[0] ?? null;

  return (
    <section aria-labelledby="evidence-verification-title" className="min-w-0 rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-outline-variant pb-gutter-md">
        <div>
          <h2 id="evidence-verification-title" className="flex items-center gap-2 font-headline text-headline-md text-on-surface">
            <FileCheck2 size={17} className="text-primary" aria-hidden="true" />
            Evidence verification
          </h2>
          <p className="mt-1 font-body text-body-sm text-on-surface-variant">Static source-linked statement samples · no verifier is connected</p>
        </div>
        <span className="rounded-full border border-warning/30 bg-warning-container/30 px-2.5 py-1 font-label text-label-sm text-on-warning-container">Not independently verified</span>
      </header>

      {claims.length > 0 ? (
        <>
          <div className="mt-4">
            <label htmlFor="audit-claim-select" className="mb-1.5 block font-label text-label-sm text-on-surface-variant">Sample statement</label>
            <select
              id="audit-claim-select"
              value={claim?.id ?? ''}
              onChange={(event) => onClaimSelect(event.target.value)}
              className="w-full rounded border border-outline-variant bg-surface-container-low px-3 py-2 font-body text-body-sm text-on-surface outline-none focus:border-primary"
            >
              {claims.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
            </select>
          </div>

          {claim && (
            <>
              <div className="mt-3 rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
                <p className="font-label text-label-sm text-on-surface-variant">Original sample statement · {patient.name} · {patient.id}</p>
                <p className="mt-2 break-words font-body text-body-md leading-5 text-on-surface">{claim.statement}</p>
              </div>
              <div className="mt-3 space-y-3">
                <h3 className="font-label text-label-md text-on-surface">Exact source quotations</h3>
                {claim.evidence.map((source) => (
                  <article key={source.citationId} className="min-w-0 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="break-words font-label text-label-md text-on-surface">{source.documentTitle}</p>
                        <p className="mt-1 font-body text-body-sm text-on-surface-variant">{source.sectionHeading} · {source.documentDate} · {source.page} · {source.citationLabel}</p>
                      </div>
                      <Link
                        to={`/copilot/${patient.id}?citation=${encodeURIComponent(source.citationId)}`}
                        className="inline-flex shrink-0 items-center gap-1 font-label text-label-sm text-primary hover:underline"
                      >
                        Open source <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                    <blockquote className="mt-3 break-words border-l-2 border-primary pl-3 font-body text-body-sm leading-5 text-on-surface">
                      “{source.quotation}”
                    </blockquote>
                    {source.additionalContext && (
                      <blockquote className="mt-2 break-words border-l-2 border-outline pl-3 font-body text-body-sm leading-5 text-on-surface-variant">
                        “{source.additionalContext}”
                      </blockquote>
                    )}
                  </article>
                ))}
              </div>
              <p className="mt-3 rounded-md border border-warning/30 bg-warning-container/20 p-gutter-md font-body text-body-sm leading-5 text-on-warning-container">
                Verification result: Not independently verified. These quotations are matched to existing citation IDs; no deterministic quote/span comparison or clinical validation runs here.
              </p>
            </>
          )}
        </>
      ) : (
        <p className="mt-4 rounded-md border border-dashed border-outline-variant p-gutter-lg font-body text-body-sm text-on-surface-variant">
          No patient-specific source-linked statements are available in the supplied records.
        </p>
      )}

      <aside className="mt-4 rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
        <h3 className="flex items-center gap-2 font-label text-label-md text-on-surface">
          <CircleHelp size={15} className="text-on-surface-variant" aria-hidden="true" />
          Unsupported or rejected claims
        </h3>
        <p className="mt-1 font-body text-body-sm leading-5 text-on-surface-variant">
          No specific rejected claim or rejection result is represented in the existing Copilot data. No unsupported example is inferred here.
        </p>
      </aside>
    </section>
  );
}
