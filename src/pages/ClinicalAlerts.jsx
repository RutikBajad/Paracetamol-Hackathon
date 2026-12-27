import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AlertDetails from '../components/alerts/AlertDetails';
import AlertFilters from '../components/alerts/AlertFilters';
import AlertList from '../components/alerts/AlertList';
import AlertMetrics from '../components/alerts/AlertMetrics';
import AlertsPatientHeader from '../components/alerts/AlertsPatientHeader';
import { getClinicalAlerts } from '../data/alerts';
import { defaultCopilotPatientId } from '../data/copilot';
import { patients } from '../data/patients';

const initialStatus = 'Awaiting review';
const reviewStatusStorageKey = 'clinixai-alert-review-statuses';
const validStatuses = ['Awaiting review', 'In review', 'Reviewed', 'Resolved'];

function readReviewStatuses() {
  try {
    const storedStatuses = window.sessionStorage.getItem(reviewStatusStorageKey);
    if (!storedStatuses) return { statuses: {}, error: '' };
    const parsedStatuses = JSON.parse(storedStatuses);
    if (!parsedStatuses || typeof parsedStatuses !== 'object' || Array.isArray(parsedStatuses)) {
      return { statuses: {}, error: 'Temporary review state was invalid and has been reset for this page session.' };
    }

    return {
      statuses: Object.fromEntries(Object.entries(parsedStatuses).filter(([, status]) => validStatuses.includes(status))),
      error: '',
    };
  } catch (error) {
    console.error('Unable to load temporary alert review statuses.', error);
    return { statuses: {}, error: 'Temporary review state could not be loaded from this browser session.' };
  }
}

export default function ClinicalAlerts() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reviewState, setReviewState] = useState(readReviewStatuses);
  const patientId = id ?? defaultCopilotPatientId;
  const patient = patients.find((record) => record.id === patientId);

  if (!patient) {
    return (
      <section className="flex min-h-[320px] flex-col items-center justify-center gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-xl text-center">
        <h1 className="font-headline text-headline-lg text-on-surface">Patient not found</h1>
        <p className="max-w-lg font-body text-body-md text-on-surface-variant">
          No synthetic directory record matches ID <span className="tabular-nums">{patientId}</span>. Patient-specific alert data was not loaded.
        </p>
        <Link to="/patients" className="rounded bg-primary-container px-4 py-2 font-label text-label-md text-on-primary-container hover:opacity-90">
          Return to Patient Directory
        </Link>
      </section>
    );
  }

  return (
    <AlertsWorkspace
      patient={patient}
      statuses={reviewState.statuses}
      statusMessage={reviewState.error}
      onStatusChange={(statusKey, nextStatus) => {
        const nextStatuses = { ...reviewState.statuses, [statusKey]: nextStatus };
        try {
          window.sessionStorage.setItem(reviewStatusStorageKey, JSON.stringify(nextStatuses));
          setReviewState({ statuses: nextStatuses, error: '' });
        } catch (error) {
          console.error('Unable to save temporary alert review statuses.', error);
          setReviewState({
            statuses: nextStatuses,
            error: 'Status changed in this page, but could not be kept in the browser session.',
          });
        }
      }}
      onPatientChange={(nextId) => navigate(`/alerts/${nextId}`)}
    />
  );
}

function AlertsWorkspace({ patient, statuses, statusMessage, onStatusChange, onPatientChange }) {
  const alerts = useMemo(() => getClinicalAlerts(patient.id), [patient.id]);
  const [selectedAlertId, setSelectedAlertId] = useState(alerts[0]?.id ?? '');
  const [severity, setSeverity] = useState('All severities');
  const [category, setCategory] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const categories = useMemo(() => [...new Set(alerts.map((alert) => alert.type))], [alerts]);

  useEffect(() => {
    setSelectedAlertId(alerts[0]?.id ?? '');
    setSeverity('All severities');
    setCategory('all');
    setStatusFilter('all');
    setSearch('');
  }, [patient.id, alerts]);

  const filteredAlerts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return alerts.filter((alert) => {
      if (severity !== 'All severities' && alert.severity !== severity) return false;
      if (category !== 'all' && alert.type !== category) return false;
      if (statusFilter !== 'all' && (statuses[alert.statusKey] ?? initialStatus) !== statusFilter) return false;
      if (!query) return true;

      const searchableText = [
        patient.name,
        patient.id,
        alert.title,
        alert.description,
        alert.type,
        alert.severity,
        ...alert.evidence.map((evidence) => `${evidence.label} ${evidence.documentTitle} ${evidence.sectionHeading} ${evidence.excerpt}`),
      ].join(' ').toLocaleLowerCase();
      return searchableText.includes(query);
    });
  }, [alerts, category, patient.id, patient.name, search, severity, statusFilter, statuses]);

  const selectedAlert = filteredAlerts.find((alert) => alert.id === selectedAlertId) ?? filteredAlerts[0] ?? null;
  const activeStatus = selectedAlert ? statuses[selectedAlert.statusKey] ?? initialStatus : initialStatus;

  const resetFilters = () => {
    setSeverity('All severities');
    setCategory('all');
    setStatusFilter('all');
    setSearch('');
  };

  return (
    <div className="space-y-gutter-lg">
      <AlertsPatientHeader patient={patient} patients={patients} onPatientChange={onPatientChange} />
      <AlertMetrics alerts={alerts} statuses={statuses} />
      <AlertFilters
        categories={categories}
        severity={severity}
        onSeverityChange={setSeverity}
        category={category}
        onCategoryChange={setCategory}
        status={statusFilter}
        onStatusChange={setStatusFilter}
        search={search}
        onSearchChange={setSearch}
        onReset={resetFilters}
        resultCount={filteredAlerts.length}
      />
      {alerts.length === 0 ? (
        <section className="rounded-lg border border-dashed border-outline-variant bg-surface-container-low p-gutter-xl text-center">
          <h2 className="font-headline text-title-md text-on-surface">No patient-specific demo alerts</h2>
          <p className="mx-auto mt-1 max-w-xl font-body text-body-sm leading-5 text-on-surface-variant">
            No alerts are supplied for {patient.name} ({patient.id}). This does not imply the absence of risks, allergies, or documentation gaps.
          </p>
        </section>
      ) : (
        <section aria-label="Alert queue and selected details" className="grid min-w-0 items-start gap-gutter-lg xl:grid-cols-12">
          <div className="min-w-0 xl:col-span-6">
            <AlertList
              alerts={filteredAlerts}
              statuses={statuses}
              selectedAlertId={selectedAlert?.id}
              onSelect={setSelectedAlertId}
              onReset={resetFilters}
            />
          </div>
          <div className="min-w-0 xl:col-span-6">
            <AlertDetails
              alert={selectedAlert}
              patient={patient}
              status={activeStatus}
              onStatusChange={onStatusChange}
            />
          </div>
        </section>
      )}
      <p className="font-body text-body-sm leading-5 text-on-surface-variant">
        Synthetic demonstration signals derived only from this patient’s supplied sample sources. They are not real clinical warnings, confirmed diagnoses, or treatment recommendations.
      </p>
      {statusMessage && <p role="status" className="font-body text-body-sm text-warning">{statusMessage}</p>}
    </div>
  );
}
