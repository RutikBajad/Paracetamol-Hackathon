import { FileText, TriangleAlert } from 'lucide-react';

function SectionCard({ title, badge, children }) {
  return (
    <article className="flex flex-col gap-gutter-md rounded-lg border border-outline-variant bg-surface-container p-gutter-lg">
      <header className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant pb-3">
        <h2 className="font-headline text-headline-md text-on-surface">{title}</h2>
        {badge && <span className="font-label text-label-sm text-on-surface-variant">{badge}</span>}
      </header>
      {children}
    </article>
  );
}

export default function PatientHistory({ patient, details }) {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <SectionCard title="Medical History & Current Problems" badge="Synthetic demo details">
        <div>
          <h3 className="mb-2 font-label text-label-md text-primary">Current Problems (Sample Chart)</h3>
          {details?.currentProblems?.length ? (
            <div className="flex flex-col gap-gutter-sm">
              {details.currentProblems.map((problem) => (
                <div key={problem.name} className="flex items-start justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-container-low p-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-label-lg text-on-surface">{problem.name}</span>
                    <span className="font-body text-body-sm text-on-surface-variant">{problem.details}</span>
                  </div>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 font-label text-label-sm ${problem.status === 'Active' ? 'bg-warning-container text-on-warning-container' : 'bg-primary-container text-on-primary-container'}`}>
                    {problem.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="rounded-md border border-outline-variant bg-surface-container-low p-3 font-body text-body-sm text-on-surface-variant">
              No patient-specific problem details are included in this synthetic profile.
            </p>
          )}
        </div>
        <div>
          <h3 className="mb-2 font-label text-label-md text-on-surface-variant">Past Medical History</h3>
          {details?.pastMedicalHistory?.length ? (
            <ul className="flex flex-col divide-y divide-outline-variant">
              {details.pastMedicalHistory.map((entry) => (
                <li key={entry.name} className="flex flex-wrap items-center justify-between gap-gutter-sm py-2 font-body text-body-md text-on-surface-variant">
                  <span>{entry.name}</span><span className="font-body text-body-sm tabular-nums">{entry.date}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-body text-body-sm text-on-surface-variant">No medical history details are included in the demo data.</p>
          )}
        </div>
      </SectionCard>

      <SectionCard title="Medications & Allergy Profile" badge={details ? 'Demo MAR' : 'No demo MAR'}>
        {details?.allergies?.length ? (
          <div className="flex items-start justify-between gap-gutter-md rounded-md border border-error/40 bg-error-container/60 p-3">
            <div className="flex items-start gap-gutter-sm">
              <TriangleAlert size={16} className="mt-0.5 shrink-0 text-error" aria-hidden="true" />
              <div>
                <span className="font-label text-label-lg text-on-surface">Sample allergy: {details.allergies[0].name}</span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Demo reaction: {details.allergies[0].reaction} · Severity: {details.allergies[0].severity}
                </p>
              </div>
            </div>
            <span className="shrink-0 rounded-full bg-error-container px-2.5 py-1 font-label text-label-sm text-on-error-container">Sample</span>
          </div>
        ) : (
          <p className="rounded-md border border-outline-variant bg-surface-container-low p-3 font-body text-body-sm text-on-surface-variant">
            Allergy details are not included in this demo profile; this does not indicate an absence of allergies.
          </p>
        )}

        {details?.medications?.length ? (
          <div className="flex flex-col divide-y divide-outline-variant">
            {details.medications.map((medication) => (
              <div key={medication.name} className="flex items-center justify-between gap-gutter-md py-2.5">
                <div className="flex flex-col">
                  <span className="font-label text-label-lg text-on-surface">{medication.name}</span>
                  <span className="font-body text-body-sm text-on-surface-variant">{medication.details}</span>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 font-label text-label-sm ${medication.status === 'PRN' ? 'border border-outline-variant bg-surface-container-low text-on-surface-variant' : 'bg-primary-container text-on-primary-container'}`}>
                  {medication.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="font-body text-body-sm text-on-surface-variant">Medication details are not included in this demo profile.</p>
        )}
      </SectionCard>

      <SectionCard title="Previous Visits & Clinical Documents" badge={`${(details?.previousVisits?.length ?? 0) + (details?.documents?.length ?? 0)} Demo Items`}>
        <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-on-surface-variant">Previous Visits</h3>
            {details?.previousVisits?.length ? details.previousVisits.map((visit) => (
              <div key={visit.name} className="flex flex-col gap-1 rounded-md border border-outline-variant bg-surface-container-low p-3">
                <span className="font-label text-label-lg text-on-surface">{visit.name}</span>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">{visit.date} · {visit.clinician}</span>
              </div>
            )) : (
              <p className="rounded-md border border-outline-variant bg-surface-container-low p-3 font-body text-body-sm text-on-surface-variant">No prior visits are included in the demo profile.</p>
            )}
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-label text-label-md text-on-surface-variant">Recent Clinical Documents</h3>
            {details?.documents?.length ? details.documents.map((document) => (
              <div key={document.name} className="flex items-center justify-between gap-2 rounded-md border border-outline-variant bg-surface-container-low p-3">
                <div className="flex flex-col">
                  <span className="font-label text-label-lg text-on-surface">{document.name}</span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">{document.details}</span>
                </div>
                <FileText size={16} className="shrink-0 text-primary" aria-hidden="true" />
              </div>
            )) : (
              <p className="rounded-md border border-outline-variant bg-surface-container-low p-3 font-body text-body-sm text-on-surface-variant">No documents are included in the demo profile.</p>
            )}
          </div>
        </div>
        <p className="font-body text-body-sm text-on-surface-variant">
          Directory sample record: {patient.id} · {patient.admissionDate}
        </p>
      </SectionCard>
    </div>
  );
}
