import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, Minimize2, RotateCcw, Route, Search } from 'lucide-react';
import '../styles/smart-hospital.css';

const SmartHospital3D = lazy(() => import('../components/SmartHospital3D'));

function normalize(value) {
  return String(value)
    .replace(/[–—]/g, '-')
    .replace(/\([^)]*\)/g, '')
    .replace(/\bG-\d+\b/g, '')
    .replace(/\b\d+-\d+\b/g, '')
    .replace(/[^a-z0-9]/gi, '')
    .toLowerCase();
}

export default function SmartHospitalPage() {
  const [navigationData, setNavigationData] = useState(null);
  const [activeFloor, setActiveFloor] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [query, setQuery] = useState('');
  const [loadError, setLoadError] = useState(false);
  const [room, setRoom] = useState(null);
  const [walking, setWalking] = useState(false);
  const walkingRef = useRef(walking);
  walkingRef.current = walking;
  const frame = useRef(null);
  const walkView = useRef(null);
  const [frameReady, setFrameReady] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState('');
  const [stepFree, setStepFree] = useState(true);
  const [resetCount, setResetCount] = useState(0);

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
      .catch((error) => {
        console.error(error);
        if (!cancelled) setLoadError(true);
      });
    return () => { cancelled = true; };
  }, []);

  const nodeById = useMemo(
    () => new Map((navigationData?.nodes ?? []).map((node) => [node.id, node])), [navigationData],
  );

  const destinations = useMemo(() => {
    const needle = normalize(query);
    return (navigationData?.destinations ?? []).filter((destination) =>
      !needle || normalize(destination.name).includes(needle),
    );
  }, [navigationData, query]);

  const selectDestination = (destination) => {
    const node = nodeById.get(destination.node);
    setSelectedDestination(destination);
    setSelectedNode(node ?? null);
    setRoom(destination.name.match(/\(([^()]+-\d+)\)$/)?.[1] ?? null);
    if (node) setActiveFloor(node.floor);
  };

  const resetSelection = () => {
    setSelectedDestination(null);
    setSelectedNode(null);
    setActiveFloor(null);
    setRoom(null);
    setResetCount((n) => n + 1);
  };

  const [roomInfo, setRoomInfo] = useState(null);
  const selectFromModel = (data) => {
    setSelectedDestination(null);
    setSelectedNode(null);
    setRoom(data.roomId);
    setRoomInfo(data);
  };

  useEffect(() => {
    if (!walking) setFrameReady(false);
    else if (frameReady && selectedDestination) {
      frame.current?.contentWindow.postMessage(
        { type: 'clinix-nav', destination: selectedDestination.name, stepFree },
        window.location.origin,
      );
    }
  }, [walking, frameReady, selectedDestination, stepFree]);

  useEffect(() => {
    const updateFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === walkView.current);
    };
    document.addEventListener('fullscreenchange', updateFullscreen);
    return () => document.removeEventListener('fullscreenchange', updateFullscreen);
  }, []);

  const toggleFullscreen = async () => {
    const target = walkView.current;
    if (!target || !document.fullscreenEnabled) {
      setFullscreenError('Full-screen mode is not supported by this browser.');
      return;
    }

    try {
      setFullscreenError('');
      if (document.fullscreenElement === target) {
        await document.exitFullscreen();
      } else {
        await target.requestFullscreen();
      }
    } catch (error) {
      console.error('Unable to change Smart Hospital full-screen mode.', error);
      setFullscreenError('The browser could not open full-screen mode. Check its permissions and try again.');
    }
  };

  return (
    <div className="smart-hospital-page">
      <header className="smart-hospital-header">
        <div>
          <p className="smart-hospital-kicker">Spatial navigation</p>
          <h1>Smart Hospital</h1>
          <p>{navigationData?.building ?? 'Loading navigation metadata…'}</p>
        </div>
        <button type="button" className="smart-hospital-reset" onClick={resetSelection}>
          <RotateCcw size={15} aria-hidden="true" />
          Reset view
        </button>
        <button type="button" className="smart-hospital-reset" aria-pressed={walking} onClick={() => setWalking(!walking)}>
          {walking ? 'Back to overview' : 'Walk inside'}
        </button>
        <button type="button" className="smart-hospital-reset" aria-pressed={stepFree} onClick={() => setStepFree(!stepFree)}>
          {stepFree ? 'Step-free route' : 'Stairs allowed'}
        </button>
      </header>

      {walking && (
        <section ref={walkView} className="smart-hospital-walk-view" aria-label="Hospital walk-through navigation">
          <div className="smart-hospital-walk-toolbar">
            <span>Hospital walk-through</span>
            <div>
              <button type="button" onClick={toggleFullscreen} aria-pressed={isFullscreen}>
                {isFullscreen ? <Minimize2 size={14} aria-hidden="true" /> : <Maximize2 size={14} aria-hidden="true" />}
                {isFullscreen ? 'Exit full screen' : 'Full screen'}
              </button>
              <button type="button" onClick={() => setWalking(false)}>Back to 3D overview</button>
            </div>
          </div>
          {fullscreenError && <p className="smart-hospital-fullscreen-error" role="alert">{fullscreenError}</p>}
          <iframe
            ref={frame}
            onLoad={() => setFrameReady(true)}
            title="Walk inside the hospital"
            src="/clinixai-walk.html"
          />
        </section>
      )}
      <div className="smart-hospital-layout" style={walking ? { display: 'none' } : undefined}>
        <aside className="smart-hospital-sidebar" aria-label="Hospital navigation controls">
          <label className="smart-hospital-search">
            <Search size={15} aria-hidden="true" />
            <span className="sr-only">Search destinations</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search destinations"
              type="search"
            />
          </label>

          <div className="smart-hospital-floors" role="group" aria-label="Floor selection">
            <button type="button" aria-pressed={activeFloor === null} onClick={() => setActiveFloor(null)}>
              All floors
            </button>
            {(navigationData?.floorHeights ?? []).map((height, floor) => (
              <button
                key={height}
                type="button"
                aria-pressed={activeFloor === floor}
                onClick={() => setActiveFloor(floor)}
              >
                {floor === 0 ? 'Ground' : `Floor ${floor}`}
              </button>
            ))}
          </div>

          <div className="smart-hospital-destinations">
            <div className="smart-hospital-section-label">
              <span>Destinations</span>
              <span>{destinations.length}</span>
            </div>
            <div className="smart-hospital-list">
              {destinations.map((destination) => {
                const node = nodeById.get(destination.node);
                const active = selectedDestination?.name === destination.name;
                return (
                  <button
                    key={destination.name}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectDestination(destination)}
                    className={active ? 'active' : ''}
                  >
                    <span>{destination.name}</span>
                    {node && <small>{node.floor === 0 ? 'Ground' : `Floor ${node.floor}`}</small>}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <main className="smart-hospital-viewer" aria-label="3D hospital model">
          {loadError ? (
            <div className="smart-hospital-error">
              <strong>3D view unavailable</strong>
              <p>WebGL or the model may be unavailable in this browser. Confirm hardware acceleration is enabled, then retry.</p>
              <button type="button" onClick={() => setLoadError(false)}>Retry</button>
            </div>
          ) : (
            <Suspense fallback={<div className="smart-hospital-loading" role="status">Loading 19 MB 3D model…</div>}>
              {!walking && <SmartHospital3D
                stepFree={stepFree}
                selectedRoom={room}
                navigationData={navigationData}
                activeFloor={activeFloor}
                selectedNode={selectedNode}
                resetKey={resetCount}
                onSelectRoom={selectFromModel}
                onError={() => {
                  if (!walkingRef.current) setLoadError(true);
                }}
              />}
            </Suspense>
          )}
        </main>

        <aside className="smart-hospital-details" aria-live="polite">
          <div className="smart-hospital-section-label">
            <span>Selected destination</span>
            <Route size={14} aria-hidden="true" />
          </div>
          {selectedDestination && selectedNode ? (
            <div className="smart-hospital-selection">
              <div className="smart-hospital-selection-mark" />
              <h2>{selectedDestination.name}</h2>
              <p>{selectedNode.floor === 0 ? 'Ground floor' : `Floor ${selectedNode.floor}`}</p>
              <dl>
                <div><dt>Node</dt><dd>{selectedNode.id}</dd></div>
                <div><dt>Type</dt><dd>{selectedNode.type}</dd></div>
                <div><dt>Route</dt><dd>Calculated from Main entrance</dd></div>
              </dl>
              <button type="button" onClick={() => setWalking(true)}>Start 3D navigation</button>
              <button type="button" onClick={resetSelection}>Clear selection</button>
            </div>
          ) : room && roomInfo ? (
            <div className="smart-hospital-selection">
              <h2>{roomInfo.room}</h2>
              <p>{roomInfo.roomId}</p>
              <dl>
                <div><dt>Department</dt><dd>{roomInfo.department?.replace('DEPT_', '')}</dd></div>
                <div><dt>Access</dt><dd>{roomInfo.access}</dd></div>
              </dl>
              <button type="button" onClick={resetSelection}>Clear selection</button>
            </div>
          ) : (
            <div className="smart-hospital-empty">
              <Route size={22} aria-hidden="true" />
              <p>Select a destination or room in the model.</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
