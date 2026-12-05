
import Sidebar from "../Component/Dashboard/Sidebar";
import DashboardHeader from "../Component/Dashboard/DashboardHeader";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#F5F9F5]">

      {/* Shared Sidebar */}
      <Sidebar />

      {/* Main Dashboard Area */}
      <div className="min-w-0 flex-1">

        {/* Shared Header */}
        <DashboardHeader />

        {/* Individual Page Content */}
        <main className="p-5 md:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
