import { Link, useParams } from 'react-router-dom';
import { patients } from '../data/patients';
import { getPatientDetails } from '../data/patientDetails';
import AnatomyViewer from '../components/patient/AnatomyViewer';
import PatientAiSummary from '../components/patient/PatientAiSummary';
import PatientHeader from '../components/patient/PatientHeader';
import PatientHistory from '../components/patient/PatientHistory';
import PatientOverviewCards from '../components/patient/PatientOverviewCards';
import PatientRecentActivity from '../components/patient/PatientRecentActivity';

function PatientNotFound({ patientId }) {
  return (
    <section className="flex min-h-[320px] flex-col items-center justify-center gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-xl text-center">
      <h1 className="font-headline text-headline-lg text-on-surface">Patient not found</h1>
      <p className="font-body text-body-md text-on-surface-variant">
        No synthetic directory record matches ID <span className="tabular-nums">{patientId}</span>.
      </p>
      <Link to="/patients" className="rounded bg-primary-container px-4 py-2 font-label text-label-lg text-on-primary-container hover:opacity-90">
        Back to Patient Directory
      </Link>
    </section>
  );
}

export default function PatientProfile() {
  const { id } = useParams();
  const patient = patients.find((record) => record.id === id);

  if (!patient) return <PatientNotFound patientId={id ?? ''} />;

  const details = getPatientDetails(patient.id);

  return (
    <div className="flex flex-col gap-gutter-lg">
      <PatientHeader patient={patient} details={details} />
      <PatientOverviewCards details={details} />
      <section className="grid grid-cols-1 items-start gap-gutter-lg xl:grid-cols-12">
        <div className="flex flex-col gap-gutter-lg xl:col-span-6">
          <PatientHistory patient={patient} details={details} />
        </div>
        <div className="xl:col-span-6">
          <AnatomyViewer patient={patient} details={details} />
        </div>
      </section>
      <PatientAiSummary patient={patient} details={details} />
      <PatientRecentActivity patient={patient} details={details} />
    </div>
  );
}
