const corePatients = [
  { id: 'PT-48291', name: 'Elena Rostova', age: 64, gender: 'Female', department: 'Cardiac ICU', doctor: 'Dr. A. Patel', admissionDate: 'Dec 26, 2026', daysAgo: 1, location: 'Wing A · Bed ICU-04', status: 'Critical', avatarTone: 'error' },
  { id: 'PT-48288', name: 'Marcus Vance', age: 51, gender: 'Male', department: 'Neurology', doctor: 'Dr. S. Chen', admissionDate: 'Dec 25, 2026', daysAgo: 2, location: 'Wing B · Ward 3A-12', status: 'Under Observation', avatarTone: 'warning' },
  { id: 'PT-48274', name: 'Nadia Al-Mansoor', age: 38, gender: 'Female', department: 'Trauma Bay', doctor: 'Dr. K. Brooks', admissionDate: 'Dec 24, 2026', daysAgo: 3, location: 'Wing C · Bay ER-09', status: 'Admitted', avatarTone: 'primary' },
  { id: 'PT-48261', name: 'Liam Takahashi', age: 44, gender: 'Male', department: 'Oncology', doctor: 'Dr. M. Silva', admissionDate: 'Dec 23, 2026', daysAgo: 4, location: 'Outpatient Clinic · Suite 4', status: 'Outpatient', avatarTone: 'violet' },
  { id: 'PT-48190', name: 'David Kowalski', age: 57, gender: 'Male', department: 'Orthopedics', doctor: 'Dr. R. Gomez', admissionDate: 'Dec 21, 2026', daysAgo: 6, location: 'Wing D · ORT-06', status: 'Discharged', avatarTone: 'success' },
  { id: 'PT-48175', name: 'Chloe Bennett', age: 29, gender: 'Female', department: 'General Medicine', doctor: 'Dr. H. Osei', admissionDate: 'Dec 19, 2026', daysAgo: 8, location: 'Wing E · Ward 2B-08', status: 'Admitted', avatarTone: 'primary' },
  { id: 'PT-48162', name: 'Alex Rivera', age: 41, gender: 'Non-binary', department: 'Cardiac ICU', doctor: 'Dr. A. Patel', admissionDate: 'Dec 15, 2026', daysAgo: 12, location: 'Wing A · Step-Down 07', status: 'Under Observation', avatarTone: 'warning' },
  { id: 'PT-48149', name: 'Fatima Zahra', age: 35, gender: 'Female', department: 'Neurology', doctor: 'Dr. Samuel Chen', admissionDate: 'Dec 09, 2026', daysAgo: 18, location: 'Neuro Clinic · Room 2B', status: 'Outpatient', avatarTone: 'violet' },
];

