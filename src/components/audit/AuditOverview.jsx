import { Activity, CircleHelp, FileCheck2, Gauge, ShieldCheck } from 'lucide-react';

const metrics = [
  {
    key: 'queries',
    label: 'Total Copilot queries',
    icon: Activity,
    tone: 'primary',
    value: (events) => events.filter((event) => event.eventType === 'Sample question submitted' || event.eventType === 'Free-text query submitted').length,
    detail: 'User-submitted demo interactions in this tab',
  },
  { key: 'verified', label: 'Verified claims', icon: ShieldCheck, tone: 'muted', value: () => 'Not evaluated', detail: 'No verification engine is connected' },
  { key: 'citation', label: 'Citation validity', icon: FileCheck2, tone: 'muted', value: () => 'Not evaluated', detail: 'Reference mapping is not validation' },
  { key: 'rejected', label: 'Unsupported claims rejected', icon: CircleHelp, tone: 'muted', value: () => 'Not calculated', detail: 'No rejection outcomes are recorded' },
  { key: 'latency', label: 'Average response latency', icon: Gauge, tone: 'muted', value: () => 'Not measured', detail: 'No timing instrumentation is connected' },
];

const toneStyles = {
  primary: 'border-primary/30 bg-primary-container/50 text-primary',
  muted: 'border-outline-variant bg-surface-container-low text-on-surface-variant',
};

export default function AuditOverview({ events }) {
  return (
    <section aria-label="Audit overview" className="space-y-gutter-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-headline text-headline-md text-on-surface">Audit overview</h2>
        <span className="rounded-full border border-secondary/30 bg-secondary/10 px-2.5 py-1 font-label text-label-sm text-on-secondary-container">
          Illustrative demo data · not production telemetry
        </span>
      </div>
      <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map(({ key, label, icon: Icon, tone, value, detail }) => (
          <article key={key} className="relative min-w-0 rounded-lg border border-outline-variant bg-surface-container p-gutter-md">
            <div className="min-w-0">
              <h3 className="max-w-[calc(100%-36px)] font-label text-label-sm text-on-surface-variant">{label}</h3>
              <p className="mt-2 break-words font-headline text-title-md text-on-surface tabular-nums">{value(events)}</p>
              <p className="mt-1 font-body text-body-sm leading-4 text-on-surface-variant">{detail}</p>
            </div>
            <span className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md border ${toneStyles[tone]}`}>
              <Icon size={16} aria-hidden="true" />
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
