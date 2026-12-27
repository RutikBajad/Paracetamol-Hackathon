import { useMemo, useState } from 'react';
import { Download, Plus } from 'lucide-react';
import PatientFilters from '../components/patient/PatientFilters';
import PatientStats from '../components/patient/PatientStats';
import PatientTable from '../components/patient/PatientTable';
import {
  patientDepartments,
  patientGenders,
  patients as samplePatients,
  patientStatistics,
  patientStatuses,
} from '../data/patients';

const initialFilters = {
  query: '',
  department: 'all',
  status: 'all',
  gender: 'all',
  dateRange: '30d',
};

export default function PatientDirectory() {
  const [filters, setFilters] = useState(initialFilters);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const filteredPatients = useMemo(() => {
    const query = filters.query.trim().toLocaleLowerCase();
    return samplePatients.filter((patient) => {
      const matchesQuery =
        !query ||
        patient.name.toLocaleLowerCase().includes(query) ||
        patient.id.toLocaleLowerCase().includes(query);
      const matchesDepartment = filters.department === 'all' || patient.department === filters.department;
      const matchesStatus = filters.status === 'all' || patient.status === filters.status;
      const matchesGender = filters.gender === 'all' || patient.gender === filters.gender;
      const maxDays = filters.dateRange === 'all' ? Infinity : Number(filters.dateRange.replace('d', ''));
      const matchesDate = patient.daysAgo <= maxDays;
      return matchesQuery && matchesDepartment && matchesStatus && matchesGender && matchesDate;
    });
  }, [filters]);

  const pageCount = Math.max(1, Math.ceil(filteredPatients.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const pagePatients = filteredPatients.slice((safePage - 1) * pageSize, safePage * pageSize);

  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  };

  const resetFilters = () => {
    setFilters(initialFilters);
    setPage(1);
  };

  const changePageSize = (nextSize) => {
    setPageSize(nextSize);
    setPage(1);
  };

  return (
    <div className="flex flex-col gap-gutter-lg">
      <section className="flex flex-wrap items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-on-surface">Patient Directory</h1>
          <p className="font-body text-body-md text-on-surface-variant">Manage and access hospital patient records.</p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md">
          <button type="button" className="inline-flex items-center justify-center gap-gutter-sm rounded border border-outline-variant bg-surface-container-high px-4 py-2 font-label text-label-lg text-on-surface transition-colors hover:border-primary/60">
            <Download size={15} aria-hidden="true" /> Export Records
          </button>
          <button type="button" className="inline-flex items-center justify-center gap-gutter-sm rounded bg-primary px-4 py-2 font-label text-label-lg text-on-primary transition-opacity hover:opacity-90">
            <Plus size={15} aria-hidden="true" /> Add Patient
          </button>
        </div>
      </section>

      <PatientStats statistics={patientStatistics} />

      <PatientFilters
        filters={filters}
        options={{
          departments: patientDepartments,
          statuses: patientStatuses,
          genders: patientGenders,
        }}
        onChange={updateFilter}
        onReset={resetFilters}
      />

      <PatientTable
        patients={pagePatients}
        page={safePage}
        pageCount={pageCount}
        pageSize={pageSize}
        total={filteredPatients.length}
        onPageChange={setPage}
        onPageSizeChange={changePageSize}
        onReset={resetFilters}
      />
    </div>
  );
}
