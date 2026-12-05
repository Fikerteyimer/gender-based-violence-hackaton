
import {
  FileText,
  Siren,
  Clock,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Reports",
    value: "248",
    description: "All submitted reports",
    icon: FileText,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Emergency Reports",
    value: "18",
    description: "Require urgent attention",
    icon: Siren,
    color: "bg-red-50 text-red-600",
  },
  {
    title: "Pending Cases",
    value: "64",
    description: "Awaiting review",
    icon: Clock,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Resolved Cases",
    value: "166",
    description: "Successfully completed",
    icon: CheckCircle2,
    color: "bg-green-50 text-green-600",
  },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-2xl border border-[#E8EDE4] bg-white p-5 transition hover:shadow-md"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">
                {stat.title}
              </p>

              <h2 className="mt-3 text-3xl font-bold text-[#26351E]">
                {stat.value}
              </h2>
            </div>

            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
            >
              <stat.icon size={22} />
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2">
            <TrendingUp size={15} className="text-[#718D16]" />
            <p className="text-xs text-gray-500">
              {stat.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
