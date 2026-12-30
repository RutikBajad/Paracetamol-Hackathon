import { CalendarCheck2, Droplets, FileHeart, Pill, TriangleAlert } from 'lucide-react';

export default function PatientOverviewCards({ details }) {
  const cards = [
    { label: 'Blood Group', value: details?.bloodGroup ?? 'Not listed', detail: details?.bloodGroupDetail ?? 'Not included in demo profile', icon: Droplets, tone: 'text-error' },
    { label: 'Known Allergies', value: details?.allergies?.[0]?.name ?? 'Not listed', detail: details?.allergies?.[0] ? `${details.allergies[0].severity} · ${details.allergies[0].reaction}` : 'No allergy details in demo profile', icon: TriangleAlert, tone: 'text-error', alert: Boolean(details?.allergies?.length) },
    { label: 'Current Medications', value: details?.medications?.length ? `${details.medications.length} Active` : 'Not listed', detail: details?.medications?.length ? details.medications.map((medication) => medication.name.split(' ')[0]).join(', ') : 'Not included in demo profile', icon: Pill, tone: 'text-primary' },
    { label: 'Medical Conditions', value: details?.conditions?.length ? `${details.conditions.length} Logged` : 'Not listed', detail: details?.conditions?.length ? details.conditions.join(', ') : 'Not included in demo profile', icon: FileHeart, tone: 'text-secondary' },
    { label: 'Last Visit', value: details?.lastVisit ?? 'Not listed', detail: details?.lastVisitDetail ?? 'Not included in demo profile', icon: CalendarCheck2, tone: 'text-primary' },
  ];

  return (
    <section aria-label="Patient quick overview" className="grid grid-cols-1 items-stretch gap-gutter-md sm:grid-cols-2 lg:grid-cols-5">
      {cards.map(({ label, value, detail, icon: Icon, tone, alert }) => (
        <article key={label} className={`flex h-full flex-col justify-between gap-gutter-xs rounded-lg border bg-surface-container p-gutter-md ${alert ? 'border-error/40' : 'border-outline-variant'}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md text-on-surface-variant">{label}</span>
            <Icon size={16} className={tone} aria-hidden="true" />
          </div>
          <p className={`font-headline ${label === 'Known Allergies' && alert ? 'text-headline-md text-error' : 'text-headline-lg text-on-surface'}`}>{value}</p>
          <span className="font-body text-body-sm text-on-surface-variant">{detail}</span>
        </article>
      ))}
    </section>
  );
}
