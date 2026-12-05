
import Sidebar from "../Component/Dashboard/Sidebar";
import DashboardHeader from "../Component/Dashboard/DashboardHeader";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#F5F9F5]">

      {/* Fixed Admin Sidebar */}
      <Sidebar />

      {/* Main Dashboard */}
      <div className="flex min-w-0 flex-1 flex-col">

        {/* Shared Dashboard Header */}
        <DashboardHeader />

        {/* Individual Admin Pages */}
        <main className="flex-1 p-5 md:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
