import { AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PriorityAlerts({ alerts }) {
  return (
    <article className="spatial-panel flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <AlertCircle size={18} className="text-error" aria-hidden="true" />
          <h2 className="font-headline text-headline-md text-on-surface">Priority Clinical Alerts</h2>
        </div>
        <Link to="/alerts" className="rounded-full bg-error-container px-2.5 py-1 font-label text-label-sm text-on-error-container tabular-nums">2 Critical</Link>
      </header>
      <div className="flex flex-col gap-gutter-sm">
        {alerts.map((alert) => (
          <div key={alert.title} className={`flex items-start justify-between gap-gutter-md rounded-md border p-gutter-md ${alert.severity === 'Critical' ? 'border-error/40 bg-surface-container-low' : 'border-warning/40 bg-surface-container-low'}`}>
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">{alert.title}</span>
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">{alert.detail}</span>
            </div>
            <span className={`shrink-0 rounded-full px-2 py-0.5 font-label text-label-sm ${alert.severity === 'Critical' ? 'bg-error-container text-on-error-container' : 'bg-warning-container text-on-warning-container'}`}>
              {alert.severity}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}
