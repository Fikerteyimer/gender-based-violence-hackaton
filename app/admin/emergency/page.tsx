
"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Clock,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Heart,
  Scale,
  Stethoscope,
  Brain,
  ChevronRight,
  X,
} from "lucide-react";

type CaseType = "Ongoing Incident" | "Past Incident";

type Case = {
  id: string;
  type: CaseType;
  date: string;
  location: string;
  description: string;
  needs: string[];
  consent: boolean;
  status: string;
};

type Provider = {
  name: string;
  category: string;
  location: string;
  phone: string;
  services: string[];
  approved: boolean;
};

const sampleCases: Case[] = [
  {
    id: "TSM-001",
    type: "Ongoing Incident",
    date: "Today, 10:30 AM",
    location: "Bole, Addis Ababa",
    description: "The survivor reports being in immediate danger and has shared their location.",
    needs: ["Medical", "Emergency"],
    consent: true,
    status: "Urgent",
  },
  {
    id: "TSM-002",
    type: "Past Incident",
    date: "Today, 09:15 AM",
    location: "Yeka, Addis Ababa",
    description: "The survivor is requesting psychological and legal assistance.",
    needs: ["Psychological", "Legal"],
    consent: true,
    status: "Pending Review",
  },
];

const sampleProviders: Provider[] = [
  {
    name: "Sample Medical Center",
    category: "Medical",
    location: "Bole",
    phone: "",
    services: ["Medical examination", "Treatment"],
    approved: true,
  },
  {
    name: "Sample Counseling Center",
    category: "Psychological",
    location: "Yeka",
    phone: "",
    services: ["Trauma counseling", "Psychological support"],
    approved: true,
  },
  {
    name: "Sample Legal Aid Center",
    category: "Legal",
    location: "Yeka",
    phone: "",
    services: ["Legal advice", "Legal representation"],
    approved: true,
  },
];

