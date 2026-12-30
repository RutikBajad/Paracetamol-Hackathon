import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Box, RotateCcw } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import ModelErrorBoundary from '../visualization/ModelErrorBoundary';
import ModelFailureFallback from '../visualization/ModelFailureFallback';

const SmartHospital3D = lazy(() => import('../visualization/SmartHospital3D'));

function LoadingModel() {
  return (
    <div className="flex h-full min-h-40 items-center justify-center bg-surface-container-lowest font-body text-body-sm text-on-surface-variant" role="status">
      Loading the interactive campus…
    </div>
  );
}

export default function CampusDigitalTwin({ departments, image = '/images/hospital-campus.png' }) {
  const [interactive, setInteractive] = useState(false);
  const [modelUnavailable, setModelUnavailable] = useState(false);
  const [navigationData, setNavigationData] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    fetch('/3d_navigation/clinixai-navigation.json')
      .then((response) => {
        if (!response.ok) throw new Error(`Navigation JSON request failed: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        if (!cancelled) setNavigationData(data);
      })
      .catch((error) => console.error(error));
    return () => { cancelled = true; };
  }, []);

  const openModel = useCallback(() => {
    setModelUnavailable(false);
    setInteractive(true);
  }, []);
  const exitModel = useCallback(() => {
    setInteractive(false);
    setModelUnavailable(false);
  }, []);
  const retryModel = useCallback(() => {
    setModelUnavailable(false);
    setAttempt((current) => current + 1);
  }, []);

  return (
    <article className="spatial-panel spatial-campus min-w-0 overflow-hidden rounded-lg border border-primary/30 bg-surface-container">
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
                <SmartHospital3D
                  navigationData={navigationData}
                  activeFloor={null}
                  selectedNode={null}
                  resetKey={`dashboard-${attempt}`}
                  onSelectObject={() => {}}
                  onError={() => setModelUnavailable(true)}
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
            <h2 className="font-title text-title-md text-on-surface">3D Smart Hospital</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              ClinixAI Medical Center · real 3D model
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
          <div className="flex items-center justify-between gap-3">
            <p className="font-body text-body-sm text-on-surface-variant">
              Drag to rotate · scroll to zoom · right-drag to pan
            </p>
            <NavLink
              to="/smart-hospital"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-primary/35 bg-primary/10 px-2.5 py-1.5 font-label text-label-sm text-on-primary-container hover:border-primary"
            >
              Open Smart Hospital
              <ArrowUpRight size={13} aria-hidden="true" />
            </NavLink>
          </div>
        )}
      </div>
    </article>
  );
}
