
"use client";

import { useCallback, useEffect, useState } from "react";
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
  Loader2,
  RefreshCw,
  Navigation,
  AlertCircle,
} from "lucide-react";

const API_URL =
  "https://gbv-backend-5x51.onrender.com/api/v1";

type CaseType = "Ongoing Incident" | "Past Incident";

type Case = {
  id: string;
  caseCode: string;
  type: CaseType;
  date: string;
  location: string;
  description: string;
  needs: string[];
  consent: boolean;
  status: string;
  contact: string;
  region: string;
  violenceType: string;
  latitude?: number;
  longitude?: number;
};

type Provider = {
  id: string;
  name: string;
  category: string;
  location: string;
  phone: string;
  address: string;
  services: string[];
  approved: boolean;
};

type ApiRecord = Record<string, unknown>;

function asRecord(value: unknown): ApiRecord {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as ApiRecord)
    : {};
}

function getString(value: unknown, fallback = ""): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value)
    : fallback;
}

function getArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function getResponseArray(data: unknown): ApiRecord[] {
  const root = asRecord(data);
  const nested = asRecord(root.data);

  const candidates = [
    root.emergencies,
    root.reports,
    root.results,
    root.services,
    root.items,
    root.data,
    nested.emergencies,
    nested.reports,
    nested.results,
    nested.services,
    nested.items,
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) {
      return candidate.map(asRecord);
    }
  }

  return [];
}

// Format dates consistently after the browser receives API data.
function formatDate(value: unknown): string {
  if (!value) return "Date unavailable";

  const parsedDate = new Date(String(value));

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleString();
}

function normalizeCase(item: ApiRecord): Case {
  const gps = asRecord(item.gpsCoordinates);
  const location = asRecord(item.location);
  const consent = asRecord(item.consent);

  const needs = getArray(item.needs)
    .map((need) => {
      if (typeof need === "string") {
        return need.toLowerCase();
      }

      return getString(asRecord(need).name).toLowerCase();
    })
    .filter(Boolean);

  const urgency = getString(item.urgency).toLowerCase();

  const rawType = getString(
    item.type || item.incidentType
  ).toLowerCase();

  const isOngoing = rawType.includes("past")
    ? false
    : rawType.includes("ongoing") || rawType.includes("emergency")
      ? true
      : urgency === "urgent" || urgency === "emergency";

  const caseCode = getString(
    item.caseCode || item.id || item._id,
    "Unknown"
  );

  const id = getString(
    item._id || item.id || item.caseCode,
    caseCode
  );

  const latitudeValue =
    gps.lat ?? location.latitude ?? location.lat;

  const longitudeValue =
    gps.lng ?? location.longitude ?? location.lng;

  const latitude =
    latitudeValue !== undefined ? Number(latitudeValue) : NaN;

  const longitude =
    longitudeValue !== undefined ? Number(longitudeValue) : NaN;

  const dateValue =
    item.incidentDate ||
    item.createdAt ||
    item.timestamp ||
    item.date;

  return {
    id,
    caseCode,
    type: isOngoing ? "Ongoing Incident" : "Past Incident",
    date: formatDate(dateValue),
    location: getString(
      item.locationText || item.address || item.region,
      "Location not provided"
    ),
    description: getString(
      item.details || item.description,
      "No incident description provided."
    ),
    needs,
    consent: consent.shareWithServices === true,
    status: getString(
      item.status,
      isOngoing ? "Urgent" : "Pending Review"
    ),
    contact: getString(item.contact, "Not provided"),
    region: getString(item.region, "Not provided"),
    violenceType: getString(
      item.violenceType,
      "Not specified"
    ),
    latitude: Number.isFinite(latitude)
      ? latitude
      : undefined,
    longitude: Number.isFinite(longitude)
      ? longitude
      : undefined,
  };
}

