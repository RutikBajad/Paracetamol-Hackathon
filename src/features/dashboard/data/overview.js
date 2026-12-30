export const overviewMetrics = [
  { title: 'Total Patients', value: '1,482', badge: '+4.2%', badgeTone: 'success', detail: 'Inpatient + outpatient census', icon: 'users' },
  { title: 'Active Admissions', value: '318', badge: '+12 today', badgeTone: 'primary', detail: '38 in ICU · 280 general wards', icon: 'hospital' },
  { title: 'Available Beds', value: '64', badge: '16.8% free', badgeTone: 'warning', detail: '8 ICU · 56 step-down & ward', icon: 'bed' },
  { title: 'Appointments Today', value: '246', badge: '80% checked', badgeTone: 'violet', detail: '198 confirmed · 48 pending', icon: 'calendar' },
];

export const admissionsTrend = {
  '7D': [
    { label: 'Mon', actual: 38, forecast: 42 },
    { label: 'Tue', actual: 46, forecast: 48 },
    { label: 'Wed', actual: 48, forecast: 51 },
    { label: 'Thu', actual: 57, forecast: 55 },
    { label: 'Fri', actual: 63, forecast: 61 },
    { label: 'Today', actual: 68, forecast: 70 },
  ],
  '30D': [
    { label: 'Week 1', actual: 34, forecast: 38 },
    { label: 'Week 2', actual: 43, forecast: 45 },
    { label: 'Week 3', actual: 52, forecast: 50 },
    { label: 'Week 4', actual: 68, forecast: 66 },
  ],
  '90D': [
    { label: 'Oct', actual: 31, forecast: 35 },
    { label: 'Nov', actual: 42, forecast: 44 },
    { label: 'Dec', actual: 68, forecast: 64 },
  ],
};

export const departments = [
  { name: 'Cardiology & Cardiac ICU', detail: '68 patients · 18 clinicians', load: 91, color: '#FFAB55' },
  { name: 'Emergency & Trauma', detail: '54 patients · 22 clinicians', load: 84, color: '#16D9CB' },
  { name: 'Neurology & Stroke Unit', detail: '46 patients · 14 clinicians', load: 78, color: '#16D9CB' },
  { name: 'Oncology Inpatient', detail: '62 patients · 16 clinicians', load: 72, color: '#806BFF' },
  { name: 'Orthopedics & Rehab', detail: '48 patients · 11 clinicians', load: 64, color: '#16D9CB' },
];

export const recentPatients = [
  { name: 'Elena Rostova', id: 'PT-48291 · ICU-04', department: 'Cardiac ICU', attending: 'Dr. A. Patel', status: 'Critical', time: '08:04 AM' },
  { name: 'Marcus Vance', id: 'PT-48288 · W3A-12', department: 'Neurology', attending: 'Dr. S. Chen', status: 'Elevated', time: '07:52 AM' },
  { name: 'Nadia Al-Mansoor', id: 'PT-48274 · ER-09', department: 'Trauma Bay', attending: 'Dr. K. Brooks', status: 'Stabilized', time: '07:38 AM' },
  { name: 'David Kowalski', id: 'PT-48190 · ORT-06', department: 'Orthopedics', attending: 'Dr. R. Gomez', status: 'Discharged', time: '07:15 AM' },
];

export const priorityAlerts = [
  { title: 'SpO₂ < 88% · Elena Rostova', detail: 'Cardiac ICU-04 · Telemetry triggered 3m ago', severity: 'Critical', patientId: 'PT-48291' },
  { title: 'Stat Lactate Pending > 45m', detail: 'Ward 4C · Bed 14 · Sepsis protocol active', severity: 'Warning', patientId: 'Demo alert' },
];

export const upcomingAppointments = [
  { patient: 'L. Takahashi — Echocardiogram', clinician: 'Dr. A. Patel · Cardiology Suite 2', time: '08:30 AM' },
  { patient: 'H. Okafor — Post-Op Neuro Review', clinician: 'Dr. S. Chen · Neuro Clinic B', time: '09:15 AM' },
  { patient: 'C. Morales — Oncology Infusion', clinician: 'Dr. M. Silva · Infusion Wing 1', time: '10:00 AM' },
];
