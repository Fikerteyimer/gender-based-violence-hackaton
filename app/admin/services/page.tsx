
import Sidebar from "../../Component/Dashboard/Sidebar";
import DashboardHeader from "../../Component/Dashboard/DashboardHeader";
import ServiceManagement from "../../Component/Dashboard/ServiceManagement";

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen bg-[#F7F9F4]">
      {/* Constant admin sidebar */}
     

      {/* Main content */}
      <main className="min-w-0 flex-1">
        {/* Constant dashboard header */}
       

        <div className="p-6 lg:p-8">
          <ServiceManagement />
        </div>
      </main>
    </div>
  );
}
