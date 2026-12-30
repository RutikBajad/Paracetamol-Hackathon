import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { RotateCcw, Route, Search } from 'lucide-react';
import '../styles/smart-hospital.css';

const SmartHospital3D = lazy(() => import('../components/visualization/SmartHospital3D'));

function normalize(value) {
  return String(value)
    .replace(/[–—]/g, '-')
    .replace(/\([^)]*\)/g, '')
    .replace(/\bG-\d+\b/g, '')
    .replace(/\b\d+-\d+\b/g, '')
    .replace(/[^a-z0-9]/gi, '')
    .toLowerCase();
}

export default function SmartHospital() {
  const [navigationData, setNavigationData] = useState(null);
  const [activeFloor, setActiveFloor] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [query, setQuery] = useState('');
  const [loadError, setLoadError] = useState(false);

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
    if (node) setActiveFloor(node.floor);
  };

  const resetSelection = () => {
    setSelectedDestination(null);
    setSelectedNode(null);
    setActiveFloor(null);
  };

  const selectFromModel = (objectName) => {
    if (!objectName) return;
    const nameKey = normalize(objectName);
    const match = (navigationData?.destinations ?? []).find((destination) => {
      const destinationKey = normalize(destination.name);
      return destinationKey && nameKey.includes(destinationKey);
    });
    if (match) selectDestination(match);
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
      </header>

      <div className="smart-hospital-layout">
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
              <SmartHospital3D
                navigationData={navigationData}
                activeFloor={activeFloor}
                selectedNode={selectedNode}
                resetKey={`${activeFloor ?? 'all'}-${selectedDestination?.name ?? 'none'}`}
                onSelectObject={selectFromModel}
                onError={() => setLoadError(true)}
              />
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
