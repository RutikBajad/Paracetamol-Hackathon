import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ExperimentContext = createContext(null);

export const SECTIONS = [
  { id: 'hero', label: 'Overview', index: 0 },
  { id: 'documentation', label: 'AI Documentation', index: 1 },
  { id: 'patients', label: 'Patient Summary', index: 2 },
  { id: 'timeline', label: 'Clinical Timeline', index: 3 },
  { id: 'hospital', label: 'Smart Hospital', index: 4 },
  { id: 'closing', label: 'Enter ClinixAI', index: 5 },
];

export function ExperimentProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const [sceneReady, setSceneReady] = useState(false);
  const [contentLoaded, setContentLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [selectedItems, setSelectedItems] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  // Simulate initial skeleton loading for content panels (demonstration of skeleton system)
  useEffect(() => {
    const timer = setTimeout(() => setContentLoaded(true), 900);
    return () => clearTimeout(timer);
  }, []);

  const pushFeedback = useCallback((message, tone = 'teal') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setFeedbacks((prev) => [...prev.slice(-3), { id, message, tone, timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) }]);
    setTimeout(() => {
      setFeedbacks((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      pushFeedback(`Switched to ${next === 'dark' ? 'Obsidian Dark' : 'Clinical Daylight'} theme`, 'cyan');
      return next;
    });
  }, [pushFeedback]);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => {
      const next = !prev;
      pushFeedback(next ? 'Reduced motion enabled' : 'Full 3D motion enabled', 'violet');
      return next;
    });
  }, [pushFeedback]);

  const toggleSelectItem = useCallback(
    (item) => {
      setSelectedItems((prev) => {
        const exists = prev.some((x) => x.id === item.id);
        if (exists) {
          pushFeedback(`Removed "${item.title}" from spatial stack`, 'silver');
          return prev.filter((x) => x.id !== item.id);
        }
        pushFeedback(`Stacked "${item.title}" (${prev.length + 1} selected)`, 'teal');
        return [...prev, item];
      });
    },
    [pushFeedback]
  );

  const clearSelection = useCallback(() => {
    setSelectedItems([]);
    pushFeedback('Cleared spatial selection stack', 'silver');
  }, [pushFeedback]);

  return (
    <ExperimentContext.Provider
      value={{
        theme,
        toggleTheme,
        reducedMotion,
        toggleReducedMotion,
        sceneReady,
        setSceneReady,
        contentLoaded,
        scrollProgress,
        setScrollProgress,
        activeSection,
        setActiveSection,
        selectedItems,
        toggleSelectItem,
        clearSelection,
        feedbacks,
        pushFeedback,
      }}
    >
      {children}
    </ExperimentContext.Provider>
  );
}

export function useExperiment() {
  const ctx = useContext(ExperimentContext);
  if (!ctx) {
    throw new Error('useExperiment must be used inside ExperimentProvider');
  }
  return ctx;
}
