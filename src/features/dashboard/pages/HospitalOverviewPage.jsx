import WelcomeSection from '../components/WelcomeSection';
import MetricGrid from '../components/MetricGrid';
import AdmissionTrendChart from '../components/AdmissionTrendChart';
import CopilotOverview from '../components/CopilotOverview';
import DepartmentActivity from '../components/DepartmentActivity';
import BedOccupancyChart from '../components/BedOccupancyChart';
import RecentPatientActivity from '../components/RecentPatientActivity';
import PriorityAlerts from '../components/PriorityAlerts';
import UpcomingAppointments from '../components/UpcomingAppointments';
import CampusDigitalTwin from '../components/CampusDigitalTwin';
import { admissionsTrend, departments, overviewMetrics, priorityAlerts, recentPatients, upcomingAppointments } from '../data/overview';
import '../styles/spatial-dashboard.css';

export default function HospitalOverviewPage() {
  return (
    <div className="spatial-dashboard flex flex-col gap-gutter-lg">
      <WelcomeSection departments={departments} />
      <MetricGrid metrics={overviewMetrics} />
      <section className="spatial-focus-grid grid grid-cols-1 items-stretch gap-gutter-lg xl:grid-cols-12" aria-label="Hospital digital twin and capacity">
        <div className="min-w-0 xl:col-span-8">
          <CampusDigitalTwin />
        </div>
        <div className="spatial-focus-aside flex min-w-0 flex-col gap-gutter-lg xl:col-span-4">
          <BedOccupancyChart />
          <CopilotOverview />
        </div>
      </section>
      <section className="grid grid-cols-1 items-stretch gap-gutter-lg xl:grid-cols-12" aria-label="Clinical analytics">
        <AdmissionTrendChart datasets={admissionsTrend} />
        <DepartmentActivity departments={departments} />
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
