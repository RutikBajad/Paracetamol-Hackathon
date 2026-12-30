import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import {
  Accessibility,
  Info,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
  Box,
} from 'lucide-react';
import ModelErrorBoundary from '../../../components/shared/ModelErrorBoundary';
import ModelFailureFallback from '../../../components/shared/ModelFailureFallback';

const AnatomyModel3D = lazy(() => import('./AnatomyModel3D'));

const regions = [
  { id: 'cervical', label: 'Cervical (C5–C6)', title: 'Cervical Spine (C5–C6) · Neurological', tone: 'warning', position: 'top-[17%] left-1/2', defaultDescription: 'No patient-specific cervical anatomy details are documented in this profile.' },
  { id: 'cardiac', label: 'Cardiovascular', title: 'Cardiovascular · Thorax', tone: 'primary', position: 'top-[29%] left-[53%]', defaultDescription: 'No patient-specific cardiovascular anatomy details are documented in this profile.' },
  { id: 'respiratory', label: 'Respiratory', title: 'Respiratory · Airways', tone: 'primary', position: 'top-[27%] left-[44%]', defaultDescription: 'No patient-specific respiratory anatomy details are documented in this profile.' },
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
};

function getRegionInfo(patient, details, region) {
  const patientRegion = details?.anatomyRegions?.[region.id];
  if (patientRegion) return patientRegion;

  return {
    badge: 'Chart context unavailable',
    title: region.title,
    reference: `No region-specific entry · ${patient.id}`,
    description: region.defaultDescription,
    tone: region.tone,
  };
}

function LoadingModel() {
  return (
    <div className="flex h-full min-h-80 items-center justify-center font-body text-body-sm text-on-surface-variant" role="status">
      Loading the interactive anatomy prototype…
    </div>
  );
}

