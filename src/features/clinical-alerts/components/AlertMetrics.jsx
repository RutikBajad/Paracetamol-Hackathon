import { Activity, CircleAlert, FileWarning, ShieldCheck } from 'lucide-react';

const metrics = [
  { key: 'active', label: 'Open review signals', detail: 'Not marked resolved', icon: Activity, tone: 'primary' },
  { key: 'critical', label: 'Critical', detail: 'Requires source-supported evidence', icon: CircleAlert, tone: 'error' },
  { key: 'warning', label: 'Warnings', detail: 'Documentation review', icon: FileWarning, tone: 'warning' },
  { key: 'informational', label: 'Informational', detail: 'Context not clarified', icon: ShieldCheck, tone: 'muted' },
];

const toneStyles = {
  primary: 'border-primary/30 bg-primary-container/50 text-primary',
  error: 'border-error/35 bg-error-container/40 text-error',
  warning: 'border-warning/35 bg-warning-container/40 text-warning',
  muted: 'border-outline-variant bg-surface-container-low text-on-surface-variant',
};

export default function AlertMetrics({ alerts, statuses }) {
  const openAlerts = alerts.filter((alert) => statuses[alert.statusKey] !== 'Resolved');
  const counts = {
    active: openAlerts.length,
    critical: openAlerts.filter((alert) => alert.severity === 'Critical').length,
    warning: openAlerts.filter((alert) => alert.severity === 'Warning').length,
    informational: openAlerts.filter((alert) => alert.severity === 'Informational').length,
  };

  return (
    <section aria-label="Alert overview metrics" className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ key, label, detail, icon: Icon, tone }) => (
        <article key={key} className={`flex min-w-0 items-center justify-between gap-gutter-md rounded-lg border bg-surface-container p-gutter-lg ${tone === 'error' && counts[key] ? 'border-error/45' : tone === 'warning' && counts[key] ? 'border-warning/40' : 'border-outline-variant'}`}>
          <div className="min-w-0">
            <h2 className="font-label text-label-md text-on-surface-variant">{label}</h2>
            <p className={`mt-1 font-headline text-headline-lg tabular-nums ${tone === 'error' && counts[key] ? 'text-error' : tone === 'warning' && counts[key] ? 'text-warning' : 'text-on-surface'}`}>{counts[key]}</p>
            <p className="mt-1 font-body text-body-sm leading-4 text-on-surface-variant">{detail}</p>
          </div>
          <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md border ${toneStyles[tone]}`}>
            <Icon size={17} aria-hidden="true" />
          </span>
        </article>
      ))}
    </section>
  );
}
