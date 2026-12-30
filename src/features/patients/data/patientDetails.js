export const patientDetailsById = {
  'PT-48288': {
    displayDoctor: 'Dr. Samuel Chen',
    bloodGroup: 'O+',
    bloodGroupDetail: 'Rh Positive · Demo record',
    allergies: [
      { name: 'Penicillin', reaction: 'Generalized cutaneous rash / hives', severity: 'Moderate', source: 'Allergy Registry #AL-1104' },
    ],
    medications: [
      { name: 'Gabapentin 300 mg', details: 'Oral capsule · Twice daily (BID)', status: 'Active' },
      { name: 'Lisinopril 10 mg', details: 'Oral tablet · Once daily (08:00 AM)', status: 'Active' },
      { name: 'Albuterol Sulfate 90 mcg', details: 'HFA inhaler · As needed (PRN)', status: 'PRN' },
    ],
    conditions: ['Essential Hypertension', 'Cervical Radiculopathy (C5–C6)', 'Mild Intermittent Asthma'],
    lastVisit: 'Nov 14, 2026',
    lastVisitDetail: 'Neurology Outpatient Clinic',
    currentProblems: [
      { name: 'Cervical Radiculopathy (C5–C6)', details: 'Under inpatient neurology observation · Onset Dec 24, 2026', status: 'Active' },
      { name: 'Essential Hypertension', details: 'Maintenance therapy · Sample BP 128/80 mmHg', status: 'Controlled' },
    ],
    pastMedicalHistory: [
      { name: 'Mild Intermittent Asthma (Childhood onset)', date: 'Logged 2018' },
      { name: 'Appendectomy (Laparoscopic, uncomplicated)', date: '2012' },
    ],
    previousVisits: [
      { name: 'Neurology Follow-up', date: 'Nov 14, 2026', clinician: 'Dr. S. Chen' },
      { name: 'Annual Primary Care', date: 'Aug 03, 2026', clinician: 'Dr. H. Osei' },
    ],
    documents: [
      { name: 'Cervical MRI Report', details: 'PDF · Dec 25, 2026' },
      { name: 'Comprehensive Metabolic Panel', details: 'Lab · Dec 25, 2026' },
    ],
    anatomyRegions: {
      cervical: {
        badge: 'Active Demo Record',
        title: 'Cervical Spine (C5–C6) · Neurological',
        reference: 'Demo ref: Neuro Consult #NC-8842',
        description: 'Sample profile note: cervical radiculopathy (C5–C6) is listed in this synthetic record. The illustration is not linked to diagnostic imaging.',
        tone: 'warning',
      },
      cardiac: {
        badge: 'Demo Record',
        title: 'Cardiovascular · Thorax',
        reference: 'Demo ref: Flowsheet #FS-9921',
        description: 'Sample profile note: essential hypertension is listed in this synthetic record. The illustration does not represent a clinical finding.',
        tone: 'primary',
      },
      respiratory: {
        badge: 'History in Demo Record',
        title: 'Respiratory · Airways',
        reference: 'Demo ref: EHR #PT-48288',
        description: 'Sample profile note: mild intermittent asthma is listed in this synthetic record. No diagnostic interpretation is provided.',
        tone: 'violet',
      },
    },
    summary: [
      {
        title: 'Key Medical History',
        description: '51-year-old male with sample entries for essential hypertension, mild intermittent asthma (2018), and prior laparoscopic appendectomy (2012).',
        source: 'Demo source: EHR #PT-48288',
        tone: 'violet',
      },
      {
        title: 'Current Problems',
        description: 'Sample directory record lists admission Dec 25 for cervical radiculopathy (C5–C6) under Neurology observation.',
        source: 'Demo source: Neuro Consult #NC-8842',
        tone: 'warning',
      },
      {
        title: 'Relevant Medications',
        description: 'Sample MAR lists Gabapentin 300 mg BID, Lisinopril 10 mg daily, and Albuterol 90 mcg inhaler PRN.',
        source: 'Demo source: Pharmacy MAR #RX-9012',
        tone: 'primary',
      },
      {
        title: 'Known Allergies',
        description: 'Sample allergy entry: moderate Penicillin allergy (cutaneous rash / hives).',
        source: 'Demo source: Allergy Registry #AL-1104',
        tone: 'error',
      },
    ],
    recentActivity: [
      { title: 'Sample neurology ward-round entry · Vitals noted as 128/80', detail: 'Dr. Samuel Chen · Demo ref: Flowsheet #FS-9921', date: 'Dec 27, 2026 · 07:45 AM', tone: 'primary' },
      { title: 'Static summary sample added for design preview', detail: 'Demo event log · Not generated or verified by an AI model', date: 'Dec 26, 2026 · 04:20 PM', tone: 'violet' },
      { title: 'Cervical Spine MRI & metabolic lab panel logged', detail: 'Radiology & Lab · Demo refs: IMG-7741 / LP-4410', date: 'Dec 25, 2026 · 02:10 PM', tone: 'warning' },
      { title: 'Inpatient admission · Wing B, Ward 3A-12', detail: 'Admissions Desk · Demo ref: Encounter #ENC-48288', date: 'Dec 25, 2026 · 10:05 AM', tone: 'primary' },
    ],
  },
};

export function getPatientDetails(patientId) {
  return patientDetailsById[patientId] ?? null;
}
