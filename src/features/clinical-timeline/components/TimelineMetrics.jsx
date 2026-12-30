import { Activity, CalendarRange, FileText, Tags } from 'lucide-react';

const icons = [Activity, FileText, Tags, CalendarRange];

export default function TimelineMetrics({ metrics }) {
  return (
    <section aria-label="Timeline overview metrics" className="grid gap-gutter-md sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => {
        const Icon = icons[index];
        return (
          <article key={metric.label} className="flex items-center justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="font-label text-label-md text-on-surface-variant">{metric.label}</span>
              <span className="font-headline text-headline-lg tabular-nums text-on-surface">{metric.value}</span>
              <span className="font-body text-body-sm text-primary">{metric.detail}</span>
            </div>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-primary/30 bg-primary-container">
              <Icon size={19} className="text-primary" aria-hidden="true" />
            </span>
          </article>
        );
      })}
    </section>
  );
}
