
"use client";

import { useState } from "react";
import {
  BriefcaseMedical,
  Search,
  Filter,
  CalendarDays,
  MapPin,
  Clock3,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  X,
  FileText,
  Save,
  ShieldCheck,
} from "lucide-react";

type CaseStatus = "In Progress" | "On Hold" | "Completed";

type CaseItem = {
  id: string;
  service: string;
  date: string;
  location: string;
  status: CaseStatus;
  notes: string;
};

const initialCases: CaseItem[] = [
  {
    id: "TS-1023",
    service: "Medical Assistance",
    date: "Dec 04, 2026",
    location: "Bole, Addis Ababa",
    status: "In Progress",
    notes: "",
  },
  {
    id: "TS-1018",
    service: "Psychological Support",
    date: "Nov 28, 2026",
    location: "Addis Ababa",
    status: "In Progress",
    notes: "",
  },
  {
    id: "TS-1015",
    service: "Legal Assistance",
    date: "Nov 24, 2026",
    location: "Yeka, Addis Ababa",
    status: "On Hold",
    notes: "",
  },
  {
    id: "TS-1010",
    service: "Medical Assistance",
    date: "Nov 18, 2026",
    location: "Addis Ababa",
    status: "Completed",
    notes: "",
  },
];

export default function AssignedCasesPage() {
  const [cases, setCases] = useState(initialCases);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<CaseItem | null>(null);
  const [notes, setNotes] = useState("");

  const filteredCases = cases.filter((item) => {
    const matchesFilter =
      filter === "All" || item.status === filter;

    const matchesSearch =
      item.id.toLowerCase().includes(search.toLowerCase()) ||
      item.service.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const updateCase = (
    id: string,
    updates: Partial<CaseItem>
  ) => {
    setCases((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
  };

  const openCase = (item: CaseItem) => {
    setSelected(item);
    setNotes(item.notes);
  };

  const saveCase = () => {
    if (!selected) return;

    updateCase(selected.id, { notes });
    setSelected(null);
  };

  const count = (status: string) =>
    cases.filter((item) => item.status === status).length;

  const statusStyle = (status: CaseStatus) => {
    switch (status) {
      case "In Progress":
        return "bg-blue-50 text-blue-700";
      case "On Hold":
        return "bg-amber-50 text-amber-700";
      case "Completed":
        return "bg-green-50 text-green-700";
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-7">

      {/* Heading */}
      <section>
        <h1 className="text-2xl font-bold text-[#26351E]">
          Assigned Cases
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage accepted referrals and track the progress of your services.
        </p>
      </section>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Cases",
            value: cases.length,
            icon: BriefcaseMedical,
            color: "bg-purple-50 text-purple-600",
          },
          {
            label: "In Progress",
            value: count("In Progress"),
            icon: Clock3,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "On Hold",
            value: count("On Hold"),
            icon: AlertCircle,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "Completed",
            value: count("Completed"),
            icon: CheckCircle2,
            color: "bg-green-50 text-green-600",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E8EDE4] bg-white p-5"
            >
              <div className={`w-fit rounded-xl p-3 ${stat.color}`}>
                <Icon size={21} />
              </div>

              <p className="mt-4 text-3xl font-bold text-[#26351E]">
                {stat.value}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {stat.label}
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
              placeholder="Search by case ID or service..."
              className="w-full rounded-xl border border-[#E8EDE4] bg-[#F9FAF7] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#718D16]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter size={17} className="text-gray-400" />

            {[
              "All",
              "In Progress",
              "On Hold",
              "Completed",
            ].map((item) => (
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

      {/* Cases */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-[#26351E]">
            Your Cases
          </h2>

          <span className="text-xs text-gray-400">
            {filteredCases.length} cases
          </span>
        </div>

        {filteredCases.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DCE4D3] bg-white p-12 text-center">
            <BriefcaseMedical
              size={36}
              className="mx-auto text-gray-300"
            />

            <h3 className="mt-4 font-bold text-[#26351E]">
              No cases found
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              Accepted referrals will appear here.
            </p>
          </div>
        ) : (
          filteredCases.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#E8EDE4] bg-white p-5 transition hover:border-[#CBD8B7]"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EEF3E5] text-[#536D0D]">
                    <BriefcaseMedical size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#26351E]">
                      {item.service}
                    </h3>

                    <p className="mt-1 text-xs text-gray-400">
                      Case ID: {item.id}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        {item.date}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${statusStyle(item.status)}`}>
                    {item.status}
                  </span>

                  <button
                    onClick={() => openCase(item)}
                    className="flex items-center gap-1 rounded-xl border border-[#E8EDE4] px-4 py-2.5 text-xs font-bold text-[#536D0D] hover:bg-[#F7F9F4]"
                  >
                    Manage Case
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </section>

      {/* Privacy reminder */}
      <section className="flex items-start gap-3 rounded-2xl border border-[#E5EBD7] bg-[#F0F5E8] p-5">
        <ShieldCheck size={21} className="shrink-0 text-[#718D16]" />

        <div>
          <h3 className="text-sm font-bold text-[#35451D]">
            Confidential Case Management
          </h3>
          <p className="mt-1 text-xs leading-5 text-[#64734D]">
            Keep all survivor information and service records confidential.
            Only record information necessary for providing support.
          </p>
        </div>
      </section>

      {/* Manage Case Modal */}
      {selected && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-[#718D16]">
                  CASE MANAGEMENT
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

            <div className="mt-6">
              <label className="mb-2 block text-sm font-semibold text-[#35451D]">
                Case Progress
              </label>

              <select
                value={selected.status}
                onChange={(e) => {
                  setSelected({
                    ...selected,
                    status: e.target.value as CaseStatus,
                  });
                }}
                className="w-full rounded-xl border border-[#E8EDE4] bg-[#F7F9F4] px-4 py-3 text-sm outline-none focus:border-[#718D16]"
              >
                <option value="In Progress">In Progress</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="mt-5">
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#35451D]">
                <FileText size={16} />
                Service Delivery Notes
              </label>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={5}
                placeholder="Record necessary service delivery updates..."
                className="w-full resize-none rounded-xl border border-[#E8EDE4] bg-[#F7F9F4] p-4 text-sm outline-none focus:border-[#718D16]"
              />

              <p className="mt-2 text-[11px] leading-5 text-gray-400">
                Avoid unnecessary identifying information or detailed
                accounts of the incident in general progress notes.
              </p>
            </div>

            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setSelected(null)}
                className="flex-1 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-500"
              >
                Cancel
              </button>

              <button
                onClick={saveCase}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#35451D] py-3 text-sm font-bold text-white hover:bg-[#536D0D]"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
