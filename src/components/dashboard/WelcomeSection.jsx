import { Download, Plus } from 'lucide-react';

export default function WelcomeSection() {
  return (
    <section className="grid grid-cols-1 items-stretch gap-gutter-lg xl:grid-cols-12">
      <div className="flex flex-col justify-between gap-gutter-lg rounded-lg border border-outline-variant bg-surface-container p-gutter-xl xl:col-span-8">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="rounded-full bg-primary-container px-2.5 py-1 font-label text-label-sm text-on-primary-container">
              Morning Shift · 07:00 – 19:00
            </span>
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              Dec 27, 2026 · 08:07 AM
            </span>
          </div>
          <h1 className="max-w-[760px] font-headline text-headline-lg text-on-surface">
            Good morning, Dr. Lin — Hospital Operations Overview
          </h1>
          <p className="max-w-[760px] font-body text-body-md text-on-surface-variant">
            All six inpatient wings are operating within safe staffing ratios. Demonstration signals are available for clinician review in the sample dashboard.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md">
          <button type="button" className="inline-flex items-center justify-center gap-gutter-sm rounded bg-primary px-4 py-2 font-label text-label-lg text-on-primary hover:opacity-90">
            <Plus size={15} aria-hidden="true" /> Admit Patient
          </button>
          <button type="button" className="inline-flex items-center justify-center gap-gutter-sm rounded border border-outline-variant bg-surface-container-high px-4 py-2 font-label text-label-lg text-on-surface hover:border-primary/60">
            <Download size={15} aria-hidden="true" /> Export Shift Log
          </button>
        </div>
      </div>

      <div className="relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-lg border border-primary/30 bg-surface-container xl:col-span-4">
        <img
          src="/images/hospital-campus.png"
          alt="Isometric architectural view of Metro General Hospital campus"
          className="h-44 w-full object-cover"
        />
        <div className="flex items-center justify-between gap-gutter-sm border-t border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-md">
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface">Campus Digital Twin</span>
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">6 Wings · 382 Total Beds</span>
          </div>
          <span className="rounded-full bg-primary-container px-2.5 py-1 font-label text-label-sm text-on-primary-container tabular-nums">
            94.2% Live
          </span>
        </div>
      </div>
    </section>
  );
}
