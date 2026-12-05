
"use client";

import { useState } from "react";
import {
  Search,
  MapPin,
  Phone,
  CheckCircle2,
  XCircle,
  Clock,
  Building2,
  Eye,
  Filter,
} from "lucide-react";

type ServiceStatus = "Pending" | "Approved" | "Rejected";

type Service = {
  id: number;
  name: string;
  category: string;
  location: string;
  contact: string;
  services: string;
  status: ServiceStatus;
};

const initialServices: Service[] = [
  {
    id: 1,
    name: "Hope Medical Center",
    category: "Medical",
    location: "Bole, Addis Ababa",
    contact: "+251 911 000 001",
    services: "Emergency care, medical examination",
    status: "Pending",
  },
  {
    id: 2,
    name: "Safe Mind Counseling Center",
    category: "Psychological",
    location: "Yeka, Addis Ababa",
    contact: "+251 911 000 002",
    services: "Counseling, trauma support",
    status: "Pending",
  },
  {
    id: 3,
    name: "Women's Legal Aid Center",
    category: "Legal",
    location: "Arada, Addis Ababa",
    contact: "+251 911 000 003",
    services: "Legal advice, representation",
    status: "Approved",
  },
  {
    id: 4,
    name: "Unity Health Clinic",
    category: "Medical",
    location: "Kirkos, Addis Ababa",
    contact: "+251 911 000 004",
    services: "Medical consultation",
    status: "Approved",
  },
];

export default function ServiceManagement() {
  const [services, setServices] = useState(initialServices);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const updateStatus = (id: number, status: ServiceStatus) => {
    setServices((previous) =>
      previous.map((service) =>
        service.id === id ? { ...service, status } : service
      )
    );
  };

  const filteredServices = services.filter((service) => {
    const matchesFilter =
      activeFilter === "All" || service.status === activeFilter;

    const matchesSearch =
      service.name.toLowerCase().includes(search.toLowerCase()) ||
      service.category.toLowerCase().includes(search.toLowerCase()) ||
      service.location.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const counts = {
    All: services.length,
    Pending: services.filter((s) => s.status === "Pending").length,
    Approved: services.filter((s) => s.status === "Approved").length,
    Rejected: services.filter((s) => s.status === "Rejected").length,
  };

  return (
    <div className="space-y-7">

      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold text-[#26351E]">
          Service Management
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Review and manage organizations providing support to survivors.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Services",
            value: counts.All,
            icon: Building2,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Pending Review",
            value: counts.Pending,
            icon: Clock,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "Approved Services",
            value: counts.Approved,
            icon: CheckCircle2,
            color: "bg-green-50 text-green-600",
          },
          {
            label: "Rejected",
            value: counts.Rejected,
            icon: XCircle,
            color: "bg-red-50 text-red-600",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[#E8EDE4] bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{stat.label}</p>
              <div className={`rounded-xl p-3 ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
            <h3 className="mt-3 text-3xl font-bold text-[#26351E]">
              {stat.value}
            </h3>
          </div>
        ))}
      </div>

      {/* Service Directory */}
      <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6">

        <div className="mb-6">
          <h3 className="font-bold text-[#26351E]">
            Registered Service Providers
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            Review applications and manage approved organizations.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-center gap-2 rounded-xl bg-[#F7F9F4] px-4 py-3 lg:w-80">
            <Search size={18} className="text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search services..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter size={16} className="text-gray-400" />

            {["All", "Pending", "Approved", "Rejected"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? "bg-[#718D16] text-white"
                    : "bg-[#F5F8F1] text-gray-600 hover:bg-[#E8EFD9]"
                }`}
              >
                {filter}
                <span className="ml-1">({counts[filter as keyof typeof counts]})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Service Cards */}
        <div className="space-y-4">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="rounded-xl border border-[#E8EDE4] p-5"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0F4E8] text-[#718D16]">
                    <Building2 size={23} />
                  </div>

                  <div>
                    <h4 className="font-semibold text-[#26351E]">
                      {service.name}
                    </h4>

                    <span className="mt-1 inline-block rounded-full bg-[#F0F4E8] px-2.5 py-1 text-[11px] font-medium text-[#536D0D]">
                      {service.category}
                    </span>

                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} />
                        {service.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Phone size={14} />
                        {service.contact}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-gray-500">
                      Services: {service.services}
                    </p>
                  </div>
                </div>

                {/* Status and Actions */}
                <div className="flex flex-wrap items-center gap-2 lg:justify-end">

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                      service.status === "Approved"
                        ? "bg-green-50 text-green-700"
                        : service.status === "Pending"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {service.status}
                  </span>

                  <button
                    title="View service details"
                    onClick={() =>
                      alert(
                        `${service.name}\n${service.services}\n${service.location}`
                      )
                    }
                    className="rounded-lg border border-[#E8EDE4] p-2 text-gray-500 hover:bg-[#F5F8F1]"
                  >
                    <Eye size={17} />
                  </button>

                  {service.status === "Pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(service.id, "Approved")}
                        className="rounded-lg bg-[#718D16] px-3 py-2 text-xs font-semibold text-white hover:bg-[#536D0D]"
                      >
                        Approve
                      </button>

                      <button
                        onClick={() => updateStatus(service.id, "Rejected")}
                        className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                      >
                        Reject
                      </button>
                    </>
                  )}

                  {service.status === "Approved" && (
                    <button
                      onClick={() => updateStatus(service.id, "Rejected")}
                      className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
                    >
                      Suspend
                    </button>
                  )}

                  {service.status === "Rejected" && (
                    <button
                      onClick={() => updateStatus(service.id, "Pending")}
                      className="rounded-lg border border-[#E8EDE4] px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-[#F5F8F1]"
                    >
                      Reconsider
                    </button>
                  )}

                </div>
              </div>
            </div>
          ))}

          {filteredServices.length === 0 && (
            <div className="py-12 text-center">
              <Building2 className="mx-auto mb-3 text-gray-300" size={35} />
              <p className="text-sm font-medium text-gray-600">
                No service providers found.
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Try another search or filter.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
