import { UserRoundSearch } from 'lucide-react';
import PatientPagination from './PatientPagination';
import PatientTableRow from './PatientTableRow';

export default function PatientTable({
  patients,
  page,
  pageCount,
  pageSize,
  total,
  onPageChange,
  onPageSizeChange,
  onReset,
}) {
  return (
    <section aria-label="Patient records" className="flex flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface-container">
      {total > 0 ? (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1100px] border-collapse text-left">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low">
                {['Patient', 'Patient ID', 'Age / Gender', 'Department', 'Assigned Doctor', 'Admission Date', 'Status', 'Actions'].map((heading) => (
                  <th key={heading} scope="col" className={`whitespace-nowrap px-4 py-3.5 font-label text-label-md text-on-surface-variant ${heading === 'Actions' ? 'text-right' : ''}`}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {patients.map((patient) => <PatientTableRow key={patient.id} patient={patient} />)}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-gutter-md border-b border-outline-variant px-6 py-14 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low">
            <UserRoundSearch size={22} className="text-on-surface-variant" aria-hidden="true" />
          </div>
          <div className="max-w-md">
            <h2 className="font-headline text-headline-md text-on-surface">No matching patient records</h2>
            <p className="mt-gutter-xs font-body text-body-md text-on-surface-variant">
              No sample patients match your current search or filters. Adjust the criteria or reset the directory.
            </p>
          </div>
          <button type="button" onClick={onReset} className="rounded border border-primary/30 bg-primary-container px-4 py-2 font-label text-label-lg text-on-primary-container hover:opacity-90">
            Clear all filters
          </button>
        </div>
      )}
      <PatientPagination
        page={page}
        pageCount={pageCount}
        pageSize={pageSize}
        total={total}
        onPageChange={onPageChange}
        onPageSizeChange={onPageSizeChange}
      />
    </section>
  );
}