export default function EmergencyPage() {
  const [activeTab, setActiveTab] = useState<CaseType>("Ongoing Incident");
  const [selectedCase, setSelectedCase] = useState<Case | null>(
    sampleCases[0]
  );
  const [search, setSearch] = useState("");

  const filteredCases = sampleCases.filter(
    (item) =>
      item.type === activeTab &&
      item.id.toLowerCase().includes(search.toLowerCase())
  );

  const matchedProviders = selectedCase
    ? sampleProviders.filter(
        (provider) =>
          provider.approved &&
          selectedCase.needs.includes(provider.category) &&
          provider.location.toLowerCase() ===
            selectedCase.location.split(",")[0].toLowerCase()
      )
    : [];

  const getIcon = (category: string) => {
    if (category === "Medical") return <Stethoscope size={18} />;
    if (category === "Legal") return <Scale size={18} />;
    return <Brain size={18} />;
  };

  return (
    <main className="space-y-7">

      {/* Page heading */}
      <div>
        <p className="text-sm font-medium text-[#718D16]">
          CASE MANAGEMENT
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[#35451d]">
          Emergency & Incident Reports
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Review incoming reports and coordinate appropriate support.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-red-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Ongoing Incidents</span>
            <AlertTriangle className="text-red-500" size={20} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#35451d]">1</p>
          <p className="mt-1 text-xs text-red-500">Requires urgent attention</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Past Incidents</span>
            <Clock className="text-[#718D16]" size={20} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#35451d]">1</p>
          <p className="mt-1 text-xs text-gray-400">Waiting for review</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Approved Providers</span>
            <ShieldCheck className="text-[#718D16]" size={20} />
          </div>
          <p className="mt-3 text-3xl font-bold text-[#35451d]">3</p>
          <p className="mt-1 text-xs text-gray-400">Sample records</p>
        </div>
      </div>

      {/* Case tabs */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => {
            setActiveTab("Ongoing Incident");
            setSelectedCase(sampleCases[0]);
          }}
          className={`rounded-full px-5 py-3 text-sm font-semibold ${
            activeTab === "Ongoing Incident"
              ? "bg-red-600 text-white"
              : "bg-white text-gray-600 border border-gray-200"
          }`}
        >
          <span className="flex items-center gap-2">
            <AlertTriangle size={16} />
            Ongoing Incidents
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab("Past Incident");
            setSelectedCase(sampleCases[1]);
          }}
          className={`rounded-full px-5 py-3 text-sm font-semibold ${
            activeTab === "Past Incident"
              ? "bg-[#35451d] text-white"
              : "bg-white text-gray-600 border border-gray-200"
          }`}
        >
          <span className="flex items-center gap-2">
            <Clock size={16} />
            Past Incidents
          </span>
        </button>
      </div>

      {/* Cases and details */}
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.4fr]">

        {/* Case list */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5">
          <h2 className="font-bold text-[#35451d]">
            {activeTab === "Ongoing Incident"
              ? "Urgent Reports"
              : "Past Incident Reports"}
          </h2>

          <div className="relative mt-4">
            <Search
              size={17}
              className="absolute left-3 top-3 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search case ID..."
              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#718D16]"
            />
          </div>

          <div className="mt-4 space-y-3">
            {filteredCases.map((item) => (
              <button
                key={item.id}
                onClick={() => setSelectedCase(item)}
                className={`w-full rounded-xl border p-4 text-left transition ${
                  selectedCase?.id === item.id
                    ? "border-[#718D16] bg-[#F5F9F0]"
                    : "border-gray-100 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#35451d]">
                    {item.id}
                  </span>
                  <ChevronRight size={17} className="text-gray-400" />
                </div>

                <p className="mt-2 text-xs text-gray-500">{item.date}</p>

                <p className="mt-2 flex items-center gap-1 text-xs text-gray-600">
                  <MapPin size={14} />
                  {item.location}
                </p>

                <span
                  className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                    item.status === "Urgent"
                      ? "bg-red-50 text-red-600"
                      : "bg-yellow-50 text-yellow-700"
                  }`}
                >
                  {item.status}
                </span>
              </button>
            ))}

            {filteredCases.length === 0 && (
              <p className="py-8 text-center text-sm text-gray-400">
                No reports found.
              </p>
            )}
          </div>
        </section>

        {/* Selected case */}
        <section className="space-y-5">
          {selectedCase ? (
            <>
              <div className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#718D16]">
                      CASE DETAILS
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-[#35451d]">
                      {selectedCase.id}
                    </h2>
                  </div>

                  <button
                    onClick={() => setSelectedCase(null)}
                    className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
                    aria-label="Close case details"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="text-xs text-gray-400">Incident type</p>
                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {selectedCase.type}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Reported</p>
                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {selectedCase.date}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Location shared</p>
                    <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <MapPin size={16} className="text-[#718D16]" />
                      {selectedCase.location}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Report summary</p>
                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {selectedCase.description}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">Requested support</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {selectedCase.needs.map((need) => (
                        <span
                          key={need}
                          className="rounded-full bg-[#EFF5E6] px-3 py-1.5 text-xs font-semibold text-[#536D0D]"
                        >
                          {need}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F5F9F5] p-4">
                    <p className="text-xs font-semibold text-[#35451d]">
                      Survivor consent
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      {selectedCase.consent
                        ? "Consent recorded for referral."
                        : "Consent has not been recorded. Do not share case information with providers."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Provider suggestions */}
              <div className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <Heart size={19} className="text-[#718D16]" />
                  <h2 className="font-bold text-[#35451d]">
                    Suggested Nearby Support
                  </h2>
                </div>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Approved providers matching the requested services and
                  sample location. Verify availability before referral.
                </p>

                <div className="mt-5 space-y-3">
                  {matchedProviders.map((provider) => (
                    <div
                      key={provider.name}
                      className="rounded-xl border border-gray-100 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF5E6] text-[#536D0D]">
                            {getIcon(provider.category)}
                          </div>

                          <div>
                            <h3 className="text-sm font-bold text-[#35451d]">
                              {provider.name}
                            </h3>
                            <p className="mt-1 text-xs text-gray-500">
                              {provider.category} · {provider.location}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-700">
                          Approved
                        </span>
                      </div>

                      <p className="mt-3 text-xs text-gray-500">
                        {provider.services.join(" · ")}
                      </p>

                      <div className="mt-4">
                        {provider.phone ? (
                          <a
                            href={`tel:${provider.phone}`}
                            className="inline-flex items-center gap-2 rounded-full bg-[#35451d] px-4 py-2 text-xs font-semibold text-white"
                          >
                            <Phone size={14} />
                            Contact Provider
                          </a>
                        ) : (
                          <p className="text-xs text-gray-400">
                            Provider contact details will appear when connected
                            to the approved provider records.
                          </p>
                        )}
                      </div>
                    </div>
                  ))}

                  {matchedProviders.length === 0 && (
                    <div className="rounded-xl bg-gray-50 p-5 text-center">
                      <p className="text-sm font-semibold text-gray-600">
                        No matching approved providers found.
                      </p>
                      <p className="mt-2 text-xs text-gray-400">
                        The admin should check other nearby areas or contact
                        the relevant department.
                      </p>
                    </div>
                  )}
                </div>

                <button
                  disabled={!selectedCase.consent}
                  className="mt-5 w-full rounded-full bg-[#35451d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263416] disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  Proceed with Referral
                </button>

                {!selectedCase.consent && (
                  <p className="mt-2 text-center text-xs text-red-500">
                    Referral is disabled until consent is recorded.
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="flex min-h-64 items-center justify-center rounded-2xl border border-gray-100 bg-white p-6 text-center text-sm text-gray-500">
              Select a report to view its details and suggested support.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
