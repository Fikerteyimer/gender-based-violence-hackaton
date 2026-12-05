
import Sidebar from "../Component/Dashboard/Sidebar";
import DashboardHeader from "../Component/Dashboard/DashboardHeader";
import StatsCards from "../Component/Dashboard/StatsCards";
import EmergencyAlerts from "../Component/Dashboard/EmergencyAlerts";
import RecentReports from "../Component/Dashboard/RecentReports";
import DepartmentOverview from "../Component/Dashboard/DepartmentOverview";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-[#F7F9F4]">


      <main className="min-w-0 flex-1">
       

        <div className="space-y-7 p-6 lg:p-8">

          <StatsCards />

          <EmergencyAlerts />

          <RecentReports />

          <DepartmentOverview />

        </div>
      </main>

    </div>
  );
}
