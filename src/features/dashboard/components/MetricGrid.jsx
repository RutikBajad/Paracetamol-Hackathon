import { Bed, CalendarDays, Hospital, Users } from 'lucide-react';

const icons = { users: Users, hospital: Hospital, bed: Bed, calendar: CalendarDays };

function MetricCard({ metric }) {
  const Icon = icons[metric.icon];
  const badgeClasses = {
    success: 'bg-success-container text-on-success-container',
    primary: 'bg-primary-container text-on-primary-container',
    warning: 'bg-warning-container text-on-warning-container',
    violet: 'bg-secondary-container text-on-secondary-container',
  };
  const iconClasses = metric.badgeTone === 'warning' ? 'text-warning' : metric.badgeTone === 'violet' ? 'text-secondary' : 'text-primary';

  return (
    <article className="spatial-panel flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex items-center justify-between gap-gutter-sm">
        <h2 className="font-title text-title-md text-on-surface">{metric.title}</h2>
        <Icon size={18} className={iconClasses} aria-hidden="true" />
      </header>
      <div className="flex items-baseline justify-between gap-gutter-sm">
        <p className="font-headline text-[36px] font-bold leading-[42px] tracking-[-0.75px] text-on-surface tabular-nums">{metric.value}</p>
        <span className={`rounded-full px-2.5 py-1 font-label text-label-sm tabular-nums ${badgeClasses[metric.badgeTone]}`}>
          {metric.badge}
        </span>
      </div>
      <p className="font-body text-body-sm text-on-surface-variant">{metric.detail}</p>
    </article>
  );
}

export default function MetricGrid({ metrics }) {
  return (
    <section aria-label="Key hospital metrics" className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => <MetricCard key={metric.title} metric={metric} />)}
    </section>
  );
}
