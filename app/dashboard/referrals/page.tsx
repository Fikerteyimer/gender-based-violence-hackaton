
"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  ClipboardList,
  CalendarDays,
  MapPin,
  Clock3,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  X,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";

type Referral = {
  id: string;
  service: string;
  date: string;
  location: string;
  urgency: "Urgent" | "Normal";
  status: "Pending" | "Accepted" | "Declined";
  description: string;
};

const initialReferrals: Referral[] = [
  {
    id: "TS-1024",
    service: "Psychological Support",
    date: "Dec 05, 2026",
    location: "Addis Ababa",
    urgency: "Urgent",
    status: "Pending",
    description:
      "A survivor has requested professional psychological support and counseling. Assistance is needed as soon as possible.",
  },
  {
    id: "TS-1023",
    service: "Medical Assistance",
    date: "Dec 04, 2026",
    location: "Bole, Addis Ababa",
    urgency: "Normal",
    status: "Accepted",
    description:
      "A survivor has requested medical consultation and professional healthcare assistance.",
  },
  {
    id: "TS-1022",
    service: "Legal Assistance",
    date: "Dec 03, 2026",
    location: "Yeka, Addis Ababa",
    urgency: "Normal",
    status: "Pending",
    description:
      "A survivor needs legal information and assistance understanding available protection options.",
  },
  {
    id: "TS-1021",
    service: "Psychological Support",
    date: "Dec 02, 2026",
    location: "Addis Ababa",
    urgency: "Normal",
    status: "Declined",
    description:
      "A request for psychological support was submitted for provider review.",
  },
];

export default function ReferralsPage() {
  const [referrals, setReferrals] = useState(initialReferrals);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Referral | null>(null);

  const filteredReferrals = referrals.filter((referral) => {
    const matchesFilter =
      filter === "All" || referral.status === filter;

    const matchesSearch =
      referral.id.toLowerCase().includes(search.toLowerCase()) ||
      referral.service.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const updateStatus = (
    id: string,
    status: "Accepted" | "Declined"
  ) => {
    setReferrals((prev) =>
      prev.map((referral) =>
        referral.id === id
          ? { ...referral, status }
          : referral
      )
    );

    setSelected(null);
  };

  const pendingCount = referrals.filter(
    (r) => r.status === "Pending"
  ).length;

  const acceptedCount = referrals.filter(
    (r) => r.status === "Accepted"
  ).length;

  return (
    <div className="mx-auto max-w-6xl space-y-7">

      {/* Heading */}
      <section>
        <h1 className="text-2xl font-bold text-[#26351E]">
          Referral Requests
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Review and respond to support requests assigned to your organization.
        </p>
      </section>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Total Referrals",
            value: referrals.length,
            icon: ClipboardList,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Pending Requests",
            value: pendingCount,
            icon: Clock3,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "Accepted Requests",
            value: acceptedCount,
            icon: CheckCircle2,
            color: "bg-green-50 text-green-600",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[#E8EDE4] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={21} />
                </span>
              </div>

              <p className="mt-4 text-3xl font-bold text-[#26351E]">
                {item.value}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {item.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Search and filters */}
      <section className="rounded-2xl border border-[#E8EDE4] bg-white p-5">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by referral ID or service..."
              className="w-full rounded-xl border border-[#E8EDE4] bg-[#F9FAF7] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#718D16]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter size={17} className="text-gray-400" />

            {["All", "Pending", "Accepted", "Declined"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  filter === item
                    ? "bg-[#35451D] text-white"
                    : "bg-[#F4F6F0] text-gray-500 hover:bg-[#EAF0DE]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Referral list */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-[#26351E]">
            Received Requests
          </h2>

          <span className="text-xs text-gray-400">
            {filteredReferrals.length} requests
          </span>
        </div>

        {filteredReferrals.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DCE4D3] bg-white p-12 text-center">
            <ClipboardList
              size={35}
              className="mx-auto text-gray-300"
            />
            <h3 className="mt-4 font-bold text-[#26351E]">
              No referrals found
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              New referral requests will appear here.
            </p>
          </div>
        ) : (
          filteredReferrals.map((referral) => (
            <div
              key={referral.id}
              className="rounded-2xl border border-[#E8EDE4] bg-white p-5 transition hover:border-[#CBD8B7]"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF3E5] text-[#536D0D]">
                    <ClipboardList size={23} />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-[#26351E]">
                        {referral.service}
                      </h3>

                      {referral.urgency === "Urgent" && (
                        <span className="rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-600">
                          Urgent
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs text-gray-400">
                      Referral ID: {referral.id}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {referral.date}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {referral.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                  <span
                    className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                      referral.status === "Pending"
                        ? "bg-amber-50 text-amber-700"
                        : referral.status === "Accepted"
                        ? "bg-green-50 text-green-700"
                        : "bg-red-50 text-red-600"
                    }`}
                  >
                    {referral.status}
                  </span>

                  <button
                    onClick={() => setSelected(referral)}
                    className="flex items-center gap-1 rounded-xl border border-[#E8EDE4] px-4 py-2.5 text-xs font-bold text-[#536D0D] hover:bg-[#F7F9F4]"
                  >
                    View Details
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Privacy reminder */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#E5EBD7] bg-[#F0F5E8] p-5">
        <ShieldCheck size={21} className="shrink-0 text-[#718D16]" />

        <div>
          <h3 className="text-sm font-bold text-[#35451D]">
            Survivor Privacy
          </h3>
          <p className="mt-1 text-xs leading-5 text-[#64734D]">
            Referral information is confidential. Personal survivor
            details should only be disclosed to authorized providers
            when necessary for delivering the requested service.
          </p>
        </div>
      </div>

      {/* Details modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-[#718D16]">
                  REFERRAL DETAILS
                </p>

                <h2 className="mt-2 text-xl font-bold text-[#26351E]">
                  {selected.service}
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  {selected.id}
                </p>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 space-y-4">
              <div className="rounded-xl bg-[#F7F9F4] p-4">
                <p className="text-xs font-semibold text-gray-400">
                  REQUEST DESCRIPTION
                </p>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {selected.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#E8EDE4] p-3">
                  <CalendarDays size={17} className="text-[#718D16]" />
                  <p className="mt-2 text-[11px] text-gray-400">
                    Request Date
                  </p>
                  <p className="mt-1 text-xs font-bold">
                    {selected.date}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E8EDE4] p-3">
                  <MapPin size={17} className="text-[#718D16]" />
                  <p className="mt-2 text-[11px] text-gray-400">
                    Location
                  </p>
                  <p className="mt-1 text-xs font-bold">
                    {selected.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-[#F7F9F4] p-4">
                <span className="text-xs font-semibold text-gray-500">
                  Current Status
                </span>
                <span className="text-xs font-bold text-[#718D16]">
                  {selected.status}
                </span>
              </div>
            </div>

            {selected.status === "Pending" && (
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() =>
                    updateStatus(selected.id, "Declined")
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 py-3 text-sm font-bold text-red-500 hover:bg-red-50"
                >
                  <XCircle size={17} />
                  Decline
                </button>

                <button
                  onClick={() =>
                    updateStatus(selected.id, "Accepted")
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#35451D] py-3 text-sm font-bold text-white hover:bg-[#536D0D]"
                >
                  <CheckCircle2 size={17} />
                  Accept Referral
                </button>
              </div>
            )}

            {selected.status !== "Pending" && (
              <button
                onClick={() => setSelected(null)}
                className="mt-6 w-full rounded-xl bg-[#35451D] py-3 text-sm font-bold text-white"
              >
                Close
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
