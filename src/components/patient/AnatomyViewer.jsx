import { useState } from 'react';
import {
  Accessibility,
  Info,
  Maximize2,
  RotateCcw,
  RotateCw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

const regions = [
  { id: 'cervical', label: 'Cervical (C5–C6)', title: 'Cervical Spine (C5–C6) · Neurological', tone: 'warning', position: 'top-[17%] left-1/2', defaultDescription: 'Illustrative region selector only. This profile contains no patient-specific cervical anatomy details.' },
  { id: 'cardiac', label: 'Cardiovascular', title: 'Cardiovascular · Thorax', tone: 'primary', position: 'top-[29%] left-[53%]', defaultDescription: 'Illustrative region selector only. This profile contains no patient-specific cardiovascular anatomy details.' },
  { id: 'respiratory', label: 'Respiratory', title: 'Respiratory · Airways', tone: 'violet', position: 'top-[27%] left-[44%]', defaultDescription: 'Illustrative region selector only. This profile contains no patient-specific respiratory anatomy details.' },
];

const regionToneStyles = {
  warning: {
    pill: 'border-warning/40 bg-warning-container text-on-warning-container',
    hotspot: 'bg-warning text-on-warning',
    badge: 'bg-warning-container text-on-warning-container',
  },
  primary: {
    pill: 'border-primary/40 bg-primary-container text-on-primary-container',
    hotspot: 'bg-primary text-on-primary',
    badge: 'bg-primary-container text-on-primary-container',
  },
  violet: {
    pill: 'border-secondary/40 bg-secondary-container text-on-secondary-container',
    hotspot: 'bg-secondary text-on-secondary',
    badge: 'bg-secondary-container text-on-secondary-container',
  },
};

function getRegionInfo(patient, details, region) {
  const patientRegion = details?.anatomyRegions?.[region.id];
  if (patientRegion) return patientRegion;

  return {
    badge: 'Illustrative Region',
    title: region.title,
    reference: `Demo viewer · ${patient.id}`,
    description: region.defaultDescription,
    tone: region.tone,
  };
}

export default function AnatomyViewer({ patient, details }) {
  const [selectedRegion, setSelectedRegion] = useState('cervical');
  const [angle, setAngle] = useState(0);
  const [scale, setScale] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const region = regions.find((item) => item.id === selectedRegion) ?? regions[0];
  const info = getRegionInfo(patient, details, region);
  const transform = `perspective(900px) rotateY(${angle}deg) scale(${scale.toFixed(2)})`;

  const rotate = (amount) => setAngle((current) => Math.max(-45, Math.min(45, current + amount)));
  const zoom = (amount) => setScale((current) => Math.max(0.85, Math.min(1.6, Number((current + amount).toFixed(2)))));
  const reset = () => {
    setAngle(0);
    setScale(1);
  };

  return (
    <article className={`flex flex-col overflow-hidden rounded-lg border border-primary/40 bg-surface-container ${fullscreen ? 'fixed inset-2 z-50 shadow-2xl md:inset-4' : ''}`}>
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <Accessibility size={19} className="shrink-0 text-primary" aria-hidden="true" />
          <div className="flex flex-col">
            <h2 className="font-headline text-headline-md text-on-surface">Interactive Anatomy Viewer</h2>
            <span className="font-body text-body-sm text-on-surface-variant">Navigation aid · documented chart regions only</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={() => rotate(-15)} aria-label="Rotate anatomy left" className="flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/50 hover:text-primary"><RotateCcw size={15} /></button>
          <button type="button" onClick={() => rotate(15)} aria-label="Rotate anatomy right" className="flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/50 hover:text-primary"><RotateCw size={15} /></button>
          <button type="button" onClick={() => zoom(0.15)} aria-label="Zoom in anatomy" className="flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/50 hover:text-primary"><ZoomIn size={15} /></button>
          <button type="button" onClick={() => zoom(-0.15)} aria-label="Zoom out anatomy" className="flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/50 hover:text-primary"><ZoomOut size={15} /></button>
          <button type="button" onClick={reset} aria-label="Reset anatomy view" className="flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/50 hover:text-primary"><RotateCcw size={15} /></button>
          <button
            type="button"
            onClick={() => setFullscreen((value) => !value)}
            aria-label={fullscreen ? 'Close expanded anatomy viewer' : 'Expand anatomy viewer'}
            className="ml-1 flex h-8 w-8 items-center justify-center rounded border border-primary/40 bg-primary-container text-on-primary-container hover:opacity-90"
          >
            {fullscreen ? <X size={15} /> : <Maximize2 size={15} />}
          </button>
        </div>
      </header>

      <div
        className={`relative flex w-full items-center justify-center overflow-hidden select-none ${fullscreen ? 'min-h-[320px] flex-1' : 'h-[470px]'}`}
        style={{ background: 'radial-gradient(circle at 50% 42%, rgba(22, 217, 203, 0.14) 0%, rgba(128, 107, 255, 0.10) 38%, rgba(13, 21, 34, 1) 75%)' }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{ backgroundImage: 'linear-gradient(to right, #2C3B4F 1px, transparent 1px), linear-gradient(to bottom, #2C3B4F 1px, transparent 1px)', backgroundSize: '40px 40px' }}
          aria-hidden="true"
        />
        <div
          className="relative flex h-[min(430px,82%)] w-[min(320px,78%)] items-center justify-center transition-transform duration-200"
          style={{ transform }}
        >
          <img src="/images/anatomy.png" alt="Illustrative human anatomy image; not diagnostic" className="h-full w-full rounded-md object-contain" />
          {regions.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedRegion(item.id)}
              aria-label={`Select ${item.title} region`}
              aria-pressed={selectedRegion === item.id}
              className={`absolute ${item.position} flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-surface shadow-lg transition-transform hover:scale-110 ${regionToneStyles[item.tone].hotspot} ${selectedRegion === item.id ? 'ring-2 ring-on-surface/70' : ''}`}
            >
              <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <div role="group" aria-label="Select an anatomy region" className="flex flex-wrap items-center gap-1.5">
            {regions.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={selectedRegion === item.id}
                onClick={() => setSelectedRegion(item.id)}
                className={`rounded-full border px-2.5 py-1 font-label text-label-sm transition-colors ${selectedRegion === item.id ? regionToneStyles[item.tone].pill : 'border-outline-variant bg-surface-container/90 text-on-surface-variant hover:border-primary/50'}`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <span aria-live="polite" className="rounded border border-outline-variant bg-surface-container/90 px-2 py-0.5 font-label text-label-sm text-on-surface-variant tabular-nums">
            {Math.round(scale * 100)}% · {angle}°
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-sm border-t border-outline-variant bg-surface-container-low p-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex min-w-0 items-center gap-gutter-sm">
            <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-label text-label-sm ${regionToneStyles[info.tone].badge}`}>{info.badge}</span>
            <h3 className="font-title text-title-md text-on-surface">{info.title}</h3>
          </div>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">{info.reference}</span>
        </div>
        <p className="font-body text-body-md text-on-surface-variant">{info.description}</p>
        <div className="flex items-center gap-2 border-t border-outline-variant pt-2 text-on-surface-variant">
          <Info size={15} className="shrink-0 text-primary" aria-hidden="true" />
          <span className="font-body text-body-sm">Illustrative anatomy navigation only · Not a diagnostic tool or medical visualization.</span>
        </div>
      </div>
    </article>
  );
}
