
"use client";

import Link from "next/link";
import {
  ClipboardList,
  Clock3,
  CheckCircle2,
  Users,
  ArrowUpRight,
  CalendarDays,
  Activity,
  HeartHandshake,
  AlertCircle,
} from "lucide-react";

const stats = [
  {
    title: "Total Referrals",
    value: "48",
    description: "All requests received",
    icon: ClipboardList,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Pending Requests",
    value: "08",
    description: "Awaiting your response",
    icon: Clock3,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Active Cases",
    value: "12",
    description: "Currently in progress",
    icon: Activity,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Completed Cases",
    value: "28",
    description: "Support successfully delivered",
    icon: CheckCircle2,
    color: "bg-green-50 text-green-600",
  },
];

const recentReferrals = [
  {
    id: "REF-001",
    service: "Psychological Support",
    date: "Dec 05, 2026",
    priority: "High",
    status: "Pending",
  },
  {
    id: "REF-002",
    service: "Medical Assistance",
    date: "Dec 04, 2026",
    priority: "Urgent",
    status: "Accepted",
  },
  {
    id: "REF-003",
    service: "Legal Assistance",
    date: "Dec 03, 2026",
    priority: "Normal",
    status: "Pending",
  },
  {
    id: "REF-004",
    service: "Shelter and Protection",
    date: "Dec 02, 2026",
    priority: "High",
    status: "Completed",
  },
];

const quickActions = [
  {
    title: "Referral Requests",
    description: "Review and respond to incoming referrals.",
    href: "/provider/dashboard/referrals",
    icon: ClipboardList,
  },
  {
    title: "Assigned Cases",
    description: "Manage your ongoing support cases.",
    href: "/provider/dashboard/cases",
    icon: Users,
  },
  {
    title: "Availability",
    description: "Update your service availability.",
    href: "/provider/dashboard/availability",
    icon: CalendarDays,
  },
  {
    title: "View Reports",
    description: "Check your service activity and reports.",
    href: "/provider/dashboard/reports",
    icon: Activity,
  },
];

function getStatusStyle(status: string) {
  switch (status) {
    case "Accepted":
      return "bg-blue-50 text-blue-700";
    case "Completed":
      return "bg-green-50 text-green-700";
    case "Pending":
      return "bg-amber-50 text-amber-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

function getPriorityStyle(priority: string) {
  switch (priority) {
    case "Urgent":
      return "bg-red-50 text-red-600";
    case "High":
      return "bg-orange-50 text-orange-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

export default function ProviderDashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-7">

      {/* Welcome section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#35451D] p-7 text-white sm:p-9">
        <div className="relative z-10 max-w-2xl">
          <p className="text-sm font-medium text-[#D5E4B7]">
            Provider Workspace
          </p>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Welcome back!
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#E1E8D5]">
            Thank you for being part of Tsema. Your organization
            helps survivors access the support and services they need.
          </p>

          <Link
            href="/provider/dashboard/referrals"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#35451D] transition hover:bg-[#EEF3E5]"
          >
            View Referrals
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-28 right-32 h-64 w-64 rounded-full bg-white/5" />
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#26351E]">
            Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            A summary of your organization's activity.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-[#E8EDE4] bg-white p-5 transition hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-gray-300"
                  />
                </div>

                <h3 className="mt-5 text-3xl font-bold text-[#26351E]">
                  {stat.value}
                </h3>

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

      {/* Recent referrals */}
      <section className="overflow-hidden rounded-2xl border border-[#E8EDE4] bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-[#EEF1E9] p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-[#26351E]">
              Recent Referrals
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Latest requests sent to your organization.
            </p>
          </div>

          <Link
            href="/provider/dashboard/referrals"
            className="inline-flex items-center gap-1 text-sm font-bold text-[#718D16] hover:text-[#35451D]"
          >
            View all
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-[#FAFBF8]">
              <tr className="text-xs text-gray-500">
                <th className="px-5 py-4 font-semibold">Reference</th>
                <th className="px-5 py-4 font-semibold">Service</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Priority</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#EEF1E9]">
              {recentReferrals.map((referral) => (
                <tr
                  key={referral.id}
                  className="text-sm transition hover:bg-[#FAFBF8]"
                >
                  <td className="px-5 py-4 font-semibold text-[#35451D]">
                    {referral.id}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {referral.service}
                  </td>

                  <td className="px-5 py-4 text-gray-500">
                    {referral.date}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityStyle(referral.priority)}`}>
                      {referral.priority}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(referral.status)}`}>
                      {referral.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#26351E]">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage your provider workspace.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[#E8EDE4] bg-white p-5 transition hover:border-[#B9D77A] hover:shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-[#EEF3E5] p-3 text-[#536D0D] transition group-hover:bg-[#35451D] group-hover:text-white">
                    <Icon size={21} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#35451D]">
                      {action.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      {action.description}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-gray-300 transition group-hover:text-[#718D16]"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Reminder */}
      <section className="flex items-start gap-3 rounded-2xl border border-[#E8EDE4] bg-[#F5F8F0] p-5">
        <div className="rounded-xl bg-white p-2 text-[#718D16]">
          <HeartHandshake size={21} />
        </div>

        <div>
          <h3 className="text-sm font-bold text-[#35451D]">
            Every response matters
          </h3>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            Respond to referral requests promptly and handle all
            survivor information with care and confidentiality.
          </p>
        </div>
      </section>

    </div>
  );
}
