
"use client";

import { useState } from "react";
import {
  Stethoscope,
  Scale,
  Brain,
  ArrowLeft,
  ArrowRight,
  Upload,
  ShieldCheck,
} from "lucide-react";

const providerTypes = [
  {
    id: "Medical",
    title: "Medical Provider",
    description: "Hospitals, clinics, health centers and medical professionals.",
    icon: Stethoscope,
  },
  {
    id: "Legal",
    title: "Legal Service Provider",
    description: "Lawyers, legal aid organizations and legal support centers.",
    icon: Scale,
  },
  {
    id: "Psychological",
    title: "Psychological Provider",
    description: "Psychologists, counselors and mental health centers.",
    icon: Brain,
  },
];

export default function ApplyPage() {
  const [selectedType, setSelectedType] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Backend submission will be connected later.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F5F9F5] px-5 py-12">
        <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#EFF5E6]">
            <ShieldCheck size={34} className="text-[#536D0D]" />
          </div>
          <h1 className="text-2xl font-bold text-[#35451d]">
            Application Submitted!
          </h1>
          <p className="mt-3 text-sm leading-6 text-gray-600">
            Thank you for applying to become a Tsema service provider.
            Your application will be reviewed by the relevant department.
          </p>
          <p className="mt-4 text-sm font-semibold text-[#718D16]">
            Status: Pending Approval
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setSelectedType("");
            }}
            className="mt-7 rounded-full bg-[#35451d] px-6 py-3 text-sm font-semibold text-white hover:bg-[#263416]"
          >
            Back to application
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F5F9F5] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-4xl">

        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#718D16]">
            Join Tsema
          </span>
          <h1 className="mt-3 text-3xl font-bold text-[#35451d] sm:text-4xl">
            Become a Help Provider
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">
            Help survivors access the support they need. Register your
            professional service or organization for verification.
          </p>
        </div>

        {/* Step 1: Choose provider type */}
        <section className="mb-8">
          <h2 className="mb-2 text-lg font-bold text-[#35451d]">
            1. Select your service category
          </h2>
          <p className="mb-5 text-sm text-gray-500">
            What type of support do you provide?
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {providerTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;

              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setSelectedType(type.id)}
                  className={`rounded-2xl border p-5 text-left transition ${
                    isSelected
                      ? "border-[#718D16] bg-[#EFF5E6] ring-2 ring-[#718D16]"
                      : "border-gray-200 bg-white hover:border-[#9DB56B]"
                  }`}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF5E6] text-[#536D0D]">
                    <Icon size={25} />
                  </div>

                  <h3 className="font-bold text-[#35451d]">
                    {type.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-gray-500">
                    {type.description}
                  </p>

                  <div className="mt-4 text-xs font-semibold text-[#718D16]">
                    {isSelected ? "Selected ✓" : "Select this category →"}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Registration form */}
        {selectedType && (
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="mb-7 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#718D16]">
                  2. Provider information
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#35451d]">
                  {selectedType} Registration
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedType("")}
                className="flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#536D0D]"
              >
                <ArrowLeft size={14} />
                Change category
              </button>
            </div>

            {/* Organization details */}
            <div className="mb-8">
              <h3 className="mb-4 font-bold text-[#35451d]">
                Basic Information
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Organization / Full Name *
                  </label>
                  <input
                    required
                    name="providerName"
                    placeholder="Enter organization or professional name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Contact Person *
                  </label>
                  <input
                    required
                    name="contactPerson"
                    placeholder="Person responsible for contact"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    name="phone"
                    placeholder="+251 9..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="mb-8">
              <h3 className="mb-4 font-bold text-[#35451d]">
                Service Location
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Region *
                  </label>
                  <input
                    required
                    name="region"
                    placeholder="e.g. Addis Ababa"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    City / Sub-city *
                  </label>
                  <input
                    required
                    name="city"
                    placeholder="Enter city or sub-city"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Full Address *
                  </label>
                  <input
                    required
                    name="address"
                    placeholder="Street, building or nearby landmark"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>
              </div>
            </div>

            {/* Professional details */}
            <div className="mb-8">
              <h3 className="mb-4 font-bold text-[#35451d]">
                Professional Details
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {selectedType === "Medical"
                      ? "Medical License / Registration Number *"
                      : selectedType === "Legal"
                      ? "Professional License Number *"
                      : "Professional Qualification / License *"}
                  </label>
                  <input
                    required
                    name="licenseNumber"
                    placeholder="Enter license or registration number"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    min="0"
                    name="experience"
                    placeholder="e.g. 5"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Services Offered *
                  </label>
                  <textarea
                    required
                    name="services"
                    rows={4}
                    placeholder={
                      selectedType === "Medical"
                        ? "e.g. Emergency care, medical examination, treatment..."
                        : selectedType === "Legal"
                        ? "e.g. Legal consultation, representation, legal advice..."
                        : "e.g. Trauma counseling, individual therapy, psychological assessment..."
                    }
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Operating Hours / Availability *
                  </label>
                  <input
                    required
                    name="availability"
                    placeholder="e.g. Monday–Friday, 8:00 AM–5:00 PM"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#718D16]"
                  />
                </div>
              </div>
            </div>

            {/* Documents */}
            <div className="mb-8">
              <h3 className="mb-2 font-bold text-[#35451d]">
                Verification Documents
              </h3>
              <p className="mb-4 text-sm text-gray-500">
                Upload your professional license, credentials or relevant
                organization registration documents.
              </p>

              <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-gray-200 px-5 py-8 text-center transition hover:border-[#718D16] hover:bg-[#F8FAF5]">
                <Upload size={27} className="mb-3 text-[#718D16]" />
                <span className="text-sm font-semibold text-[#35451d]">
                  Upload verification documents
                </span>
                <span className="mt-1 text-xs text-gray-400">
                  PDF, JPG or PNG
                </span>
                <input
                  required
                  type="file"
                  name="documents"
                  accept=".pdf,.jpg,.jpeg,.png"
                  multiple
                  className="mt-4 w-full max-w-xs text-xs text-gray-500"
                />
              </label>
            </div>

            {/* Consent */}
            <label className="mb-6 flex items-start gap-3 text-sm text-gray-600">
              <input
                required
                type="checkbox"
                className="mt-1 accent-[#718D16]"
              />
              <span>
                I confirm that the information provided is accurate and
                authorize Tsema to review my professional credentials
                for verification.
              </span>
            </label>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#35451d] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#263416]"
            >
              Submit Application
              <ArrowRight size={17} />
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              Your application must be reviewed and approved before your
              service can be listed on Tsema.
            </p>
          </form>
        )}

        {!selectedType && (
          <div className="rounded-2xl border border-dashed border-[#C9D5B8] bg-white/60 p-6 text-center">
            <p className="text-sm text-gray-500">
              Select a service category above to begin your registration.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
