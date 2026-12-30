import { CalendarClock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UpcomingAppointments({ appointments }) {
  return (
    <article className="spatial-panel flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <CalendarClock size={18} className="text-primary" aria-hidden="true" />
          <h2 className="font-headline text-headline-md text-on-surface">Upcoming Appointments</h2>
        </div>
        <Link to="/appointments" className="font-label text-label-md text-primary hover:underline">Schedule</Link>
      </header>
      <div className="flex flex-col divide-y divide-outline-variant">
        {appointments.map((appointment) => (
          <div key={appointment.time} className="flex items-center justify-between gap-gutter-md py-2.5">
            <div className="flex flex-col">
              <span className="font-label text-label-lg text-on-surface">{appointment.patient}</span>
              <span className="font-body text-body-sm text-on-surface-variant">{appointment.clinician}</span>
            </div>
            <span className="shrink-0 font-label text-label-md text-primary tabular-nums">{appointment.time}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
