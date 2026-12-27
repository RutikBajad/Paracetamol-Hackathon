import WelcomeSection from '../components/dashboard/WelcomeSection';
import MetricGrid from '../components/dashboard/MetricGrid';
import AdmissionTrendChart from '../components/dashboard/AdmissionTrendChart';
import CopilotOverview from '../components/dashboard/CopilotOverview';
import DepartmentActivity from '../components/dashboard/DepartmentActivity';
import BedOccupancyChart from '../components/dashboard/BedOccupancyChart';
import RecentPatientActivity from '../components/dashboard/RecentPatientActivity';
import PriorityAlerts from '../components/dashboard/PriorityAlerts';
import UpcomingAppointments from '../components/dashboard/UpcomingAppointments';
import { admissionsTrend, departments, overviewMetrics, priorityAlerts, recentPatients, upcomingAppointments } from '../data/overview';

export default function HospitalOverview() {
  return (
    <div className="flex flex-col gap-gutter-lg">
      <WelcomeSection departments={departments} />
      <MetricGrid metrics={overviewMetrics} />
      <section className="grid grid-cols-1 items-stretch gap-gutter-lg xl:grid-cols-12">
        <AdmissionTrendChart datasets={admissionsTrend} />
        <CopilotOverview />
      </section>
      <section className="grid grid-cols-1 items-stretch gap-gutter-lg xl:grid-cols-12">
        <DepartmentActivity departments={departments} />
        <BedOccupancyChart />
      </section>
      <section className="grid grid-cols-1 items-start gap-gutter-lg xl:grid-cols-12">
        <RecentPatientActivity patients={recentPatients} />
        <div className="flex flex-col gap-gutter-lg xl:col-span-5">
          <PriorityAlerts alerts={priorityAlerts} />
          <UpcomingAppointments appointments={upcomingAppointments} />
        </div>
      </section>
    </div>
  );
}
