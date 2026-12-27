import { useEffect, useMemo, useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import AuditEventDetails from '../components/audit/AuditEventDetails';
import AuditEventLog from '../components/audit/AuditEventLog';
import AuditFilters from '../components/audit/AuditFilters';
import AuditOverview from '../components/audit/AuditOverview';
import EvaluationMetrics from '../components/audit/EvaluationMetrics';
import EvidenceVerification from '../components/audit/EvidenceVerification';
import SafetyTransparency from '../components/audit/SafetyTransparency';
import { getAuditClaimSamples, getAuditEvents, subscribeToAuditEvents } from '../data/audit';
import { defaultCopilotPatientId, getCopilotData } from '../data/copilot';
import { patients } from '../data/patients';

export default function AuditEvaluation() {
  const [events, setEvents] = useState(getAuditEvents);
  const [selectedEventId, setSelectedEventId] = useState('');
  const [selectedClaimId, setSelectedClaimId] = useState('current-problems');
  const [search, setSearch] = useState('');
  const [eventType, setEventType] = useState('all');
  const [verificationStatus, setVerificationStatus] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const patient = patients.find((record) => record.id === defaultCopilotPatientId);
  const copilotData = getCopilotData(defaultCopilotPatientId);
  const claims = useMemo(() => getAuditClaimSamples(defaultCopilotPatientId), []);
  const eventTypes = useMemo(() => [...new Set(events.map((event) => event.eventType))], [events]);
  const verificationStatuses = useMemo(() => [...new Set(events.map((event) => event.verificationStatus))], [events]);

  useEffect(() => subscribeToAuditEvents(() => setEvents(getAuditEvents())), []);

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    const since = dateRange === '24h' ? Date.now() - 24 * 60 * 60 * 1000 : null;

    return events.filter((event) => {
      if (eventType !== 'all' && event.eventType !== eventType) return false;
      if (verificationStatus !== 'all' && event.verificationStatus !== verificationStatus) return false;
      if (since !== null && new Date(event.timestamp).getTime() < since) return false;
      if (!query) return true;

      return [
        event.id,
        event.patientId,
        event.eventType,
        event.summary,
        event.verificationStatus,
        event.modelVersion,
      ].join(' ').toLocaleLowerCase().includes(query);
    });
  }, [dateRange, eventType, events, search, verificationStatus]);

  const selectedEvent = filteredEvents.find((event) => event.id === selectedEventId) ?? null;
  const hasFilters = search.length > 0 || eventType !== 'all' || verificationStatus !== 'all' || dateRange !== 'all';

  const resetFilters = () => {
    setSearch('');
    setEventType('all');
    setVerificationStatus('all');
    setDateRange('all');
  };

  return (
    <div className="space-y-gutter-lg">
      <section aria-label="Audit and evaluation header" className="flex flex-col gap-gutter-md sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <ClipboardCheck size={20} className="text-primary" aria-hidden="true" />
            <h1 className="font-headline text-headline-lg text-on-surface">Audit &amp; Evaluation</h1>
            <span className="rounded-full border border-secondary/30 bg-secondary/10 px-2.5 py-1 font-label text-label-sm text-on-secondary-container">Illustrative demo metrics</span>
          </div>
          <p className="mt-1.5 max-w-3xl font-body text-body-md text-on-surface-variant">
            Inspect local Copilot interactions, source traceability, and evaluation availability. No production telemetry or benchmark is connected.
          </p>
        </div>
        <p className="rounded-md border border-warning/30 bg-warning-container/20 px-3 py-2 font-body text-body-sm leading-5 text-on-warning-container">
          Synthetic source data · not verified clinical information
        </p>
      </section>

      <AuditOverview events={events} />

      <section aria-label="Sample source data inventory" className="rounded-lg border border-outline-variant bg-surface-container-low p-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-label text-label-md text-on-surface">Supplied synthetic source inventory · not evaluation results</p>
          <p className="font-body text-body-sm text-on-surface-variant">{patient?.name} · {patient?.id}</p>
        </div>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-body text-body-sm text-on-surface-variant">
          <span>{copilotData?.documents.length ?? 0} source documents</span>
          <span>{copilotData?.verification.citationCount ?? 0} citation reference markers</span>
          <span>{copilotData?.summary.length ?? 0} static summary sections</span>
          <span>{copilotData?.initialQuestions.length ?? 0} preloaded Q&amp;A fixtures · not counted as queries</span>
        </div>
      </section>

      <EvaluationMetrics />

      <section aria-label="Audit event log and event details" className="space-y-gutter-md">
        <AuditFilters
          eventTypes={eventTypes}
          verificationStatuses={verificationStatuses}
          search={search}
          onSearchChange={setSearch}
          eventType={eventType}
          onEventTypeChange={setEventType}
          verificationStatus={verificationStatus}
          onVerificationStatusChange={setVerificationStatus}
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          onReset={resetFilters}
          resultCount={filteredEvents.length}
        />
        <AuditEventLog
          events={filteredEvents}
          allEventsExist={events.length > 0}
          selectedEventId={selectedEvent?.id}
          onSelect={(id) => setSelectedEventId((current) => current === id ? '' : id)}
          onReset={resetFilters}
        />
        <AuditEventDetails event={selectedEvent} />
      </section>

      {patient && (
        <EvidenceVerification
          claims={claims}
          selectedClaimId={selectedClaimId}
          onClaimSelect={setSelectedClaimId}
          patient={patient}
        />
      )}
      <SafetyTransparency />

      <p className="font-body text-body-sm leading-5 text-on-surface-variant">
        Demo interaction entries are in-memory only and clear on reload. They are not persisted to a backend, do not establish clinical verification, and do not replace clinician review.
        {hasFilters && ' Use Reset to clear the current event filters.'}
      </p>
    </div>
  );
}