function normalizeProvider(item: ApiRecord): Provider {
  const nameObject = asRecord(item.name);

  const rawTypes = getArray(item.types);

  const category = getString(
    item.category || rawTypes[0],
    "Support"
  ).toLowerCase();

  const services = getArray(item.services)
    .map((service) =>
      typeof service === "string"
        ? service
        : getString(asRecord(service).name)
    )
    .filter(Boolean);

  const id = getString(
    item._id || item.id || item.serviceId
  );

  return {
    id,
    name: getString(
      nameObject.en || item.name,
      "Support organization"
    ),
    category,
    location: getString(item.region),
    phone: getString(item.phone),
    address: getString(item.address),
    services,
    approved:
      item.approved !== false &&
      item.status !== "pending",
  };
}

export default function EmergencyPage() {
  const [activeTab, setActiveTab] =
    useState<CaseType>("Ongoing Incident");

  const [cases, setCases] = useState<Case[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);

  const [selectedCase, setSelectedCase] =
    useState<Case | null>(null);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [providerLoading, setProviderLoading] = useState(false);

  const [error, setError] = useState("");
  const [providerError, setProviderError] = useState("");

  const [referralProvider, setReferralProvider] =
    useState<Provider | null>(null);

  const [referralPin, setReferralPin] = useState("");
  const [referralLoading, setReferralLoading] = useState(false);
  const [referralMessage, setReferralMessage] = useState("");

  const [refreshing, setRefreshing] = useState(false);

  // ADMIN TOKEN
  const getToken = () => {
    if (typeof window === "undefined") return null;
    return sessionStorage.getItem("token");
  };

  // ADMIN AUTHENTICATION HEADERS
  const getHeaders = () => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "Your admin session has expired. Please log in again."
      );
    }

    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  };

  // FETCH ALL EMERGENCY AND PAST REPORTS
  const fetchEmergencies = useCallback(async () => {
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/admin/emergencies`,
        {
          method: "GET",
          headers: getHeaders(),
          cache: "no-store",
        }
      );

      const result = await response.json().catch(() => ({}));

      if (response.status === 401 || response.status === 403) {
        throw new Error(
          "Your admin session is invalid or expired. Please log in again."
        );
      }

      if (!response.ok) {
        throw new Error(
          getString(
            asRecord(result).message,
            "Failed to retrieve reports."
          )
        );
      }

      const records = getResponseArray(result);
      const normalized = records.map(normalizeCase);

      setCases(normalized);

      setSelectedCase((previous) => {
        if (!previous) {
          return (
            normalized.find(
              (item) => item.type === activeTab
            ) || null
          );
        }

        return (
          normalized.find(
            (item) => item.id === previous.id
          ) || null
        );
      });

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the backend."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [activeTab]);

  // FETCH NEARBY SUPPORT PROVIDERS
  const fetchProviders = useCallback(async (incident: Case) => {
    setProviders([]);
    setProviderError("");

    if (
      incident.latitude === undefined ||
      incident.longitude === undefined
    ) {
      setProviderError(
        "This report does not contain GPS coordinates. Use the service directory to find support by region."
      );
      return;
    }

    if (incident.needs.length === 0) {
      setProviderError(
        "This report does not specify any support needs."
      );
      return;
    }

    setProviderLoading(true);

    try {
      const allProviders: Provider[] = [];

      for (const need of incident.needs) {
        const params = new URLSearchParams({
          lat: String(incident.latitude),
          lng: String(incident.longitude),
          need,
        });

        const response = await fetch(
          `${API_URL}/geo-match?${params.toString()}`,
          {
            method: "GET",
            cache: "no-store",
          }
        );

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(
            getString(
              asRecord(result).message,
              "Unable to find nearby providers."
            )
          );
        }

        const records = getResponseArray(result);

        allProviders.push(
          ...records.map(normalizeProvider)
        );
      }

      const uniqueProviders = Array.from(
        new Map(
          allProviders.map((provider, index) => [
            provider.id || `${provider.name}-${index}`,
            provider,
          ])
        ).values()
      );

      const approvedProviders = uniqueProviders.filter(
        (provider) => provider.approved
      );

      setProviders(approvedProviders);

      if (approvedProviders.length === 0) {
        setProviderError(
          "No approved matching nearby providers were returned by the backend."
        );
      }

    } catch (err) {
      setProviderError(
        err instanceof Error
          ? err.message
          : "Could not load nearby providers."
      );
    } finally {
      setProviderLoading(false);
    }
  }, []);

  // INITIAL LOAD
  useEffect(() => {
    fetchEmergencies();
  }, [fetchEmergencies]);

  // LOAD PROVIDERS WHEN SELECTED REPORT CHANGES
  useEffect(() => {
    if (selectedCase) {
      fetchProviders(selectedCase);
    } else {
      setProviders([]);
      setProviderError("");
    }
  }, [selectedCase, fetchProviders]);

  // FILTER REPORTS
  const filteredCases = cases.filter(
    (item) =>
      item.type === activeTab &&
      (
        item.caseCode.toLowerCase().includes(search.toLowerCase()) ||
        item.location.toLowerCase().includes(search.toLowerCase())
      )
  );

  const ongoingCount = cases.filter(
    (item) => item.type === "Ongoing Incident"
  ).length;

  const pastCount = cases.filter(
    (item) => item.type === "Past Incident"
  ).length;

  const getIcon = (category: string) => {
    const value = category.toLowerCase();

    if (value.includes("medical")) {
      return <Stethoscope size={18} />;
    }

    if (value.includes("legal")) {
      return <Scale size={18} />;
    }

    return <Brain size={18} />;
  };

  // REFRESH REPORTS
  const handleRefresh = () => {
    setRefreshing(true);
    setLoading(true);
    fetchEmergencies();
  };

  // OPEN REFERRAL WINDOW
  const openReferral = (provider: Provider) => {
    setReferralProvider(provider);
    setReferralPin("");
    setReferralMessage("");
  };

  // CREATE REFERRAL
  const handleReferral = async () => {
    if (!selectedCase || !referralProvider) return;

    if (!selectedCase.consent) {
      setReferralMessage(
        "The survivor has not authorized sharing this report."
      );
      return;
    }

    if (
      !selectedCase.caseCode ||
      selectedCase.caseCode === "Unknown"
    ) {
      setReferralMessage(
        "The report does not have a valid case code."
      );
      return;
    }

    if (!referralProvider.id) {
      setReferralMessage(
        "The provider ID is missing from the backend response."
      );
      return;
    }

    if (!/^\d{4}$/.test(referralPin)) {
      setReferralMessage(
        "Enter the survivor's 4-digit PIN."
      );
      return;
    }

    setReferralLoading(true);
    setReferralMessage("");

    try {
      const response = await fetch(
        `${API_URL}/referrals`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            caseCode: selectedCase.caseCode,
            pin: referralPin,
            serviceId: referralProvider.id,
            sharedFields: ["needs", "details"],
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        const root = asRecord(result);
        const nestedError = asRecord(root.error);

        throw new Error(
          getString(
            root.message || nestedError.message,
            "Failed to create referral."
          )
        );
      }

      setReferralMessage(
        getString(
          asRecord(result).message,
          "Referral created successfully."
        )
      );

      setReferralPin("");

    } catch (err) {
      setReferralMessage(
        err instanceof Error
          ? err.message
          : "Unable to create referral."
      );
    } finally {
      setReferralLoading(false);
    }
  };

  return (
    <main className="space-y-7">

      {/* PAGE HEADING */}
      <div className="flex flex-wrap items-start justify-between gap-4">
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

        <button
          onClick={handleRefresh}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh reports
        </button>
      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-red-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Ongoing Incidents
            </span>
            <AlertTriangle className="text-red-500" size={20} />
          </div>

          <p className="mt-3 text-3xl font-bold text-[#35451d]">
            {ongoingCount}
          </p>

          <p className="mt-1 text-xs text-red-500">
            Requires urgent attention
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Past Incidents
            </span>
            <Clock className="text-[#718D16]" size={20} />
          </div>

          <p className="mt-3 text-3xl font-bold text-[#35451d]">
            {pastCount}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Submitted incident reports
          </p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              Total Reports
            </span>
            <ShieldCheck className="text-[#718D16]" size={20} />
          </div>

          <p className="mt-3 text-3xl font-bold text-[#35451d]">
            {cases.length}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Retrieved from backend
          </p>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertCircle className="shrink-0 text-red-600" size={20} />

          <div>
            <p className="text-sm font-semibold text-red-700">
              Could not load reports
            </p>

            <p className="mt-1 text-sm text-red-600">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* TABS */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => {
            setActiveTab("Ongoing Incident");
            setSelectedCase(
              cases.find(
                (item) => item.type === "Ongoing Incident"
              ) || null
            );
          }}
          className={`rounded-full px-5 py-3 text-sm font-semibold ${
            activeTab === "Ongoing Incident"
              ? "bg-red-600 text-white"
              : "border border-gray-200 bg-white text-gray-600"
          }`}
        >
          <span className="flex items-center gap-2">
            <AlertTriangle size={16} />
            Ongoing Incidents ({ongoingCount})
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab("Past Incident");
            setSelectedCase(
              cases.find(
                (item) => item.type === "Past Incident"
              ) || null
            );
          }}
          className={`rounded-full px-5 py-3 text-sm font-semibold ${
            activeTab === "Past Incident"
              ? "bg-[#35451d] text-white"
              : "border border-gray-200 bg-white text-gray-600"
          }`}
        >
          <span className="flex items-center gap-2">
            <Clock size={16} />
            Past Incidents ({pastCount})
          </span>
        </button>
      </div>

      {/* CASES AND DETAILS */}
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.4fr]">

        {/* CASE LIST */}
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
              placeholder="Search case ID or location..."
              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#718D16]"
            />
          </div>

          <div className="mt-4 space-y-3">

            {loading ? (
              <div className="flex flex-col items-center py-12 text-gray-400">
                <Loader2 className="animate-spin" size={26} />
                <p className="mt-3 text-sm">
                  Loading reports...
                </p>
              </div>
            ) : (
              <>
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
                        {item.caseCode}
                      </span>

                      <ChevronRight
                        size={17}
                        className="text-gray-400"
                      />
                    </div>

                    <p className="mt-2 text-xs text-gray-500">
                      {item.date}
                    </p>

                    <p className="mt-2 flex items-center gap-1 text-xs text-gray-600">
                      <MapPin size={14} />
                      {item.location}
                    </p>

                    <span
                      className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                        item.type === "Ongoing Incident"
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
              </>
            )}
          </div>
        </section>

        {/* SELECTED CASE */}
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
                      {selectedCase.caseCode}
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
                    <p className="text-xs text-gray-400">
                      Incident type
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {selectedCase.violenceType}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      Report category
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {selectedCase.type}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      Reported
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {selectedCase.date}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      Contact number
                    </p>

                    <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <Phone size={15} className="text-[#718D16]" />
                      {selectedCase.contact}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      Region
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-700">
                      {selectedCase.region}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      Location
                    </p>

                    <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-gray-700">
                      <MapPin size={16} className="text-[#718D16]" />
                      {selectedCase.location}
                    </p>

                    {selectedCase.latitude !== undefined &&
                      selectedCase.longitude !== undefined && (
                        <a
                          href={`https://www.google.com/maps?q=${selectedCase.latitude},${selectedCase.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-[#718D16]"
                        >
                          <Navigation size={14} />
                          View GPS location
                        </a>
                      )}
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      Report summary
                    </p>

                    <p className="mt-1 text-sm leading-6 text-gray-600">
                      {selectedCase.description}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400">
                      Requested support
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {selectedCase.needs.length > 0 ? (
                        selectedCase.needs.map((need) => (
                          <span
                            key={need}
                            className="rounded-full bg-[#EFF5E6] px-3 py-1.5 text-xs font-semibold text-[#536D0D]"
                          >
                            {need}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-gray-400">
                          No support needs provided.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[#F5F9F5] p-4">
                    <p className="text-xs font-semibold text-[#35451d]">
                      Survivor consent
                    </p>

                    <p className="mt-1 text-sm text-gray-600">
                      {selectedCase.consent
                        ? "Consent recorded for sharing with support services."
                        : "Consent has not been recorded. Do not share case information with providers."}
                    </p>
                  </div>
                </div>
              </div>

              {/* NEARBY PROVIDERS */}
              <div className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">

                <div className="flex items-center gap-2">
                  <Heart size={19} className="text-[#718D16]" />

                  <h2 className="font-bold text-[#35451d]">
                    Suggested Nearby Support
                  </h2>
                </div>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Support organizations returned by the backend
                  based on the survivor's location and requested needs.
                </p>

                <div className="mt-5 space-y-3">

                  {providerLoading ? (
                    <div className="flex flex-col items-center py-8 text-gray-400">
                      <Loader2 className="animate-spin" size={25} />
                      <p className="mt-3 text-sm">
                        Finding nearby providers...
                      </p>
                    </div>
                  ) : (
                    <>
                      {providers.map((provider) => (
                        <div
                          key={provider.id || provider.name}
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

                                {provider.address && (
                                  <p className="mt-1 text-xs text-gray-500">
                                    {provider.address}
                                  </p>
                                )}
                              </div>
                            </div>

                            <span className="rounded-full bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-700">
                              Approved
                            </span>
                          </div>

                          {provider.phone && (
                            <a
                              href={`tel:${provider.phone}`}
                              className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#718D16]"
                            >
                              <Phone size={14} />
                              {provider.phone}
                            </a>
                          )}

                          {provider.services.length > 0 && (
                            <p className="mt-3 text-xs text-gray-500">
                              {provider.services.join(" · ")}
                            </p>
                          )}

                          <button
                            onClick={() => openReferral(provider)}
                            disabled={!selectedCase.consent}
                            className="mt-4 w-full rounded-full bg-[#35451d] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#263416] disabled:cursor-not-allowed disabled:bg-gray-300"
                          >
                            Share report with provider
                          </button>
                        </div>
                      ))}

                      {providerError && (
                        <div className="rounded-xl bg-gray-50 p-5 text-center">
                          <p className="text-sm font-semibold text-gray-600">
                            No nearby support loaded
                          </p>

                          <p className="mt-2 text-xs text-gray-500">
                            {providerError}
                          </p>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="flex min-h-64 items-center justify-center rounded-2xl border border-gray-100 bg-white p-6 text-center text-sm text-gray-500">
              {loading
                ? "Loading reports..."
                : "Select a report to view its details and suggested support."}
            </div>
          )}
        </section>
      </div>

      {/* REFERRAL CONFIRMATION */}
      {referralProvider && selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#35451d]">
                Confirm referral
              </h2>

              <button
                onClick={() => setReferralProvider(null)}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={19} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-6 text-gray-600">
              You are about to share report{" "}
              <strong>{selectedCase.caseCode}</strong> with:
            </p>

            <div className="mt-4 rounded-xl bg-[#F5F9F0] p-4">
              <p className="font-semibold text-[#35451d]">
                {referralProvider.name}
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {referralProvider.category}
              </p>
            </div>

            <p className="mt-4 text-sm text-gray-600">
              Enter the survivor's PIN to authorize the referral.
              Do not ask for or handle the PIN without the survivor's
              direct authorization.
            </p>

            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={referralPin}
              onChange={(e) =>
                setReferralPin(
                  e.target.value.replace(/\D/g, "").slice(0, 4)
                )
              }
              placeholder="Enter 4-digit PIN"
              className="mt-4 w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-[#718D16]"
            />

            {referralMessage && (
              <p className="mt-3 text-sm text-red-600">
                {referralMessage}
              </p>
            )}

            <button
              onClick={handleReferral}
              disabled={referralLoading}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#35451d] py-3 font-semibold text-white hover:bg-[#263416] disabled:opacity-50"
            >
              {referralLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sharing...
                </>
              ) : (
                "Confirm and share report"
              )}
            </button>
          </div>
        </div>
      )}

    </main>
  );
}
