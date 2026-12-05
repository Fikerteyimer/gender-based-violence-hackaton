
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  FileText,
  Upload,
  HeartHandshake,
  ShieldCheck,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function PastIncidentForm() {
  const router = useRouter();

  const [files, setFiles] = useState<File[]>([]);
  const [anonymous, setAnonymous] = useState(true);
  const [support, setSupport] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    setFiles((prev) => [...prev, ...selectedFiles]);
    e.target.value = "";
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleSupport = (value: string) => {
    setSupport((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const inputStyle =
    "w-full rounded-xl border border-[#b99ac3] bg-[#fdfaff] p-3 text-[#29202a] placeholder:text-gray-500 outline-none transition focus:border-[#80518e] focus:ring-2 focus:ring-[#80518e]/20";

  return (
    <section className="min-h-screen bg-[#fffaf9] px-6 py-12">
      <div className="mx-auto max-w-3xl">

        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-8 flex items-center gap-2 text-sm text-gray-600 transition hover:text-[#80518e]"
        >
          <ArrowLeft size={18} />
          Back to report options
        </button>

        {/* Header */}
        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 text-sm font-medium text-[#80518e]">
            <FileText size={17} />
            Past incident report
          </div>

          <h1 className="mb-3 text-3xl font-bold text-[#29202a] md:text-4xl">
            We're here to listen.
          </h1>

          <p className="leading-7 text-gray-600">
            Share what happened at your own pace. You can provide
            supporting evidence and request the assistance you need.
            You are in control of what you share.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!consent) return;
            alert("Form interface ready. Backend submission comes next.");
          }}
          className="space-y-8"
        >

          {/* Incident Details */}
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-6 text-xl font-bold text-[#29202a]">
              01. Incident details
            </h2>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#29202a]">
                  When did it happen? (Optional)
                </label>
                <input
                  type="date"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#29202a]">
                  Where did it happen? (Optional)
                </label>
                <input
                  type="text"
                  placeholder="City, area, or other location details"
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#29202a]">
                  What happened?
                </label>
                <textarea
                  required
                  rows={6}
                  placeholder="Describe what happened. Share only what you feel comfortable sharing..."
                  className={`${inputStyle} resize-y p-4`}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#29202a]">
                  Type of violence (Optional)
                </label>
                <select className={inputStyle}>
                  <option value="">Select a category</option>
                  <option>Physical violence</option>
                  <option>Sexual violence</option>
                  <option>Emotional or psychological abuse</option>
                  <option>Economic abuse</option>
                  <option>Domestic violence</option>
                  <option>Online or digital abuse</option>
                  <option>Other / Not sure</option>
                </select>
              </div>
            </div>
          </div>

          {/* Evidence Upload */}
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-xl font-bold text-[#29202a]">
              02. Supporting evidence
            </h2>

            <p className="mb-6 text-sm leading-6 text-gray-600">
              You can upload any files that may help explain or
              support your report. Providing evidence is optional.
            </p>

            <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-[#b99ac3] bg-[#f8f0fa] p-8 text-center transition hover:border-[#80518e] hover:bg-purple-50">
              <Upload size={30} className="mb-3 text-[#80518e]" />

              <span className="font-semibold text-[#80518e]">
                Upload supporting files
              </span>

              <span className="mt-2 text-xs text-gray-600">
                Photos, videos, audio, PDFs and documents
              </span>

              <input
                type="file"
                multiple
                accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.txt"
                onChange={handleFiles}
                className="hidden"
              />
            </label>

            {files.length > 0 && (
              <div className="mt-5 space-y-3">
                <p className="text-sm font-semibold text-gray-700">
                  Selected files ({files.length})
                </p>

                {files.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center justify-between rounded-lg border border-purple-100 bg-[#fdfaff] p-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-gray-800">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFile(index)}
                      className="ml-3 text-red-500 transition hover:text-red-700"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Support Needed */}
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-xl font-bold text-[#29202a]">
              03. What support do you need?
            </h2>

            <p className="mb-6 text-sm text-gray-600">
              Select all the types of support you would like to receive.
            </p>

            <div className="space-y-3">
              {[
                "Medical support",
                "Psychological support",
                "Legal support",
                "Other assistance",
              ].map((item) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#d3bfd9] bg-[#fdfaff] p-4 transition hover:border-[#80518e] hover:bg-purple-50"
                >
                  <input
                    type="checkbox"
                    checked={support.includes(item)}
                    onChange={() => toggleSupport(item)}
                    className="h-4 w-4 accent-[#80518e]"
                  />

                  <span className="text-sm font-medium text-[#29202a]">
                    {item}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Identity and Privacy */}
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-5 text-xl font-bold text-[#29202a]">
              04. Your privacy
            </h2>

            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={anonymous}
                onChange={(e) => setAnonymous(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#80518e]"
              />

              <span>
                <span className="block font-semibold text-[#29202a]">
                  Submit anonymously
                </span>
                <span className="mt-1 block text-sm leading-6 text-gray-600">
                  Do not include my name or contact details in this report.
                </span>
              </span>
            </label>

            {!anonymous && (
              <div className="mt-5 space-y-4">
                <input
                  type="text"
                  placeholder="Your name (Optional)"
                  className={inputStyle}
                />

                <input
                  type="tel"
                  placeholder="Phone number (Optional)"
                  className={inputStyle}
                />
              </div>
            )}

            <div className="mt-7 rounded-xl border border-purple-100 bg-[#f8f0fa] p-5">
              <div className="mb-3 flex items-center gap-2 text-[#80518e]">
                <ShieldCheck size={20} />
                <span className="font-semibold">
                  Consent and information sharing
                </span>
              </div>

              <p className="mb-4 text-sm leading-6 text-gray-700">
                Your report and any uploaded evidence may contain sensitive
                information. They should only be accessed by authorized
                personnel for handling your report and coordinating
                the support you request.
              </p>

              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#80518e]"
                />

                <span className="text-sm leading-6 text-gray-700">
                  I understand how my information will be used and
                  consent to submitting this report.
                </span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!consent}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#80518e] py-4 font-semibold text-white shadow-sm transition hover:bg-[#693b78] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <HeartHandshake size={20} />
            Submit report and request support
          </button>

          <p className="text-center text-xs leading-5 text-gray-500">
            You are not required to upload evidence or provide your identity.
            Only share what you feel safe sharing.
          </p>

        </form>
      </div>
    </section>
  );
}
