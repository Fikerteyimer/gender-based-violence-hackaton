
"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Save,
  CalendarOff,
  Phone,
} from "lucide-react";

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function AvailabilityPage() {
  const [available, setAvailable] = useState(true);

  const [workingDays, setWorkingDays] = useState([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
  ]);

  const [startTime, setStartTime] = useState("08:00");
  const [endTime, setEndTime] = useState("17:00");

  const [emergencyAvailable, setEmergencyAvailable] =
    useState(false);

  const [temporaryUnavailable, setTemporaryUnavailable] =
    useState(false);

  const [unavailableFrom, setUnavailableFrom] = useState("");
  const [unavailableUntil, setUnavailableUntil] = useState("");
  const [reason, setReason] = useState("");

  const [saved, setSaved] = useState(false);

  const toggleDay = (day: string) => {
    setWorkingDays((prev) =>
      prev.includes(day)
        ? prev.filter((item) => item !== day)
        : [...prev, day]
    );

    setSaved(false);
  };

  const handleSave = () => {
    // Backend integration will be added later.
    setSaved(true);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7">

      {/* Heading */}
      <section>
        <h1 className="text-2xl font-bold text-[#26351E]">
          Availability
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your organization's working schedule and service availability.
        </p>
      </section>

      {/* Availability status */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E8EDE4] bg-white p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div
            className={`rounded-xl p-3 ${
              available
                ? "bg-green-50 text-green-600"
                : "bg-red-50 text-red-500"
            }`}
          >
            {available ? (
              <CheckCircle2 size={26} />
            ) : (
              <CalendarOff size={26} />
            )}
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              {available ? "Currently Available" : "Currently Unavailable"}
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              {available
                ? "Your organization can receive new referrals."
                : "Your organization is not accepting new referrals."}
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setAvailable(!available);
            setSaved(false);
          }}
          className={`rounded-xl px-5 py-3 text-sm font-bold transition ${
            available
              ? "bg-red-50 text-red-600 hover:bg-red-100"
              : "bg-[#35451D] text-white hover:bg-[#536D0D]"
          }`}
        >
          {available ? "Set Unavailable" : "Set Available"}
        </button>
      </section>

      {/* Working schedule */}
      <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#EEF3E5] p-3 text-[#536D0D]">
            <CalendarDays size={22} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Working Days
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Select the days your organization provides services.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {weekdays.map((day) => {
            const selected = workingDays.includes(day);

            return (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                className={`flex items-center justify-between rounded-xl border p-4 text-sm font-semibold transition ${
                  selected
                    ? "border-[#B8CC8B] bg-[#F0F5E8] text-[#536D0D]"
                    : "border-[#E8EDE4] bg-white text-gray-500 hover:bg-[#F7F9F4]"
                }`}
              >
                {day}

                {selected && (
                  <CheckCircle2 size={16} />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Working hours */}
      <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#EEF3E5] p-3 text-[#536D0D]">
            <Clock3 size={22} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Working Hours
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Set your regular service operating hours.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#35451D]">
              Opening Time
            </label>

            <input
              type="time"
              value={startTime}
              onChange={(e) => {
                setStartTime(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-[#E8EDE4] bg-[#F7F9F4] px-4 py-3 text-sm outline-none focus:border-[#718D16]"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#35451D]">
              Closing Time
            </label>

            <input
              type="time"
              value={endTime}
              onChange={(e) => {
                setEndTime(e.target.value);
                setSaved(false);
              }}
              className="w-full rounded-xl border border-[#E8EDE4] bg-[#F7F9F4] px-4 py-3 text-sm outline-none focus:border-[#718D16]"
            />
          </div>
        </div>
      </section>

      {/* Emergency availability */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-[#E8EDE4] bg-white p-6 sm:flex-row sm:items-center">
        <div className="flex gap-4">
          <div className="rounded-xl bg-red-50 p-3 text-red-500">
            <Phone size={23} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Emergency Availability
            </h2>

            <p className="mt-1 max-w-lg text-xs leading-5 text-gray-400">
              Indicate whether your organization can respond to urgent
              referrals outside regular working hours.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setEmergencyAvailable(!emergencyAvailable);
            setSaved(false);
          }}
          className={`relative h-7 w-12 shrink-0 rounded-full transition ${
            emergencyAvailable ? "bg-[#718D16]" : "bg-gray-300"
          }`}
          aria-label="Toggle emergency availability"
          aria-pressed={emergencyAvailable}
        >
          <span
            className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
              emergencyAvailable ? "left-6" : "left-1"
            }`}
          />
        </button>
      </section>

      {/* Temporary unavailability */}
      <section className="rounded-2xl border border-[#E8EDE4] bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
            <CalendarOff size={22} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Temporary Unavailability
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Schedule a period when your organization cannot receive referrals.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <label className="flex items-center gap-3 text-sm font-semibold text-[#35451D]">
            <input
              type="checkbox"
              checked={temporaryUnavailable}
              onChange={(e) => {
                setTemporaryUnavailable(e.target.checked);
                setSaved(false);
              }}
              className="h-4 w-4 accent-[#718D16]"
            />
            Schedule temporary unavailability
          </label>
        </div>

        {temporaryUnavailable && (
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#35451D]">
                Unavailable From
              </label>

              <input
                type="date"
                value={unavailableFrom}
                onChange={(e) => {
                  setUnavailableFrom(e.target.value);
                  setSaved(false);
                }}
                className="w-full rounded-xl border border-[#E8EDE4] bg-[#F7F9F4] px-4 py-3 text-sm outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#35451D]">
                Available Again
              </label>

              <input
                type="date"
                value={unavailableUntil}
                onChange={(e) => {
                  setUnavailableUntil(e.target.value);
                  setSaved(false);
                }}
                min={unavailableFrom || undefined}
                className="w-full rounded-xl border border-[#E8EDE4] bg-[#F7F9F4] px-4 py-3 text-sm outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-[#35451D]">
                Additional Information (Optional)
              </label>

              <textarea
                rows={3}
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  setSaved(false);
                }}
                placeholder="Add a short note about your availability..."
                className="w-full resize-none rounded-xl border border-[#E8EDE4] bg-[#F7F9F4] p-4 text-sm outline-none focus:border-[#718D16]"
              />
            </div>
          </div>
        )}
      </section>

      {/* Save */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E8EDE4] bg-white p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <ShieldCheck size={21} className="text-[#718D16]" />

          <p className="text-xs text-gray-500">
            Your availability helps administrators assign suitable providers.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#35451D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#536D0D] sm:w-auto"
        >
          <Save size={17} />
          Save Availability
        </button>
      </div>

      {saved && (
        <div className="flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-700">
          <CheckCircle2 size={18} />
          Availability preferences saved in this session.
        </div>
      )}

      <div className="flex items-start gap-3 rounded-xl bg-[#F0F5E8] p-4">
        <AlertCircle size={19} className="shrink-0 text-[#718D16]" />

        <p className="text-xs leading-5 text-[#64734D]">
          Emergency availability does not guarantee immediate response.
          Providers should only enable it when they have an actual
          emergency response arrangement.
        </p>
      </div>

    </div>
  );
}
