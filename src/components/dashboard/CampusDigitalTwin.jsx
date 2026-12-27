import { lazy, Suspense, useCallback, useState } from 'react';
import { Box, RotateCcw } from 'lucide-react';
import ModelErrorBoundary from '../visualization/ModelErrorBoundary';
import ModelFailureFallback from '../visualization/ModelFailureFallback';

const HospitalCampus3D = lazy(() => import('../visualization/HospitalCampus3D'));

function LoadingModel() {
  return (
    <div className="flex h-full min-h-40 items-center justify-center bg-surface-container-lowest font-body text-body-sm text-on-surface-variant" role="status">
      Loading the interactive campus…
    </div>
  );
}

export default function CampusDigitalTwin({ departments, image = '/images/hospital-campus.png' }) {
  const [interactive, setInteractive] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [modelUnavailable, setModelUnavailable] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState(departments[0]?.name ?? '');
  const [attempt, setAttempt] = useState(0);
  const department = departments.find((item) => item.name === selectedDepartment) ?? departments[0];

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
    <article className="min-w-0 overflow-hidden rounded-lg border border-primary/30 bg-surface-container">
      <div className="relative h-44 overflow-hidden bg-surface-container-lowest">
        {interactive ? (
          modelUnavailable ? (
            <ModelFailureFallback image={image} imageAlt="Static illustration of the hospital campus" onRetry={retryModel} onReturn={exitModel} />
          ) : (
            <ModelErrorBoundary
              key={attempt}
              onError={() => {
                setModelReady(false);
                setModelUnavailable(true);
              }}
              fallback={(
                <ModelFailureFallback
                  image={image}
                  imageAlt="Static illustration of the hospital campus"
                  onRetry={retryModel}
                  onReturn={exitModel}
                />
              )}
            >
              <Suspense fallback={<LoadingModel />}>
                <HospitalCampus3D
                  departments={departments}
                  selectedDepartment={selectedDepartment}
                  onSelect={setSelectedDepartment}
                  onReturn={exitModel}
                  onRetry={retryModel}
                  onContextLost={() => setModelUnavailable(true)}
                  onReady={() => setModelReady(true)}
                />
              </Suspense>
            </ModelErrorBoundary>
          )
        ) : (
          <>
            <img src={image} alt="Static illustration of the Metro General hospital campus" className="h-full w-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-surface/75 via-transparent to-transparent">
              <button
                type="button"
                onClick={openModel}
                className="inline-flex items-center gap-2 rounded-md border border-primary/40 bg-surface-container/95 px-3 py-2 font-label text-label-sm text-on-surface shadow-lg hover:border-primary"
              >
                <Box size={15} className="text-primary" aria-hidden="true" />
                Explore interactive 3D
              </button>
            </div>
          </>
        )}
      </div>

      <div className="space-y-2 border-t border-outline-variant bg-surface-container-low px-gutter-lg py-gutter-md">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-title text-title-md text-on-surface">Campus Digital Twin</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Stylized prototype · illustrative department data
            </p>
          </div>
          {interactive && (
            <button type="button" onClick={exitModel} className="inline-flex shrink-0 items-center gap-1 rounded border border-outline-variant px-2 py-1 font-label text-label-sm text-on-surface-variant hover:border-primary/50">
              <RotateCcw size={12} aria-hidden="true" />
              2D
            </button>
          )}
        </div>

        {interactive && (
          <>
            <div role="group" aria-label="Select a hospital department" className="flex min-w-0 gap-1.5 overflow-x-auto pb-1">
              {departments.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={item.name === department?.name}
                  onClick={() => setSelectedDepartment(item.name)}
                  className={`shrink-0 rounded-full border px-2 py-1 font-label text-label-sm transition-colors ${
                    item.name === department?.name
                      ? 'border-primary/50 bg-primary-container text-on-primary-container'
                      : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary/40'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            {department && (
              <div aria-live="polite" className="flex items-start justify-between gap-2 rounded border border-outline-variant bg-surface-container px-2.5 py-2">
                <div className="min-w-0">
                  <p className="font-label text-label-sm text-on-surface">{department.name}</p>
                  <p className="mt-0.5 font-body text-body-sm text-on-surface-variant">{department.detail}</p>
                </div>
                <span className={`shrink-0 font-label text-label-sm tabular-nums ${department.load >= 90 ? 'text-warning' : 'text-primary'}`}>
                  {department.load}% demo load
                </span>
              </div>
            )}
            <p className="font-body text-body-sm text-on-surface-variant">
              Drag to rotate · scroll or pinch to zoom{modelReady ? '' : ' · starting WebGL'}
            </p>
          </>
        )}
      </div>
    </article>
  );
}
