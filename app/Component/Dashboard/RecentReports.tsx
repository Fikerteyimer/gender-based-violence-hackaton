
import {
  ArrowUpRight,
  FileText,
  Clock,
} from "lucide-react";

const reports = [
  {
    id: "TSM-004",
    type: "Physical Violence",
    date: "Dec 05, 2026",
    department: "Medical",
    status: "In Progress",
  },
  {
    id: "TSM-005",
    type: "Emotional Abuse",
    date: "Dec 04, 2026",
    department: "Psychological",
    status: "Pending",
  },
  {
    id: "TSM-006",
    type: "Harassment",
    date: "Dec 04, 2026",
    department: "Legal",
    status: "Resolved",
  },
  {
    id: "TSM-007",
    type: "Domestic Violence",
    date: "Dec 03, 2026",
    department: "Medical",
    status: "In Progress",
  },
];

const statusStyles: Record<string, string> = {
  "In Progress": "bg-blue-50 text-blue-600",
  Pending: "bg-amber-50 text-amber-600",
  Resolved: "bg-green-50 text-green-600",
};

export default function RecentReports() {
  return (
    <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6">

      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F4E8] text-[#718D16]">
            <FileText size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Recent Reports
            </h2>
            <p className="text-xs text-gray-500">
              Latest submitted incidents
            </p>
          </div>
        </div>

        <button className="flex items-center gap-1 text-sm font-semibold text-[#718D16] hover:text-[#536D0D]">
          View All
          <ArrowUpRight size={16} />
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead>
            <tr className="border-b border-[#E8EDE4] text-xs text-gray-400">
              <th className="pb-4 font-medium">Report ID</th>
              <th className="pb-4 font-medium">Incident Type</th>
              <th className="pb-4 font-medium">Date</th>
              <th className="pb-4 font-medium">Department</th>
              <th className="pb-4 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((report) => (
              <tr
                key={report.id}
                className="border-b border-[#F1F3EF] last:border-0 hover:bg-[#FAFBF8]"
              >
                <td className="py-4 text-sm font-semibold text-[#536D0D]">
                  {report.id}
                </td>

                <td className="py-4 text-sm text-[#26351E]">
                  {report.type}
                </td>

                <td className="py-4 text-xs text-gray-500">
                  {report.date}
                </td>

                <td className="py-4 text-sm text-gray-600">
                  {report.department}
                </td>

                <td className="py-4">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${statusStyles[report.status]}`}
                  >
                    {report.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </section>
  );
}
