const metrics = [
  'Extraction precision',
  'Extraction recall',
  'Extraction F1',
  'Citation validity',
  'Hallucination rate',
  'Omission rate',
  'Medication error rate',
  'Response latency',
];

export default function EvaluationMetrics() {
  return (
    <section aria-labelledby="evaluation-metrics-title" className="space-y-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 id="evaluation-metrics-title" className="font-headline text-headline-md text-on-surface">Evaluation metrics</h2>
          <p className="mt-1 font-body text-body-sm text-on-surface-variant">Benchmark results require a defined test set and evaluation run.</p>
        </div>
        <span className="rounded-full border border-outline-variant bg-surface-container-low px-2.5 py-1 font-label text-label-sm text-on-surface-variant">No benchmark supplied</span>
      </header>
      <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric} className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md">
            <p className="font-label text-label-sm text-on-surface-variant">{metric}</p>
            <p className="mt-2 font-headline text-title-md text-on-surface">Not evaluated</p>
          </div>
        ))}
      </div>
      <p className="font-body text-body-sm leading-5 text-on-surface-variant">
        These are benchmark indicators, not event counts. No production or illustrative performance score is inferred from sample citation mappings.
      </p>
    </section>
  );
}
