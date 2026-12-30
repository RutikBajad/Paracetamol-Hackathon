import { getCopilotData } from '../../../data/copilot';

const eventCategories = {
  'symptom-onset': 'Clinical notes',
  'neuro-admission': 'Encounters',
  'neurology-consult': 'Consultations',
  'cervical-mri': 'Imaging',
  'sample-mar': 'Medications',
};

const monthNumbers = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};

function documentDate(document) {
  const match = /^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/.exec(document?.date ?? '');
  if (!match || !monthNumbers[match[1]]) return null;
  return `${match[3]}-${monthNumbers[match[1]]}-${match[2].padStart(2, '0')}`;
}

function getSource(copilotData, citationId) {
  const citation = copilotData.citations[citationId];
  if (!citation) return null;

  const document = copilotData.documents.find((item) => item.id === citation.documentId);
  if (!document) return null;

  const section = document.sections.find((item) => item.citationIds.includes(citationId));
  if (!section) return null;

  return {
    id: citation.id,
    label: citation.label,
    documentId: document.id,
    documentTitle: document.title,
    documentDate: document.date,
    page: document.page,
    sectionHeading: section.heading,
    quote: section.passage,
    additionalContext: section.after,
  };
}

function buildEvent(copilotData, event) {
  const sourceRefs = event.citationIds.map((citationId) => getSource(copilotData, citationId)).filter(Boolean);

  return {
    ...event,
    category: eventCategories[event.id],
    datePrecision: 'day',
    dateLabel: event.displayDate,
    sourceRefs,
  };
}

function buildDocumentEvent(copilotData, {
  id,
  title,
  category,
  citationId,
  description,
  date,
  datePrecision = 'day',
  timeframe = 'Historical',
  dateLabel,
}) {
  const source = getSource(copilotData, citationId);
  if (!source) return null;

  const sourceDate = documentDate(copilotData.documents.find((item) => item.id === source.documentId));
  const eventDate = date ?? sourceDate;
  if (!eventDate) return null;

  return {
    id,
    title,
    category,
    description,
    date: eventDate,
    datePrecision,
    dateLabel: dateLabel ?? source.documentDate,
    timeframe,
    citationIds: [citationId],
    sourceRefs: [source],
  };
}

const additionalEventsByPatientId = {
  'PT-48288': [
    {
      id: 'consult-symptom-onset',
      title: 'Symptom onset reported in neurology consult',
      category: 'Clinical notes',
      citationId: 'S1',
      description: 'The consult records symptom onset on Dec 24, 2026. The supplied ED triage note records mild neck stiffness beginning Dec 23; both source statements are retained without reconciliation.',
      date: '2026-12-24',
      dateLabel: 'Dec 24, 2026 · reported in consult',
    },
    {
      id: 'radiculopathy-documented',
      title: 'Right C5–C6 cervical radiculopathy documented',
      category: 'Documented problems',
      citationId: 'S1',
      description: 'The neurology consult describes inpatient observation for acute-onset right C5–C6 cervical radiculopathy.',
    },
    {
      id: 'gabapentin-plan',
      title: 'Gabapentin 300 mg BID in consult plan',
      category: 'Medications',
      citationId: 'S3',
      description: 'The consult records Gabapentin 300 mg BID in the inpatient plan. This is a dated sample note, not a current medication order.',
    },
    {
      id: 'allergy-registry',
      title: 'Allergy registry snapshot',
      category: 'Allergies',
      citationId: 'S5',
      description: 'The sample registry lists Penicillin with moderate severity and notes that contrast dye / iodine sensitivity status is not documented.',
      timeframe: 'Record snapshot',
    },
    {
      id: 'history-hypertension',
      title: 'Essential hypertension listed in consult history',
      category: 'Documented problems',
      citationId: 'S2',
      description: 'The consult lists essential hypertension managed on outpatient maintenance therapy. No condition onset date is supplied in this note.',
      dateLabel: 'Recorded Dec 25, 2026',
      timeframe: 'Historical information',
    },
    {
      id: 'history-asthma',
      title: 'Mild intermittent asthma history logged',
      category: 'Documented problems',
      citationId: 'S2',
      description: 'The consult lists childhood-onset mild intermittent asthma, logged in 2018.',
      date: '2018',
      datePrecision: 'year',
      dateLabel: '2018 · year only',
      timeframe: 'Historical',
    },
    {
      id: 'history-appendectomy',
      title: 'Laparoscopic appendectomy recorded in history',
      category: 'Procedures',
      citationId: 'S2',
      description: 'The consult records an uncomplicated laparoscopic appendectomy in 2012.',
      date: '2012',
      datePrecision: 'year',
      dateLabel: '2012 · year only',
      timeframe: 'Historical',
    },
  ],
};

export function getTimelineEvents(patientId) {
  const copilotData = getCopilotData(patientId);
  if (!copilotData) return [];

  const events = [
    ...copilotData.timeline.map((event) => buildEvent(copilotData, event)),
    ...(additionalEventsByPatientId[patientId] ?? []).map((event) => buildDocumentEvent(copilotData, event)),
  ].filter(Boolean);

  return events.sort((left, right) => right.date.localeCompare(left.date));
}
