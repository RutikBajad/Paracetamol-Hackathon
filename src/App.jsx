import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import PlaceholderPage from './pages/PlaceholderPage';
import HospitalOverview from './pages/HospitalOverview';
import PatientDirectory from './pages/PatientDirectory';
import PatientProfile from './pages/PatientProfile';
import AiClinicalCopilot from './pages/AiClinicalCopilot';
import ClinicalTimeline from './pages/ClinicalTimeline';
import ClinicalAlerts from './pages/ClinicalAlerts';
import AuditEvaluation from './pages/AuditEvaluation';
import { lazy, Suspense } from 'react';

const SmartHospital = lazy(() => import('./pages/SmartHospital'));
const HumanAtlas = lazy(() => import('./features/human-atlas/HumanAtlasPage'));

export default function App() {
  const pages = [
    ['/dashboard', 'Hospital Overview'],
    ['/patients', 'Patients'],
    ['/doctors', 'Doctors'],
    ['/appointments', 'Appointments'],
    ['/departments', 'Departments'],
    ['/smart-hospital', 'Smart Hospital'],
    ['/copilot', 'AI Clinical Copilot'],
    ['/timeline', 'Clinical Timeline'],
    ['/alerts', 'Clinical Alerts'],
    ['/audit', 'Audit & Evaluation'],
    ['/settings', 'Settings'],
  ];

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<HospitalOverview />} />
        <Route path="/patients" element={<PatientDirectory />} />
        <Route path="/patients/:id" element={<PatientProfile />} />
        <Route path="/copilot" element={<AiClinicalCopilot />} />
        <Route path="/copilot/:id" element={<AiClinicalCopilot />} />
        <Route path="/timeline" element={<ClinicalTimeline />} />
        <Route path="/timeline/:id" element={<ClinicalTimeline />} />
        <Route path="/alerts" element={<ClinicalAlerts />} />
        <Route path="/alerts/:id" element={<ClinicalAlerts />} />
        <Route path="/audit" element={<AuditEvaluation />} />
        <Route
          path="/smart-hospital"
          element={
            <Suspense fallback={<div className="smart-hospital-loading">Loading Smart Hospital…</div>}>
              <SmartHospital />
            </Suspense>
          }
        />
        <Route
          path="/human-atlas"
          element={
            <Suspense fallback={<div className="smart-hospital-loading">Loading Human Atlas…</div>}>
              <HumanAtlas />
            </Suspense>
          }
        />
        {pages.map(([path, title]) => (
          path === '/dashboard' || path === '/patients' || path === '/copilot' || path === '/timeline' || path === '/alerts' || path === '/audit' || path === '/smart-hospital' ? null : <Route key={path} path={path} element={<PlaceholderPage title={title} />} />
        ))}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
