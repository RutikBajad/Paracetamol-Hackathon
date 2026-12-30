import { getCopilotData } from '../../../data/copilot';

let sessionEvents = [];
let nextEventNumber = 1;
const listeners = new Set();

function getSourceEvidence(copilotData, citationId) {
  const citation = copilotData?.citations[citationId];
  if (!citation) return null;

  const document = copilotData.documents.find((item) => item.id === citation.documentId);
  const section = document?.sections.find((item) => item.citationIds.includes(citationId));
  if (!document || !section) return null;

  return {
    citationId,
    citationLabel: citation.label,
    documentId: document.id,
    documentTitle: document.title,
    documentDate: document.date,
    page: document.page,
    sectionHeading: section.heading,
    quotation: section.passage,
    additionalContext: section.after,
  };
}

export function getAuditSourceEvidence(patientId, citationId) {
  return getSourceEvidence(getCopilotData(patientId), citationId);
}

export function getAuditClaimSamples(patientId) {
  const copilotData = getCopilotData(patientId);
  if (!copilotData) return [];

  return copilotData.summary.flatMap((claim) => {
    if (claim.id === 'patient-overview' || claim.citationIds.length === 0) return [];

    const evidence = claim.citationIds
      .map((citationId) => getSourceEvidence(copilotData, citationId))
      .filter(Boolean);
    if (evidence.length !== claim.citationIds.length) return [];

    return [{
      id: claim.id,
      title: claim.title,
      statement: claim.description,
      patientId,
      evidence,
    }];
  });
}

export function getAuditEvents() {
  return sessionEvents.slice();
}

export function subscribeToAuditEvents(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function recordAuditEvent({ patientId, eventType, summary, citationIds = [], responseStatus = '' }) {
  const copilotData = getCopilotData(patientId);
  const event = {
    id: `DEMO-AUD-${String(nextEventNumber).padStart(3, '0')}`,
    timestamp: new Date().toISOString(),
    patientId,
    eventType,
    summary,
    verificationStatus: copilotData?.verification.status ?? 'Not evaluated',
    modelVersion: copilotData?.verification.model ?? 'Not available',
    responseStatus,
    citationIds,
  };

  nextEventNumber += 1;
  sessionEvents = [event, ...sessionEvents];
  listeners.forEach((listener) => listener());
  return event;
}

export function recordCopilotQuery({ patientId, question, questionExamples, response }) {
  const isPresetQuestion = questionExamples.includes(question);

  return recordAuditEvent({
    patientId,
    eventType: isPresetQuestion ? 'Sample question submitted' : 'Free-text query submitted',
    summary: isPresetQuestion ? question : 'Free-text query submitted · question text omitted for privacy',
    responseStatus: response.status,
    citationIds: response.citationIds,
  });
}

export function recordSourceCitationOpened({ patientId, citationId }) {
  const evidence = getAuditSourceEvidence(patientId, citationId);
  if (!evidence) return null;

  return recordAuditEvent({
    patientId,
    eventType: 'Source citation opened',
    summary: `Opened ${evidence.citationLabel} · ${evidence.documentTitle}`,
    citationIds: [citationId],
  });
}
