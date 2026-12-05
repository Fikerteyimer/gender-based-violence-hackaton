
"use client";

import { useState } from "react";
import {
  UserRound,
  Building2,
  Mail,
  Phone,
  MapPin,
  BriefcaseMedical,
  ShieldCheck,
  Pencil,
  Save,
  X,
  CheckCircle2,
  Globe,
} from "lucide-react";

export default function ProviderProfilePage() {
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "Abebe Kebede",
    organization: "Hope Medical Center",
    email: "hopecenter@example.com",
    phone: "+251 911 234 567",
    location: "Addis Ababa, Ethiopia",
    service: "Medical Assistance",
    description:
      "Providing accessible and compassionate medical support to individuals in need.",
    website: "www.hopemedical.org",
  });

  const handleChange = (
    field: keyof typeof profile,
    value: string
  ) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = () => {
    setEditing(false);
    // Connect this to the backend when provider APIs are ready.
  };

  return (
    <div className="mx-auto max-w-6xl space-y-7">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#26351E]">
            My Profile
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your professional and organization information.
          </p>
        </div>

        {!editing ? (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#35451D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#536D0D]"
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={() => setEditing(false)}
              className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600"
            >
              <X size={16} />
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-[#35451D] px-5 py-3 text-sm font-semibold text-white"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Verification card */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DCE8C9] bg-[#F0F5E8] p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-white p-3 text-[#718D16]">
            <ShieldCheck size={26} />
          </div>

          <div>
            <h2 className="font-bold text-[#35451D]">
              Verified Service Provider
            </h2>
            <p className="mt-1 text-xs text-[#71805D]">
              Your organization has been approved by Tsema administration.
            </p>
          </div>
        </div>

        <span className="flex w-fit items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#536D0D]">
          <CheckCircle2 size={15} />
          Verified
        </span>
      </section>

      {/* Profile information */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* Profile summary */}
        <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6 lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#EEF3E5] text-[#536D0D]">
              <Building2 size={38} />
            </div>

            <h2 className="mt-4 text-lg font-bold text-[#26351E]">
              {profile.organization}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {profile.service}
            </p>

            <span className="mt-4 rounded-full bg-[#EEF3E5] px-3 py-1.5 text-xs font-semibold text-[#536D0D]">
              Approved Provider
            </span>
          </div>

          <div className="mt-7 border-t border-[#EDF0E9] pt-5">
            <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">
              Account Information
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-gray-500">
                <UserRound size={17} />
                <span>{profile.fullName}</span>
              </div>

              <div className="flex items-center gap-3 text-gray-500">
                <Mail size={17} />
                <span className="break-all">{profile.email}</span>
              </div>

              <div className="flex items-center gap-3 text-gray-500">
                <MapPin size={17} />
                <span>{profile.location}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Editable details */}
        <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-[#26351E]">
            Organization Details
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            Your information helps people and administrators identify your organization.
          </p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">

            <Field
              label="Contact Person"
              icon={<UserRound size={16} />}
              value={profile.fullName}
              editing={editing}
              onChange={(v) => handleChange("fullName", v)}
            />

            <Field
              label="Organization Name"
              icon={<Building2 size={16} />}
              value={profile.organization}
              editing={editing}
              onChange={(v) => handleChange("organization", v)}
            />

            <Field
              label="Email Address"
              icon={<Mail size={16} />}
              value={profile.email}
              editing={editing}
              onChange={(v) => handleChange("email", v)}
            />

            <Field
              label="Phone Number"
              icon={<Phone size={16} />}
              value={profile.phone}
              editing={editing}
              onChange={(v) => handleChange("phone", v)}
            />

            <Field
              label="Location"
              icon={<MapPin size={16} />}
              value={profile.location}
              editing={editing}
              onChange={(v) => handleChange("location", v)}
            />

            <Field
              label="Website"
              icon={<Globe size={16} />}
              value={profile.website}
              editing={editing}
              onChange={(v) => handleChange("website", v)}
            />

          </div>

          <div className="mt-6">
            <label className="mb-2 block text-sm font-semibold text-[#35451D]">
              Service Category
            </label>

            {editing ? (
              <select
                value={profile.service}
                onChange={(e) =>
                  handleChange("service", e.target.value)
                }
                className="w-full rounded-xl border border-[#E5E9DF] bg-white px-4 py-3 text-sm outline-none focus:border-[#718D16]"
              >
                <option>Medical Assistance</option>
                <option>Psychological Support</option>
                <option>Legal Assistance</option>
                <option>Shelter and Protection</option>
                <option>Social Support</option>
              </select>
            ) : (
              <div className="flex items-center gap-3 rounded-xl bg-[#F7F9F4] p-4 text-sm text-gray-600">
                <BriefcaseMedical size={17} />
                {profile.service}
              </div>
            )}
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-sm font-semibold text-[#35451D]">
              About Your Organization
            </label>

            <textarea
              disabled={!editing}
              value={profile.description}
              onChange={(e) =>
                handleChange("description", e.target.value)
              }
              rows={4}
              className="w-full resize-none rounded-xl border border-[#E5E9DF] bg-[#F7F9F4] p-4 text-sm leading-6 text-gray-600 outline-none focus:border-[#718D16] disabled:opacity-100"
            />
          </div>
        </section>
      </div>

      {/* Account security note */}
      <section className="flex items-start gap-3 rounded-2xl border border-[#E8EDE4] bg-white p-5">
        <ShieldCheck className="mt-0.5 text-[#718D16]" size={21} />

        <div>
          <h3 className="text-sm font-bold text-[#26351E]">
            Account Security
          </h3>
          <p className="mt-1 text-xs leading-5 text-gray-500">
            Your login credentials are managed separately. You can change
            your password from the Settings section.
          </p>
        </div>
      </section>

    </div>
  );
}

function Field({
  label,
  icon,
  value,
  editing,
  onChange,
}: {
  label: string;
  icon: React.ReactNode;
  value: string;
  editing: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#35451D]">
        {label}
      </label>

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          {icon}
        </span>

        <input
          disabled={!editing}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-[#E5E9DF] bg-[#F7F9F4] py-3 pl-10 pr-3 text-sm text-gray-600 outline-none transition focus:border-[#718D16] disabled:opacity-100"
        />
      </div>
    </div>
  );
}