const additionalPatients = [
  ['PT-48138', 'Omar Haddad', 47, 'Male', 'General Medicine', 'Dr. H. Osei', 'Dec 07, 2026', 20, 'Wing E · Ward 2A-03', 'Admitted', 'primary'],
  ['PT-48126', 'Priya Nair', 32, 'Female', 'Oncology', 'Dr. M. Silva', 'Dec 05, 2026', 22, 'Outpatient Clinic · Suite 2', 'Outpatient', 'violet'],
  ['PT-48114', 'Samuel Okafor', 69, 'Male', 'Cardiac ICU', 'Dr. A. Patel', 'Dec 03, 2026', 24, 'Wing A · ICU-02', 'Critical', 'error'],
  ['PT-48103', 'Isabel Costa', 53, 'Female', 'Trauma Bay', 'Dr. K. Brooks', 'Nov 30, 2026', 27, 'Wing C · Bay ER-04', 'Admitted', 'primary'],
  ['PT-48092', 'Noah Williams', 26, 'Male', 'Orthopedics', 'Dr. R. Gomez', 'Nov 28, 2026', 29, 'Wing D · ORT-11', 'Discharged', 'success'],
  ['PT-48081', 'Mei Chen', 42, 'Female', 'Neurology', 'Dr. S. Chen', 'Nov 25, 2026', 32, 'Wing B · Ward 3B-05', 'Under Observation', 'warning'],
  ['PT-48070', 'Avery Brooks', 36, 'Non-binary', 'General Medicine', 'Dr. H. Osei', 'Nov 22, 2026', 35, 'Wing E · Ward 1A-09', 'Admitted', 'primary'],
  ['PT-48059', 'Sofia Martinez', 58, 'Female', 'Oncology', 'Dr. M. Silva', 'Nov 19, 2026', 38, 'Outpatient Clinic · Suite 1', 'Outpatient', 'violet'],
  ['PT-48048', 'Ethan Park', 61, 'Male', 'Cardiac ICU', 'Dr. A. Patel', 'Nov 16, 2026', 41, 'Wing A · Step-Down 02', 'Under Observation', 'warning'],
  ['PT-48037', 'Amina Yusuf', 23, 'Female', 'Trauma Bay', 'Dr. K. Brooks', 'Nov 13, 2026', 44, 'Wing C · Bay ER-12', 'Admitted', 'primary'],
  ['PT-48026', 'Lucas Meyer', 49, 'Male', 'Orthopedics', 'Dr. R. Gomez', 'Nov 10, 2026', 47, 'Wing D · ORT-03', 'Discharged', 'success'],
  ['PT-48015', 'Grace Kim', 71, 'Female', 'General Medicine', 'Dr. H. Osei', 'Nov 07, 2026', 50, 'Wing E · Ward 2C-01', 'Critical', 'error'],
  ['PT-48004', 'Ravi Shah', 39, 'Male', 'Neurology', 'Dr. Samuel Chen', 'Nov 04, 2026', 53, 'Neuro Clinic · Room 3A', 'Outpatient', 'violet'],
  ['PT-47993', 'Emma Wilson', 33, 'Female', 'Oncology', 'Dr. M. Silva', 'Nov 01, 2026', 56, 'Wing F · Ward 5A-08', 'Admitted', 'primary'],
  ['PT-47982', 'Jordan Lee', 45, 'Non-binary', 'Cardiac ICU', 'Dr. A. Patel', 'Oct 29, 2026', 59, 'Wing A · Step-Down 04', 'Under Observation', 'warning'],
  ['PT-47971', 'Maya Thompson', 55, 'Female', 'Trauma Bay', 'Dr. K. Brooks', 'Oct 26, 2026', 62, 'Outpatient Clinic · Suite 5', 'Outpatient', 'violet'],
];

export const patients = [
  ...corePatients,
  ...additionalPatients.map(([id, name, age, gender, department, doctor, admissionDate, daysAgo, location, status, avatarTone]) => ({
    id,
    name,
    age,
    gender,
    department,
    doctor,
    admissionDate,
    daysAgo,
    location,
    status,
    avatarTone,
  })),
];

export const patientStatistics = [
  { label: 'Total Patients', value: '1,482', badge: '+4.2%', detail: 'Active directory records', icon: 'patients', tone: 'primary', badgeTone: 'success' },
  { label: 'Currently Admitted', value: '318', badge: '83.2% beds', detail: 'Across 6 inpatient wings', icon: 'hospital', tone: 'primary', badgeTone: 'primary' },
  { label: 'Outpatients', value: '1,164', badge: '48 today', detail: 'Scheduled clinic visits', icon: 'outpatient', tone: 'violet', badgeTone: 'violet' },
  { label: 'Critical Patients', value: '14', badge: 'ICU Watch', detail: 'Continuous telemetry active', icon: 'critical', tone: 'error', badgeTone: 'error' },
];

export const patientDepartments = [
  'Cardiac ICU',
  'Neurology',
  'Trauma Bay',
  'Oncology',
  'Orthopedics',
  'General Medicine',
];

export const patientStatuses = [
  'Admitted',
  'Critical',
  'Under Observation',
  'Outpatient',
  'Discharged',
];

export const patientGenders = ['Female', 'Male', 'Non-binary'];
