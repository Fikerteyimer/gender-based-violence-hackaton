
import {
  Brain,
  Scale,
  HeartPulse,
  ArrowUpRight,
} from "lucide-react";

const departments = [
  {
    name: "Psychological Support",
    description: "Counseling and emotional support",
    icon: Brain,
    total: 42,
    pending: 12,
    resolved: 30,
    color: "bg-purple-50 text-purple-600",
    progress: "71%",
  },
  {
    name: "Legal Assistance",
    description: "Legal guidance and protection",
    icon: Scale,
    total: 35,
    pending: 10,
    resolved: 25,
    color: "bg-blue-50 text-blue-600",
    progress: "71%",
  },
  {
    name: "Medical Support",
    description: "Healthcare and medical referrals",
    icon: HeartPulse,
    total: 56,
    pending: 16,
    resolved: 40,
    color: "bg-rose-50 text-rose-600",
    progress: "71%",
  },
];

export default function DepartmentOverview() {
  return (
    <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6">

      {/* Header */}
      <div className="mb-6">
        <h2 className="font-bold text-[#26351E]">
          Department Overview
        </h2>
        <p className="mt-1 text-xs text-gray-500">
          Monitor support requests across departments
        </p>
      </div>

      {/* Departments */}
      <div className="grid gap-4 md:grid-cols-3">
        {departments.map((department) => (
          <div
            key={department.name}
            className="rounded-xl border border-[#E8EDE4] p-4 transition hover:shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${department.color}`}
              >
                <department.icon size={22} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#26351E]">
                  {department.name}
                </h3>
                <p className="mt-1 text-[11px] text-gray-400">
                  {department.description}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs text-gray-500">
                Total assigned cases
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#26351E]">
                {department.total}
              </h2>
            </div>

            <div className="mt-4 flex justify-between text-xs">
              <span className="text-amber-600">
                {department.pending} Pending
              </span>
              <span className="text-green-600">
                {department.resolved} Resolved
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-[#718D16]"
                style={{ width: department.progress }}
              />
            </div>

            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F5F8F1] py-2.5 text-xs font-semibold text-[#536D0D] transition hover:bg-[#E8EFD9]">
              View Department
              <ArrowUpRight size={14} />
            </button>
          </div>
        ))}
      </div>

    </section>
  );
}
