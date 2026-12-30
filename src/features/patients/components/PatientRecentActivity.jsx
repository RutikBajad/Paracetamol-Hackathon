import { Activity } from 'lucide-react';

const dotStyles = {
  primary: 'bg-primary',
  warning: 'bg-warning',
  violet: 'bg-secondary',
};

export default function PatientRecentActivity({ patient, details }) {
  const activities = details?.recentActivity ?? [
    {
      title: `Sample directory record · ${patient.status}`,
      detail: `${patient.department} · ${patient.location} · ${patient.doctor}`,
      date: patient.admissionDate,
      tone: 'primary',
    },
  ];

  return (
    <section aria-label="Recent Clinical Activity" className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-3">
        <div className="flex items-center gap-gutter-sm">
          <Activity size={18} className="text-primary" aria-hidden="true" />
          <h2 className="font-headline text-headline-md text-on-surface">Recent Clinical Activity</h2>
        </div>
        <span className="font-body text-body-sm text-on-surface-variant">Synthetic chronological sample</span>
      </header>

      <ol className="flex flex-col divide-y divide-outline-variant">
        {activities.map((activity) => (
          <li key={`${activity.title}-${activity.date}`} className="flex flex-wrap items-center justify-between gap-gutter-md py-3">
            <div className="flex min-w-0 items-center gap-gutter-md">
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotStyles[activity.tone] ?? dotStyles.primary}`} aria-hidden="true" />
              <div className="flex flex-col">
                <span className="font-label text-label-lg text-on-surface">{activity.title}</span>
                <span className="font-body text-body-sm text-on-surface-variant">{activity.detail}</span>
              </div>
            </div>
            <time className="font-body text-body-sm text-on-surface-variant tabular-nums">{activity.date}</time>
          </li>
        ))}
      </ol>
    </section>
  );
}
