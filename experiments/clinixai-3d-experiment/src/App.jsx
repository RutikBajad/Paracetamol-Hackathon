import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExperimentProvider, useExperiment } from './context/ExperimentContext';
import Navbar from './components/ui/Navbar';
import {
  SceneSkeletonOverlay,
  LiveFeedbackBar,
  SpatialSelectionStack,
} from './components/ui/InteractionSystems';
import ClinixScene from './three/ClinixScene';
import HeroSection from './components/sections/HeroSection';
import DocumentationSection from './components/sections/DocumentationSection';
import PatientSummarySection from './components/sections/PatientSummarySection';
import TimelineSection from './components/sections/TimelineSection';
import SmartHospitalSection from './components/sections/SmartHospitalSection';
import ClosingSection from './components/sections/ClosingSection';
import { HOSPITAL_WINGS } from './data/mockClinicalData';

gsap.registerPlugin(ScrollTrigger);

class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          className="fixed inset-0 z-0 flex items-center justify-center p-6 text-center"
          style={{ background: 'var(--canvas-bg)' }}
        >
          <div className="glass-panel rounded-2xl p-6 max-w-md text-xs text-[var(--text-secondary)]">
            3D WebGL viewport unavailable in this browser context. All clinical sections and
            interaction systems remain active.
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ExperimentShell() {
  const { reducedMotion, setScrollProgress, setActiveSection, pushFeedback } = useExperiment();
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef(null);
  const containerRef = useRef(null);
  const [selectedWingId, setSelectedWingId] = useState(HOSPITAL_WINGS[0].id);

  // Initialize Lenis + GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: reducedMotion ? 0.01 : 1.15,
      smoothWheel: !reducedMotion,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        scrollProgressRef.current = p;
        setScrollProgress(p);
        const sec = p < 0.055 ? 0 : Math.min(5, Math.floor((p - 0.055) / 0.185) + 1);
        setActiveSection(sec);
      },
    });

    return () => {
      trigger.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion, setActiveSection, setScrollProgress]);

  const scrollToSection = (index) => {
    const el = document.getElementById(`section-${index}`);
    if (!el) return;
    if (lenisRef.current && !reducedMotion) {
      lenisRef.current.scrollTo(el, { duration: 1.2 });
    } else {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleSelectWing = (wing) => {
    setSelectedWingId(wing.id);
    pushFeedback(`Selected ${wing.name} (${wing.occupancy} occupied)`, 'gold');
  };

  return (
    <div ref={containerRef} className="relative min-h-screen">
      {/* Persistent 3D Physics Canvas */}
      <SceneErrorBoundary>
        <ClinixScene
          scrollProgressRef={scrollProgressRef}
          selectedWingId={selectedWingId}
          onSelectWing={handleSelectWing}
        />
      </SceneErrorBoundary>

      {/* Skeleton Overlay while 3D initializes */}
      <SceneSkeletonOverlay />

      {/* Persistent Navigation */}
      <Navbar onNavigateSection={scrollToSection} />

      {/* Scrollable Sections */}
      <main className="relative z-10">
        <HeroSection
          onExplore={() => scrollToSection(1)}
          onEnterPlatform={() => scrollToSection(5)}
        />
        <DocumentationSection />
        <PatientSummarySection />
        <TimelineSection />
        <SmartHospitalSection
          selectedWingId={selectedWingId}
          onSelectWing={handleSelectWing}
        />
        <ClosingSection onBackToTop={() => scrollToSection(0)} />
      </main>

      {/* Spatial Selection Stacking & Live Feedback */}
      <SpatialSelectionStack />
      <LiveFeedbackBar />
    </div>
  );
}

export default function App() {
  return (
    <ExperimentProvider>
      <ExperimentShell />
    </ExperimentProvider>
  );
}
