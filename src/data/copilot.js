export const defaultCopilotPatientId = 'PT-48288';

const citations = {
  S1: { id: 'S1', documentId: 'doc-nc8842', label: 'NC-8842 · p.1 [S1]' },
  S2: { id: 'S2', documentId: 'doc-nc8842', label: 'NC-8842 · p.1 [S2]' },
  S3: { id: 'S3', documentId: 'doc-nc8842', label: 'NC-8842 · p.1 [S3]' },
  S4: { id: 'S4', documentId: 'doc-rx9012', label: 'RX-9012 · p.1 [S4]' },
  S5: { id: 'S5', documentId: 'doc-rx9012', label: 'RX-9012 · p.1 [S5]' },
  S6: { id: 'S6', documentId: 'doc-img7741', label: 'IMG-7741 · p.1 [S6]' },
  S7: { id: 'S7', documentId: 'doc-ed4102', label: 'ED-4102 · p.1 [S7]' },
};

const documents = [
  {
    id: 'doc-nc8842',
    shortLabel: 'Neurology Consult #NC-8842',
    title: 'Neurology Inpatient Consult Note (#NC-8842)',
    date: 'Dec 25, 2026',
    page: 'Page 1 of 3',
    type: 'Clinical note',
    sections: [
      {
        heading: 'History of present illness',
        before: '',
        passage: 'Marcus Vance is a 51-year-old male admitted to Neurology Wing B (Ward 3A-12) on Dec 25, 2026 for inpatient observation of acute-onset right C5–C6 cervical radiculopathy, with symptom onset reported on Dec 24, 2026.',
        after: 'Patient reports radiating paresthesia into the right lateral forearm without bowel or bladder dysfunction.',
        citationIds: ['S1'],
      },
      {
        heading: 'Past medical & surgical history',
        before: '',
        passage: 'Documented history includes Essential Hypertension managed on outpatient maintenance therapy (BP 128/80 mmHg on admission), childhood-onset Mild Intermittent Asthma (logged 2018), and an uncomplicated laparoscopic appendectomy in 2012.',
        after: 'No prior cervical spine surgeries or spinal trauma reported.',
        citationIds: ['S2'],
      },
      {
        heading: 'Physical exam & assessment',
        before: 'Alert and oriented x3. Cranial nerves II–XII intact. Motor strength 5/5 in bilateral lower extremities; 4+/5 right biceps and wrist extensors.',
        passage: 'Inpatient plan initiated with Gabapentin 300 mg BID for neuropathic pain control and conservative physical therapy evaluation following cervical spine MRI.',
        after: '',
        citationIds: ['S3'],
      },
    ],
  },
  {
    id: 'doc-rx9012',
    shortLabel: 'Pharmacy MAR #RX-9012',
    title: 'Inpatient Pharmacy MAR & Allergy Registry (#RX-9012)',
    date: 'Dec 26, 2026',
    page: 'Page 1 of 2',
    type: 'Medication record',
    sections: [
      {
        heading: 'Active medications',
        before: '',
        passage: '1) Gabapentin 300 mg oral capsule, twice daily (BID); 2) Lisinopril 10 mg oral tablet, once daily at 08:00 AM; 3) Albuterol Sulfate 90 mcg HFA inhaler, as needed (PRN) for dyspnea.',
        after: 'Exact puff count per PRN episode for Albuterol Sulfate is not specified in the transcribed order.',
        citationIds: ['S4'],
      },
      {
        heading: 'Allergy registry',
        before: '',
        passage: 'Penicillin (Moderate severity — generalized cutaneous rash and hives documented in Allergy Registry #AL-1104).',
        after: 'Contrast dye / iodine sensitivity status is not documented in current registry.',
        citationIds: ['S5'],
      },
    ],
  },
  {
    id: 'doc-img7741',
    shortLabel: 'Cervical MRI #IMG-7741',
    title: 'Radiology Report — Cervical Spine MRI (#IMG-7741)',
    date: 'Dec 25, 2026',
    page: 'Page 1 of 1',
    type: 'Imaging report',
    sections: [
      {
        heading: 'Impression',
        before: '',
        passage: 'Right paracentral disc protrusion at C5–C6 resulting in moderate right neural foraminal narrowing without central cord compression or myelomalacia.',
        after: 'Visualized posterior fossa and upper thoracic alignment are unremarkable.',
        citationIds: ['S6'],
      },
    ],
  },
  {
    id: 'doc-ed4102',
    shortLabel: 'ED Triage #ED-4102',
    title: 'Emergency Department Triage Note (#ED-4102)',
    date: 'Dec 25, 2026',
    page: 'Page 1 of 2',
    type: 'Triage note',
    sections: [
      {
        heading: 'Triage intake',
        before: 'Patient arrived ambulatory at 08:42 AM with right neck and arm pain.',
        passage: 'Intake nurse recorded mild neck stiffness starting Dec 23, 2026, escalating to radiating arm paresthesia prior to arrival. Vitals stable: BP 128/80 mmHg, HR 74 bpm, SpO2 98% on room air.',
        after: '',
        citationIds: ['S7'],
      },
    ],
  },
];

