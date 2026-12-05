
"use client";

import {
  useState,
} from "react";
import {
  FileText,
  Download,
  ClipboardList,
  CheckCircle2,
  Clock3,
  XCircle,
  TrendingUp,
  CalendarDays,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const monthlyData = [
  { month: "Jul", referrals: 12, completed: 8 },
  { month: "Aug", referrals: 18, completed: 13 },
  { month: "Sep", referrals: 15, completed: 11 },
  { month: "Oct", referrals: 23, completed: 17 },
  { month: "Nov", referrals: 28, completed: 22 },
  { month: "Dec", referrals: 20, completed: 15 },
];

const services = [
  { name: "Medical Assistance", count: 35, percentage: 70 },
  { name: "Psychological Support", count: 25, percentage: 50 },
  { name: "Legal Assistance", count: 18, percentage: 36 },
  { name: "Shelter and Protection", count: 12, percentage: 24 },
];

export default function ProviderReportsPage() {
  const [period, setPeriod] = useState("This Year");

  const stats = [
    {
      title: "Total Referrals",
      value: "116",
      description: "Requests received",
      icon: ClipboardList,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Accepted",
      value: "94",
      description: "Successfully accepted",
      icon: CheckCircle2,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Pending",
      value: "14",
      description: "Awaiting response",
      icon: Clock3,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Declined",
      value: "8",
      description: "Requests declined",
      icon: XCircle,
      color: "bg-red-50 text-red-500",
    },
  ];

  const handleDownload = () => {
    const rows = [
      ["TSEMA PROVIDER REPORT"],
      ["Reporting Period", period],
      [],
      ["Metric", "Value"],
      ["Total Referrals", "116"],
      ["Accepted Referrals", "94"],
      ["Pending Referrals", "14"],
      ["Declined Referrals", "8"],
      ["Completed Cases", "76"],
      [],
      ["Service Category", "Referrals"],
      ...services.map((service) => [
        service.name,
        String(service.count),
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => {
            const escaped = String(value ?? "").replace(/"/g, '""');
            return `"${escaped}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "tsema-provider-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-7">

      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#26351E]">
            Reports & Analytics
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor your organization's service activity and impact.
          </p>
        </div>

        <button
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#35451D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#536D0D]"
        >
          <Download size={17} />
          Download Report
        </button>
      </section>

      {/* Reporting period */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E8EDE4] bg-white p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#EEF3E5] p-3 text-[#536D0D]">
            <CalendarDays size={21} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-[#26351E]">
              Reporting Period
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Choose the period you want to review.
            </p>
          </div>
        </div>

        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="rounded-xl border border-[#E8EDE4] bg-[#F7F9F4] px-4 py-3 text-sm font-semibold text-[#35451D] outline-none"
        >
          <option>This Month</option>
          <option>Last Month</option>
          <option>Last 3 Months</option>
          <option>This Year</option>
        </select>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="font-bold text-[#26351E]">
            Referral Statistics
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            Summary of your incoming referrals.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-[#E8EDE4] bg-white p-5"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={21} />
                  </div>

                  <TrendingUp
                    size={17}
                    className="text-gray-300"
                  />
                </div>

                <p className="mt-5 text-3xl font-bold text-[#26351E]">
                  {stat.value}
                </p>

                <p className="mt-1 text-sm font-semibold text-[#35451D]">
                  {stat.title}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Monthly activity chart */}
      <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-[#26351E]">
              Monthly Service Activity
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Referrals received compared with completed cases.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 text-xs">
            <span className="flex items-center gap-2 text-gray-500">
              <span className="h-2.5 w-2.5 rounded-full bg-[#35451D]" />
              Referrals
            </span>

            <span className="flex items-center gap-2 text-gray-500">
              <span className="h-2.5 w-2.5 rounded-full bg-[#B9D77A]" />
              Completed
            </span>
          </div>
        </div>

        <div className="mt-8 flex h-64 items-end justify-around gap-3 border-b border-l border-[#E8EDE4] px-3">
          {monthlyData.map((item) => (
            <div
              key={item.month}
              className="flex h-full flex-1 flex-col justify-end"
            >
              <div className="flex h-full items-end justify-center gap-1.5">
                <div
                  title={`${item.referrals} referrals`}
                  style={{
                    height: `${(item.referrals / 30) * 100}%`,
                  }}
                  className="w-3/12 max-w-7 rounded-t-md bg-[#35451D] sm:w-5"
                />

                <div
                  title={`${item.completed} completed`}
                  style={{
                    height: `${(item.completed / 30) * 100}%`,
                  }}
                  className="w-3/12 max-w-7 rounded-t-md bg-[#B9D77A] sm:w-5"
                />
              </div>

              <p className="mt-3 text-center text-[11px] text-gray-400">
                {item.month}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Service categories */}
      <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#EEF3E5] p-3 text-[#536D0D]">
            <BarChart3 size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Services by Category
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Distribution of referrals across your services.
            </p>
          </div>
        </div>

        <div className="mt-7 space-y-6">
          {services.map((service) => (
            <div key={service.name}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#35451D]">
                  {service.name}
                </p>

                <p className="text-xs font-bold text-gray-500">
                  {service.count} referrals
                </p>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-[#F0F2EC]">
                <div
                  style={{
                    width: `${service.percentage}%`,
                  }}
                  className="h-full rounded-full bg-[#718D16]"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Completed cases */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DCE8C9] bg-[#F0F5E8] p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#718D16]">
            Service Impact
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#35451D]">
            76
          </h2>

          <p className="mt-1 text-sm text-[#64734D]">
            Completed cases recorded
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white p-3 text-[#718D16]">
            <CheckCircle2 size={25} />
          </div>

          <p className="max-w-[180px] text-xs leading-5 text-[#64734D]">
            Every completed case represents a support service delivered.
          </p>
        </div>
      </section>

      {/* Privacy */}
      <section className="flex items-start gap-3 rounded-2xl border border-[#E8EDE4] bg-white p-5">
        <ShieldCheck size={21} className="shrink-0 text-[#718D16]" />

        <div>
          <h3 className="text-sm font-bold text-[#26351E]">
            Confidential Reporting
          </h3>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            Reports contain aggregated service statistics only.
            Survivor names, contact details, and incident descriptions
            are excluded from downloadable reports.
          </p>
        </div>
      </section>

    </div>
  );
}
