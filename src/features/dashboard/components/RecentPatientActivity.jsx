import { Link } from 'react-router-dom';

const statusStyles = {
  Critical: 'bg-error-container text-on-error-container',
  Elevated: 'bg-warning-container text-on-warning-container',
  Stabilized: 'bg-primary-container text-on-primary-container',
  Discharged: 'bg-success-container text-on-success-container',
};

export default function RecentPatientActivity({ patients }) {
  return (
    <article className="spatial-panel flex flex-col overflow-hidden rounded-lg border border-outline-variant bg-surface-container xl:col-span-7">
      <header className="flex items-center justify-between gap-gutter-sm border-b border-outline-variant p-gutter-lg">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">Recent Patient Activity</h2>
          <p className="font-body text-body-sm text-on-surface-variant">Latest admissions, ICU transfers, and discharges</p>
        </div>
        <Link to="/patients" className="font-label text-label-md text-primary hover:underline">View all</Link>
      </header>
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[700px] border-collapse text-left">
          <thead>
            <tr className="border-b border-outline-variant bg-surface-container-low">
              {['Patient', 'Department', 'Attending', 'Status', 'Time'].map((heading, index) => (
                <th key={heading} scope="col" className={`px-4 py-3 font-label text-label-md text-on-surface-variant ${index === 4 ? 'text-right' : ''}`}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {patients.map((patient) => (
              <tr key={patient.id} className="transition-colors hover:bg-surface-container-high">
                <td className="px-4 py-3.5"><div className="flex flex-col"><span className="font-label text-label-lg text-on-surface">{patient.name}</span><span className="font-body text-body-sm text-on-surface-variant tabular-nums">{patient.id}</span></div></td>
                <td className="px-4 py-3.5 font-body text-body-md text-on-surface-variant">{patient.department}</td>
                <td className="px-4 py-3.5 font-body text-body-md text-on-surface-variant">{patient.attending}</td>
                <td className="px-4 py-3.5"><span className={`rounded-full px-2.5 py-1 font-label text-label-sm ${statusStyles[patient.status]}`}>{patient.status}</span></td>
                <td className="px-4 py-3.5 text-right font-body text-body-sm text-on-surface-variant tabular-nums">{patient.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