const summary = [
  {
    id: 'patient-overview',
    title: 'Patient Overview',
    description: 'Marcus Vance (51 yrs, Male, PT-48288) admitted Dec 25, 2026 to Neurology Wing B under Dr. Samuel Chen for inpatient observation.',
    citationIds: ['S1'],
  },
  {
    id: 'current-problems',
    title: 'Current Problems',
    description: 'The sample neurology note describes right C5–C6 cervical radiculopathy. The sample MRI report describes moderate right neural foraminal narrowing and no central cord compression.',
    citationIds: ['S1', 'S6'],
  },
  {
    id: 'medications',
    title: 'Medications',
    description: 'The Dec 26 sample MAR lists Gabapentin 300 mg BID, Lisinopril 10 mg daily at 08:00 AM, and Albuterol Sulfate 90 mcg HFA inhaler PRN. The note records Gabapentin initiation; prior medication history is not supplied.',
    citationIds: ['S3', 'S4'],
  },
  {
    id: 'allergies',
    title: 'Allergies',
    description: 'The sample registry lists Penicillin with moderate severity and generalized cutaneous rash and hives. Contrast dye / iodine sensitivity is not documented in that sample registry.',
    citationIds: ['S5'],
  },
  {
    id: 'medical-history',
    title: 'Medical History',
    description: 'The sample consult lists essential hypertension, mild intermittent asthma (logged 2018), and an uncomplicated laparoscopic appendectomy (2012).',
    citationIds: ['S2'],
  },
  {
    id: 'recent-events',
    title: 'Recent Clinical Events',
    description: 'The sample triage note documents intake on Dec 25; the cervical MRI report is dated Dec 25; the sample MAR is dated Dec 26.',
    citationIds: ['S7', 'S6', 'S4'],
  },
];

const timeline = [
  {
    id: 'symptom-onset',
    date: '2026-12-23',
    displayDate: 'Dec 23, 2026',
    title: 'Neck stiffness onset recorded',
    detail: 'The ED triage note records mild neck stiffness beginning Dec 23.',
    timeframe: 'Historical',
    citationIds: ['S7'],
  },
  {
    id: 'neuro-admission',
    date: '2026-12-25T08:42:00',
    displayDate: 'Dec 25, 2026 · 08:42 AM',
    title: 'Emergency department triage',
    detail: 'The triage note records arrival with right neck and arm pain.',
    timeframe: 'Historical',
    citationIds: ['S7'],
  },
  {
    id: 'neurology-consult',
    date: '2026-12-25',
    displayDate: 'Dec 25, 2026',
    title: 'Neurology admission and consult',
    detail: 'The consult records inpatient observation in Neurology Wing B.',
    timeframe: 'Historical',
    citationIds: ['S1'],
  },
  {
    id: 'cervical-mri',
    date: '2026-12-25',
    displayDate: 'Dec 25, 2026',
    title: 'Cervical spine MRI report',
    detail: 'Sample imaging report dated Dec 25, 2026.',
    timeframe: 'Historical',
    citationIds: ['S6'],
  },
  {
    id: 'sample-mar',
    date: '2026-12-26',
    displayDate: 'Dec 26, 2026',
    title: 'Medication administration record',
    detail: 'Sample MAR lists active scheduled medicines and one PRN inhaler entry.',
    timeframe: 'Record snapshot',
    citationIds: ['S4'],
  },
];

