const circumference = 339.292;

export default function BedOccupancyChart() {
  return (
    <article className="spatial-panel spatial-occupancy flex flex-col justify-between gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg xl:col-span-5">
      <header className="flex items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">Hospital Bed Occupancy</h2>
          <p className="font-body text-body-sm text-on-surface-variant">318 occupied of 382 licensed beds</p>
        </div>
        <span className="rounded-full bg-primary-container px-2.5 py-1 font-label text-label-sm text-on-primary-container tabular-nums">64 Open</span>
      </header>
      <div className="flex flex-col items-center justify-around gap-gutter-lg py-2 sm:flex-row">
        <div className="relative flex h-40 w-40 shrink-0 items-center justify-center">
          <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" role="img" aria-label="83.2 percent hospital bed occupancy">
            <circle cx="70" cy="70" r="54" fill="none" stroke="#141C2B" strokeWidth="14" />
            <circle cx="70" cy="70" r="54" fill="none" stroke="#16D9CB" strokeWidth="14" strokeDasharray={`170 ${circumference}`} strokeDashoffset="0" strokeLinecap="round" />
            <circle cx="70" cy="70" r="54" fill="none" stroke="#FFAB55" strokeWidth="14" strokeDasharray={`68 ${circumference}`} strokeDashoffset="-176" strokeLinecap="round" />
            <circle cx="70" cy="70" r="54" fill="none" stroke="#806BFF" strokeWidth="14" strokeDasharray={`44 ${circumference}`} strokeDashoffset="-250" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-headline text-headline-lg text-on-surface tabular-nums">83.2%</span>
            <span className="font-body text-body-sm text-on-surface-variant">Occupied</span>
          </div>
        </div>
        <div className="flex w-full max-w-[200px] flex-col gap-gutter-md">
          {[
            ['General Wards', '214', 'bg-primary', 'text-on-surface'],
            ['Intensive Care', '62', 'bg-warning', 'text-warning'],
            ['Emergency Bay', '42', 'bg-secondary', 'text-on-surface'],
          ].map(([label, value, dot, valueColor]) => (
            <div key={label} className="flex items-center justify-between gap-gutter-sm">
              <span className="flex items-center gap-2 font-body text-body-md text-on-surface"><span className={`h-2.5 w-2.5 rounded-full ${dot}`} />{label}</span>
              <span className={`font-label text-label-md tabular-nums ${valueColor}`}>{value}</span>
            </div>
          ))}
          <div className="flex items-center justify-between gap-gutter-sm border-t border-outline-variant pt-2">
            <span className="flex items-center gap-2 font-body text-body-md text-on-surface-variant"><span className="h-2.5 w-2.5 rounded-full border border-outline bg-surface-container-low" />Available</span>
            <span className="font-label text-label-md text-primary tabular-nums">64</span>
          </div>
        </div>
      </div>
    </article>
  );
}
