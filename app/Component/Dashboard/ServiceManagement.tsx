
"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Search,
  MapPin,
  Phone,
  Building2,
  Plus,
  X,
  Filter,
  Loader2,
} from "lucide-react";

type ServiceCategory = "medical" | "legal" | "psychological";

type Service = {
  id: string;
  name: string;
  category: ServiceCategory;
  region: string;
  address: string;
  phone: string;
};

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://gbv-backend-5x51.onrender.com/api/v1";

const emptyForm = {
  name: "",
  category: "medical" as ServiceCategory,
  region: "",
  address: "",
  phone: "",
  latitude: "",
  longitude: "",
};

export default function ServiceManagement() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(emptyForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Convert backend service data into frontend format.
  function normalizeService(item: any): Service {
    const rawName = item.name;

    return {
      id: String(item._id || item.id || ""),
      name:
        typeof rawName === "string"
          ? rawName
          : rawName?.en || rawName?.am || "Unnamed service",
      category:
        item.types?.[0] || item.category || item.type || "medical",
      region: item.region || "",
      address: item.address || "",
      phone: item.phone || "",
    };
  }

  // GET: Load services.
  async function fetchServices() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/services`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });

      const responseText = await response.text();

      let data: any = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = { message: responseText };
      }

      if (!response.ok) {
        throw new Error(
          typeof data.message === "string"
            ? data.message
            : typeof data.error === "string"
              ? data.error
              : `Could not load services (${response.status}).`
        );
      }

      const serviceList = Array.isArray(data)
        ? data
        : Array.isArray(data.services)
          ? data.services
          : Array.isArray(data.data)
            ? data.data
            : Array.isArray(data.data?.services)
              ? data.data.services
              : Array.isArray(data.results)
                ? data.results
                : [];

      setServices(serviceList.map(normalizeService));
    } catch (err) {
      console.error("FETCH SERVICES ERROR:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading services."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchServices();
  }, []);

  // Update form fields.
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  // POST: Register a new service.
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !formData.name.trim() ||
      !formData.region.trim() ||
      !formData.address.trim() ||
      !formData.phone.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const latitude = Number(formData.latitude);
    const longitude = Number(formData.longitude);

    if (
      formData.latitude.trim() === "" ||
      formData.longitude.trim() === "" ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 ||
      latitude > 90 ||
      longitude < -180 ||
      longitude > 180
    ) {
      setError("Please enter valid latitude and longitude coordinates.");
      return;
    }

    const token = localStorage.getItem("tsema_token");

    if (!token) {
      setError("Admin login token not found. Please log in again.");
      return;
    }

    const payload = {
      name: {
        en: formData.name.trim(),
      },
      types: [formData.category],
      region: formData.region.trim(),
      address: formData.address.trim(),
      phone: formData.phone.trim(),
      location: {
        lat: latitude,
        lng: longitude,
      },
    };

    try {
      setSubmitting(true);

      console.log("SERVICE REGISTRATION REQUEST:", payload);

      const response = await fetch(`${API_URL}/admin/services`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const responseText = await response.text();

      let data: any = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = { message: responseText };
      }

      // Show the complete backend response.
      console.log(
        "SERVICE REGISTRATION STATUS:",
        response.status
      );

      console.log(
        "SERVICE REGISTRATION RESPONSE:",
        JSON.stringify(data, null, 2)
      );

      if (!response.ok) {
        const errorMessage =
          typeof data.message === "string"
            ? data.message
            : typeof data.error === "string"
              ? data.error
              : typeof data.error?.message === "string"
                ? data.error.message
                : Array.isArray(data.errors)
                  ? data.errors
                      .map((item: any) =>
                        typeof item === "string"
                          ? item
                          : item.message ||
                            item.msg ||
                            JSON.stringify(item)
                      )
                      .join(", ")
                  : JSON.stringify(data);

        throw new Error(
          errorMessage ||
            `Service registration failed (${response.status}).`
        );
      }

      setSuccess("Service registered successfully!");
      setFormData(emptyForm);
      setShowForm(false);

      await fetchServices();
    } catch (err) {
      console.error("SERVICE REGISTRATION ERROR:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while registering the service."
      );
    } finally {
      setSubmitting(false);
    }
  }

  // Search and category filtering.
  const filteredServices = services.filter((service) => {
    const matchesSearch = [
      service.name,
      service.region,
      service.address,
      service.phone,
    ]
      .join(" ")
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "all" ||
      service.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#24352B]">
            Service Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage medical, legal, and psychological support services.
          </p>
        </div>

        <button
          onClick={() => {
            setShowForm(true);
            setError("");
            setSuccess("");
          }}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#315B42] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#244632]"
        >
          <Plus size={18} />
          Add New Service
        </button>
      </div>

      {/* Messages */}
      {error && (
        <div className="flex items-start justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <p className="break-words">{error}</p>
          <button onClick={() => setError("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {success && (
        <div className="flex items-start justify-between gap-3 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700">
          <p>{success}</p>
          <button onClick={() => setSuccess("")}>
            <X size={18} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Services</p>
            <Building2 className="text-[#315B42]" size={21} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-[#24352B]">
            {services.length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Medical</p>
            <span className="text-xl">🏥</span>
          </div>
          <h2 className="mt-3 text-3xl font-bold text-[#24352B]">
            {services.filter((s) => s.category === "medical").length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Legal</p>
            <span className="text-xl">⚖️</span>
          </div>
          <h2 className="mt-3 text-3xl font-bold text-[#24352B]">
            {services.filter((s) => s.category === "legal").length}
          </h2>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Psychological</p>
            <span className="text-xl">🧠</span>
          </div>
          <h2 className="mt-3 text-3xl font-bold text-[#24352B]">
            {services.filter((s) => s.category === "psychological").length}
          </h2>
        </div>
      </div>

      {/* Add service form */}
      {showForm && (
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#24352B]">
                Register a New Service
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Enter the details of the support organization.
              </p>
            </div>

            <button
              onClick={() => {
                setShowForm(false);
                setError("");
              }}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Service / Organization Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter organization name"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#315B42]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Service Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#315B42]"
                >
                  <option value="medical">Medical Support</option>
                  <option value="legal">Legal Support</option>
                  <option value="psychological">
                    Psychological Support
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Region *
                </label>
                <input
                  type="text"
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  placeholder="Example: addis-ababa"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#315B42]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Address *
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter physical address"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#315B42]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter contact number"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#315B42]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Latitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                    placeholder="9.012"
                    className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#315B42]"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Longitude *
                  </label>
                  <input
                    type="number"
                    step="any"
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                    placeholder="38.765"
                    className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none focus:border-[#315B42]"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setFormData(emptyForm);
                  setError("");
                }}
                className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="flex items-center justify-center gap-2 rounded-lg bg-[#315B42] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#244632] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Registering...
                  </>
                ) : (
                  <>
                    <Plus size={17} />
                    Register Service
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search and filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search services, regions, or addresses..."
            className="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#315B42]"
          />
        </div>

        <div className="relative md:w-56">
          <Filter
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full appearance-none rounded-lg border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#315B42]"
          >
            <option value="all">All Categories</option>
            <option value="medical">Medical</option>
            <option value="legal">Legal</option>
            <option value="psychological">Psychological</option>
          </select>
        </div>
      </div>

      {/* Services list */}
      <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div>
            <h2 className="font-bold text-[#24352B]">
              Registered Services
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              {filteredServices.length} service(s) found
            </p>
          </div>

          <button
            onClick={fetchServices}
            disabled={loading}
            className="text-sm font-medium text-[#315B42] hover:underline disabled:opacity-50"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center gap-3 p-12 text-sm text-gray-500">
            <Loader2 size={20} className="animate-spin" />
            Loading services...
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="p-12 text-center">
            <Building2
              size={35}
              className="mx-auto mb-3 text-gray-300"
            />
            <h3 className="font-semibold text-gray-700">
              No services found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or add a new service.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="flex flex-col gap-4 p-5 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF1EB] text-[#315B42]">
                    <Building2 size={23} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-semibold text-[#24352B]">
                      {service.name}
                    </h3>

                    <span className="mt-1 inline-block rounded-full bg-[#EAF1EB] px-3 py-1 text-xs font-medium capitalize text-[#315B42]">
                      {service.category}
                    </span>

                    <div className="mt-3 flex flex-col gap-2 text-sm text-gray-500 sm:flex-row sm:flex-wrap sm:gap-4">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={15} />
                        {service.address}
                        {service.region && `, ${service.region}`}
                      </span>

                      {service.phone && (
                        <span className="flex items-center gap-1.5">
                          <Phone size={15} />
                          {service.phone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
