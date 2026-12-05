
import {
  Siren,
  MapPin,
  Clock,
  ArrowUpRight,
  AlertTriangle,
} from "lucide-react";

const emergencies = [
  {
    id: "TSM-001",
    type: "Physical Violence",
    location: "Location shared",
    time: "5 minutes ago",
    priority: "Critical",
  },
  {
    id: "TSM-002",
    type: "Domestic Violence",
    location: "Location shared",
    time: "18 minutes ago",
    priority: "High",
  },
  {
    id: "TSM-003",
    type: "Threats and Harassment",
    location: "Location unavailable",
    time: "32 minutes ago",
    priority: "High",
  },
];

export default function EmergencyAlerts() {
  return (
    <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <Siren size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Emergency Alerts
            </h2>
            <p className="text-xs text-gray-500">
              Ongoing incidents requiring attention
            </p>
          </div>
        </div>

        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
          {emergencies.length} Active
        </span>
      </div>

      {/* Emergency List */}
      <div className="space-y-3">
        {emergencies.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-xl border border-[#F0E9E9] p-4 transition hover:bg-[#FFF9F9] sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <div className="mt-1 text-red-500">
                <AlertTriangle size={19} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-[#26351E]">
                    {item.type}
                  </h3>

                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                      item.priority === "Critical"
                        ? "bg-red-100 text-red-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {item.priority}
                  </span>
                </div>

                <p className="mt-1 text-xs text-gray-400">
                  Report ID: {item.id}
                </p>

                <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <MapPin size={13} />
                    {item.location}
                  </span>

                  <span className="flex items-center gap-1">
                    <Clock size={13} />
                    {item.time}
                  </span>
                </div>
              </div>
            </div>

            <button className="flex items-center justify-center gap-2 self-start rounded-lg bg-[#F5F8F1] px-3 py-2 text-xs font-semibold text-[#536D0D] transition hover:bg-[#E8EFD9] sm:self-center">
              View Report
              <ArrowUpRight size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E8EDE4] py-3 text-sm font-semibold text-[#536D0D] transition hover:bg-[#F5F8F1]">
        View All Emergency Reports
        <ArrowUpRight size={16} />
      </button>

    </section>
  );
}