const alerts = [
  {
    id: 'missing-prn-dose',
    title: 'Incomplete PRN dose detail',
    severity: 'Warning',
    type: 'Missing documentation',
    description: 'The sample MAR explicitly notes that the puff count per PRN episode for Albuterol Sulfate is not specified.',
    citationIds: ['S4'],
  },
  {
    id: 'contrast-status',
    title: 'Contrast / iodine sensitivity not documented',
    severity: 'Warning',
    type: 'Missing documentation',
    description: 'The sample registry states that contrast dye / iodine sensitivity status is not documented.',
    citationIds: ['S5'],
  },
  {
    id: 'interaction-placeholder',
    title: 'Medication review placeholder',
    severity: 'Illustrative',
    type: 'Demo-only signal',
    description: 'Illustrative UI example only. No drug-interaction check runs here, and this item does not assert a real interaction or recommend a treatment.',
    citationIds: ['S4'],
  },
  {
    id: 'onset-date-conflict',
    title: 'Different onset descriptions across sample notes',
    severity: 'Review',
    type: 'Context not clarified',
    description: 'The ED note records mild neck stiffness starting Dec 23; the neurology consult records symptom onset on Dec 24. The sample notes do not clarify whether these refer to distinct symptoms.',
    citationIds: ['S1', 'S7'],
  },
];

const questionExamples = [
  'What medications are listed in the current sample MAR?',
  'Is a Penicillin allergy documented?',
  'Is contrast dye sensitivity documented?',
];

const fallbackQuestionExamples = [
  'What medications are listed in the supplied documents?',
  'Are any allergies documented?',
  'What clinical events are recorded?',
];

const answers = {
  'What medications are listed in the current sample MAR?': {
    status: 'Source-linked demo answer',
    answer: 'The supplied Dec 26 sample MAR lists Gabapentin 300 mg oral capsule twice daily (BID), Lisinopril 10 mg oral tablet once daily at 08:00 AM, and Albuterol Sulfate 90 mcg HFA inhaler as needed (PRN).',
    citationIds: ['S4'],
  },
  'Is a Penicillin allergy documented?': {
    status: 'Source-linked demo answer',
    answer: 'Yes. The supplied sample registry lists Penicillin with moderate severity and generalized cutaneous rash and hives.',
    citationIds: ['S5'],
  },
  'Is contrast dye sensitivity documented?': {
    status: 'Not documented',
    answer: 'Not documented in the supplied sample registry.',
    citationIds: ['S5'],
  },
};

const initialQuestions = [
  {
    id: 'initial-medications',
    question: 'What medications are listed in the current sample MAR?',
    ...answers['What medications are listed in the current sample MAR?'],
  },
  {
    id: 'initial-contrast',
    question: 'Is contrast dye sensitivity documented?',
    ...answers['Is contrast dye sensitivity documented?'],
  },
];

export const copilotDataByPatientId = {
  'PT-48288': {
    documents,
    citations,
    summary,
    timeline,
    alerts,
    questionExamples,
    answers,
    initialQuestions,
    verification: {
      citationCount: Object.keys(citations).length,
      citedSummarySections: summary.filter((section) => section.citationIds.length > 0).length,
      missingInformationCount: 2,
      unsupportedRemoved: 'Not calculated',
      status: 'Not independently verified',
      model: 'No model connected',
      note: 'Static sample passages and references only. No verification engine or model is running.',
    },
  },
};

const fallbackCopilotData = {
  documents: [],
  citations: {},
  summary: [
    {
      id: 'directory-context',
      title: 'Directory Context',
      description: 'The patient identity, age, department, physician, and admission status shown above come from the synthetic directory record. They are not clinical-source evidence.',
      citationIds: [],
    },
    ...['Current Problems', 'Medical History', 'Medications', 'Allergies', 'Clinical Events'].map((title, index) => ({
      id: `not-documented-${index}`,
      title,
      description: 'Not documented in supplied patient-specific Copilot sample sources.',
      citationIds: [],
    })),
  ],
  timeline: [],
  alerts: [],
  questionExamples: fallbackQuestionExamples,
  answers: {},
  initialQuestions: [],
  verification: {
    citationCount: 0,
    citedSummarySections: 0,
    missingInformationCount: 'Not assessed',
    unsupportedRemoved: 'Not calculated',
    status: 'No sources supplied',
    model: 'No model connected',
    note: 'No patient-specific source documents are included for this directory sample. This does not imply a lack of clinical risks or history.',
  },
};

export function getCopilotData(patientId) {
  return copilotDataByPatientId[patientId] ?? null;
}

export function getFallbackCopilotData() {
  return fallbackCopilotData;
}
