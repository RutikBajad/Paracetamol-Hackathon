import { getCopilotData } from '../../../data/copilot';

const severityByCopilotSeverity = {
  Critical: 'Critical',
  Warning: 'Warning',
  Review: 'Informational',
};

function getEvidence(copilotData, citationId) {
  const citation = copilotData.citations[citationId];
  if (!citation) return null;

  const document = copilotData.documents.find((item) => item.id === citation.documentId);
  const section = document?.sections.find((item) => item.citationIds.includes(citationId));
  if (!document || !section) return null;

  return {
    citationId,
    label: citation.label,
    documentTitle: document.title,
    documentDate: document.date,
    page: document.page,
    sectionHeading: section.heading,
    excerpt: section.passage,
    additionalContext: section.after,
  };
}

export function getClinicalAlerts(patientId) {
  const copilotData = getCopilotData(patientId);
  if (!copilotData) return [];

  return copilotData.alerts
    .filter((alert) => alert.severity !== 'Illustrative' && alert.type !== 'Demo-only signal')
    .map((alert) => ({
      ...alert,
      statusKey: `${patientId}:${alert.id}`,
      severity: severityByCopilotSeverity[alert.severity] ?? 'Informational',
      patientId,
      evidence: alert.citationIds.map((citationId) => getEvidence(copilotData, citationId)).filter(Boolean),
      evidenceUnavailable: alert.citationIds.length === 0,
    }));
}