export default function AnatomyViewer({ patient, details }) {
  const [selectedRegion, setSelectedRegion] = useState('cervical');
  const [interactive, setInteractive] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [modelUnavailable, setModelUnavailable] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const controlsRef = useRef(null);
  const region = regions.find((item) => item.id === selectedRegion) ?? regions[0];
  const info = getRegionInfo(patient, details, region);

  useEffect(() => {
    setSelectedRegion('cervical');
    setInteractive(false);
    setModelReady(false);
  }, [patient.id]);

  const openModel = useCallback(() => {
    setModelReady(false);
    setModelUnavailable(false);
    setInteractive(true);
  }, []);
  const exitModel = useCallback(() => {
    setInteractive(false);
    setModelReady(false);
    setModelUnavailable(false);
  }, []);
  const retryModel = useCallback(() => {
    setModelReady(false);
    setModelUnavailable(false);
    setAttempt((current) => current + 1);
  }, []);

  return (
    <article className={`flex flex-col overflow-hidden rounded-lg border border-primary/40 bg-surface-container ${fullscreen ? 'fixed inset-2 z-50 shadow-2xl md:inset-4' : ''}`}>
      <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-md">
        <div className="flex min-w-0 items-center gap-gutter-sm">
          <Accessibility size={19} className="shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0">
            <h2 className="font-headline text-headline-md text-on-surface">Interactive Anatomy Viewer</h2>
            <p className="font-body text-body-sm text-on-surface-variant">Stylized mannequin · chart context only · not medically accurate</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {interactive && modelReady && (
            <>
              <button type="button" onClick={() => controlsRef.current?.zoomIn()} aria-label="Zoom in anatomy model" className="flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/50 hover:text-primary"><ZoomIn size={15} /></button>
              <button type="button" onClick={() => controlsRef.current?.zoomOut()} aria-label="Zoom out anatomy model" className="flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/50 hover:text-primary"><ZoomOut size={15} /></button>
              <button type="button" onClick={() => controlsRef.current?.reset()} aria-label="Reset anatomy model view" className="flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/50 hover:text-primary"><RotateCcw size={15} /></button>
            </>
          )}
          {interactive && (
            <button type="button" onClick={exitModel} aria-label="Use 2D anatomy reference" className="flex h-8 items-center justify-center rounded border border-outline-variant bg-surface-container px-2 font-label text-label-sm text-on-surface-variant hover:border-primary/50">
              2D
            </button>
          )}
          {!interactive && (
            <button type="button" onClick={openModel} className="inline-flex h-8 items-center gap-1.5 rounded border border-primary/40 bg-primary-container px-2.5 font-label text-label-sm text-on-primary-container hover:opacity-90">
              <Box size={14} aria-hidden="true" /> Load 3D
            </button>
          )}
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
        className={`relative w-full overflow-hidden select-none ${fullscreen ? 'min-h-[320px] flex-1' : 'h-[470px]'}`}
        style={{ background: 'radial-gradient(circle at 50% 42%, rgba(22, 217, 203, 0.11) 0%, rgba(13, 21, 34, 1) 72%)' }}
      >
        <div
          className="pointer-events-none absolute inset-0 z-[1] opacity-20"
          style={{ backgroundImage: 'linear-gradient(to right, #2C3B4F 1px, transparent 1px), linear-gradient(to bottom, #2C3B4F 1px, transparent 1px)', backgroundSize: '40px 40px' }}
          aria-hidden="true"
        />
        {interactive ? (
          <div className="absolute inset-0">
            {modelUnavailable ? (
              <ModelFailureFallback image="/images/anatomy.png" imageAlt="Static illustrative anatomy reference" onRetry={retryModel} onReturn={exitModel} />
            ) : (
              <ModelErrorBoundary
                key={attempt}
                onError={() => {
                  setModelReady(false);
                  setModelUnavailable(true);
                }}
                fallback={(
                  <ModelFailureFallback
                    image="/images/anatomy.png"
                    imageAlt="Static illustrative anatomy reference"
                    onRetry={retryModel}
                    onReturn={exitModel}
                  />
                )}
              >
                <Suspense fallback={<LoadingModel />}>
                  <AnatomyModel3D
                    regions={regions}
                    selectedRegion={selectedRegion}
                    onSelect={setSelectedRegion}
                    controlsRef={controlsRef}
                    onReturn={exitModel}
                    onRetry={retryModel}
                    onContextLost={() => setModelUnavailable(true)}
                    onReady={() => setModelReady(true)}
                  />
                </Suspense>
              </ModelErrorBoundary>
            )}
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <img src="/images/anatomy.png" alt="Static illustrative anatomy reference; not a medical visualization" className="h-[88%] w-[min(320px,78%)] rounded-md object-contain" />
            {regions.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedRegion(item.id)}
                aria-label={`Select ${item.title} chart region`}
                aria-pressed={selectedRegion === item.id}
                className={`absolute ${item.position} z-[2] flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-surface shadow-lg transition-transform hover:scale-110 ${regionToneStyles[item.tone].hotspot} ${selectedRegion === item.id ? 'ring-2 ring-on-surface/70' : ''}`}
              >
                <span className="h-2 w-2 rounded-full bg-current" aria-hidden="true" />
              </button>
            ))}
          </div>
        )}

        <div className="absolute bottom-3 left-3 right-3 z-[2] flex flex-wrap items-center justify-between gap-2">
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
          <span className="rounded border border-outline-variant bg-surface-container/90 px-2 py-0.5 font-label text-label-sm text-on-surface-variant">
            {interactive ? 'Drag to rotate · scroll to zoom' : '2D reference'}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-sm border-t border-outline-variant bg-surface-container-low p-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex min-w-0 items-center gap-gutter-sm">
            <span className={`shrink-0 rounded-full px-2.5 py-0.5 font-label text-label-sm ${regionToneStyles[info.tone]?.badge ?? regionToneStyles.primary.badge}`}>{info.badge}</span>
            <h3 className="font-title text-title-md text-on-surface">{info.title}</h3>
          </div>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">{info.reference}</span>
        </div>
        <p aria-live="polite" className="font-body text-body-md text-on-surface-variant">{info.description}</p>
        <div className="flex items-start gap-2 border-t border-outline-variant pt-2 text-on-surface-variant">
          <Info size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
          <span className="font-body text-body-sm">Synthetic chart context only. The simplified mannequin is not medically accurate and does not display imaging or provide diagnosis.</span>
        </div>
      </div>
    </article>
  );
}
