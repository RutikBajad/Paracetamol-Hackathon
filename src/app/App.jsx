import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from '../components/layout/AppShell';
import PlaceholderPage from '../components/shared/PlaceholderPage';
import AuditEvaluationPage from '../features/audit-evaluation/pages/AuditEvaluationPage';
import ClinicalAlertsPage from '../features/clinical-alerts/pages/ClinicalAlertsPage';
import AiClinicalCopilotPage from '../features/clinical-copilot/pages/AiClinicalCopilotPage';
import ClinicalTimelinePage from '../features/clinical-timeline/pages/ClinicalTimelinePage';
import HospitalOverviewPage from '../features/dashboard/pages/HospitalOverviewPage';
import PatientDirectoryPage from '../features/patients/pages/PatientDirectoryPage';
import PatientProfilePage from '../features/patients/pages/PatientProfilePage';

const SmartHospitalPage = lazy(() => import('../features/smart-hospital/pages/SmartHospitalPage'));
const HumanAtlasPage = lazy(() => import('../features/human-atlas/HumanAtlasPage'));

export default function App() {
  const placeholderPages = [
    ['/doctors', 'Doctors'],
    ['/appointments', 'Appointments'],
    ['/departments', 'Departments'],
    ['/settings', 'Settings'],
  ];

  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<HospitalOverviewPage />} />
        <Route path="/patients" element={<PatientDirectoryPage />} />
        <Route path="/patients/:id" element={<PatientProfilePage />} />
        <Route path="/copilot" element={<AiClinicalCopilotPage />} />
        <Route path="/copilot/:id" element={<AiClinicalCopilotPage />} />
        <Route path="/timeline" element={<ClinicalTimelinePage />} />
        <Route path="/timeline/:id" element={<ClinicalTimelinePage />} />
        <Route path="/alerts" element={<ClinicalAlertsPage />} />
        <Route path="/alerts/:id" element={<ClinicalAlertsPage />} />
        <Route path="/audit" element={<AuditEvaluationPage />} />
        <Route
          path="/smart-hospital"
          element={
            <Suspense fallback={<div className="smart-hospital-loading">Loading Smart Hospital…</div>}>
              <SmartHospitalPage />
            </Suspense>
          }
        />
        <Route
          path="/human-atlas"
          element={
            <Suspense fallback={<div className="smart-hospital-loading">Loading Human Atlas…</div>}>
              <HumanAtlasPage />
            </Suspense>
          }
        />
        {placeholderPages.map(([path, title]) => (
          <Route key={path} path={path} element={<PlaceholderPage title={title} />} />
        ))}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Route>
    </Routes>
  );
}
