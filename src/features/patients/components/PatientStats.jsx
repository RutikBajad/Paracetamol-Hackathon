import { AlertCircle, Bed, CalendarDays, Hospital, PersonStanding, Users } from 'lucide-react';

const icons = {
  patients: Users,
  hospital: Hospital,
  outpatient: PersonStanding,
  critical: AlertCircle,
};

const styles = {
  primary: { icon: 'text-primary', badge: 'bg-primary-container text-on-primary-container' },
  violet: { icon: 'text-secondary', badge: 'bg-secondary-container text-on-secondary-container' },
  error: { icon: 'text-error', badge: 'bg-error-container text-on-error-container' },
  success: { icon: 'text-primary', badge: 'bg-success-container text-on-success-container' },
};

export default function PatientStats({ statistics }) {
  return (
    <section aria-label="Patient directory statistics" className="grid grid-cols-1 items-stretch gap-gutter-lg sm:grid-cols-2 xl:grid-cols-4">
      {statistics.map((stat) => {
        const Icon = icons[stat.icon] ?? Bed;
        const tone = styles[stat.tone];
        return (
          <article key={stat.label} className="flex h-full flex-col justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-md text-on-surface">{stat.label}</h2>
              <Icon size={18} className={tone.icon} aria-hidden="true" />
            </header>
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <p className="font-headline text-[36px] font-bold leading-[42px] tracking-[-0.75px] text-on-surface tabular-nums">{stat.value}</p>
              <span className={`rounded-full px-2.5 py-1 font-label text-label-sm tabular-nums ${styles[stat.badgeTone].badge}`}>{stat.badge}</span>
            </div>
            <p className="font-body text-body-sm text-on-surface-variant">{stat.detail}</p>
          </article>
        );
      })}
    </section>
  );
}
