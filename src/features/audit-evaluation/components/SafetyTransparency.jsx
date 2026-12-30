import { ShieldCheck } from 'lucide-react';

const principles = [
  ['Source-linked responses', 'Demo answers can reference supplied sample excerpts; a citation mapping alone does not establish that a claim is correct.'],
  ['Deterministic quote/span verification', 'No verifier is connected. Exact quotations are shown for inspection but are not automatically validated against a clinical claim.'],
  ['Patient-scoped evidence', 'Source documents and citations are looked up using the event or claim patient ID; records are not shared across patient contexts.'],
  ['Unsupported-claim rejection', 'No rejection engine or specific rejected claim is present in the supplied data. Rejection totals remain uncalculated.'],
  ['Audit traceability', 'Only Copilot questions and citation-open actions performed in this tab are listed. They clear on reload and are not backend audit records.'],
  ['Human review', 'Synthetic data only. No diagnosis or treatment advice is generated; clinician review remains necessary for real clinical decisions.'],
];

export default function SafetyTransparency() {
  return (
    <section aria-labelledby="audit-safety-title" className="rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex items-center gap-2 border-b border-outline-variant pb-gutter-md">
        <ShieldCheck size={18} className="text-primary" aria-hidden="true" />
        <h2 id="audit-safety-title" className="font-headline text-headline-md text-on-surface">Safety &amp; transparency</h2>
      </header>
      <dl className="mt-3 grid gap-gutter-sm sm:grid-cols-2 xl:grid-cols-3">
        {principles.map(([title, description]) => (
          <div key={title} className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
            <dt className="font-label text-label-md text-on-surface">{title}</dt>
            <dd className="mt-1 font-body text-body-sm leading-5 text-on-surface-variant">{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
