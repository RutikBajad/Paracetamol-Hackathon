import { Activity, CalendarDays } from 'lucide-react';

export default function WelcomeSection() {
  const today = new Date();
  const currentDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(today);

  return (
    <section className="spatial-welcome flex flex-wrap items-end justify-between gap-gutter-lg">
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-gutter-sm">
          <span className="spatial-kicker">CLINICAL OPERATIONS / OVERVIEW</span>
          <span className="spatial-live"><Activity size={12} aria-hidden="true" /> Illustrative environment</span>
        </div>
        <h1 className="font-headline text-[28px] font-semibold leading-tight tracking-[-0.6px] text-on-surface md:text-[34px]">
          Good morning, Dr. Lin
        </h1>
        <p className="mt-1 font-body text-body-md text-on-surface-variant">
          Hospital command center <span aria-hidden="true">·</span> A unified view of care operations
        </p>
      </div>
      <div className="spatial-date flex items-center gap-2 rounded-full px-3 py-2 font-label text-label-md">
        <CalendarDays size={15} aria-hidden="true" />
        <time dateTime={today.toISOString().slice(0, 10)}>{currentDate}</time>
      </div>
    </section>
  );
}
