
import StatsCards from "../Component/Dashboard/StatsCards";
import EmergencyAlerts from "../Component/Dashboard/EmergencyAlerts";
import RecentReports from "../Component/Dashboard/RecentReports";

export default function AdminDashboard() {
  return (
    <div className="space-y-7">

      {/* Dashboard Statistics */}
      <StatsCards />

      {/* Emergency Alerts */}
      <EmergencyAlerts />

      {/* Recent Survivor Reports */}
      <RecentReports />

    </div>
  );
}
