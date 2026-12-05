
"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  FileText,
  Upload,
  HeartHandshake,
  ShieldCheck,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Copy,
} from "lucide-react";
import { useRouter } from "next/navigation";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://gbv-backend-5x51.onrender.com/api/v1";

type SupportOption =
  | "Medical support"
  | "Psychological support"
  | "Legal support"
  | "Other assistance";

const NEED_MAP: Record<SupportOption, string> = {
  "Medical support": "medical",
  "Psychological support": "psychosocial",
  "Legal support": "legal",
  "Other assistance": "protection",
};

export default function PastIncidentForm() {
  const router = useRouter();

  // Evidence files
  const [files, setFiles] = useState<File[]>([]);

  // Privacy and support
  const [anonymous, setAnonymous] = useState(true);
  const [support, setSupport] = useState<SupportOption[]>([]);
  const [consent, setConsent] = useState(false);

  // Incident details
  const [incidentDate, setIncidentDate] = useState("");
  const [locationText, setLocationText] = useState("");
  const [details, setDetails] = useState("");
  const [violenceType, setViolenceType] = useState("");

  // Report information
  const [region, setRegion] = useState("addis-ababa");
  const [language, setLanguage] = useState("am");
  const [contact, setContact] = useState("");
  const [pin, setPin] = useState("");

  // Submission states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [caseCode, setCaseCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const inputStyle =
    "w-full rounded-xl border border-[#b99ac3] bg-[#fdfaff] p-3 text-[#29202a] placeholder:text-gray-500 outline-none transition focus:border-[#80518e] focus:ring-2 focus:ring-[#80518e]/20";

  // Handle evidence selection
  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);

    setFiles((prev) => [...prev, ...selectedFiles]);

    e.target.value = "";
  };

  // Remove selected evidence
  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // Select support categories
  const toggleSupport = (value: SupportOption) => {
    setSupport((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // Read backend response safely
  async function readResponse(response: Response) {
    const responseText = await response.text();

    try {
      return responseText ? JSON.parse(responseText) : {};
    } catch {
      return { message: responseText };
    }
  }

  // Submit report
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setCaseCode("");
    setSuccess(false);

    if (!consent) {
      setError("Please provide consent before submitting your report.");
      return;
    }

    if (support.length === 0) {
      setError("Please select at least one type of support you need.");
      return;
    }

    if (!/^\d{4}$/.test(pin)) {
      setError("Your security PIN must contain exactly 4 digits.");
      return;
    }

    if (!details.trim()) {
      setError("Please describe what happened.");
      return;
    }

    if (!anonymous && !contact.trim()) {
      setError("Please enter your contact number or choose anonymous reporting.");
      return;
    }

    // Convert frontend support selections to backend values.
    const backendNeeds = support.map(
      (item) => NEED_MAP[item] || "protection"
    );

    // Construct report payload using backend field names.
    const payload = {
      needs: backendNeeds,
      region,
      language,
      urgency: "standard",
      details: details.trim(),
      contact: anonymous ? "" : contact.trim(),
      violenceType: violenceType || "Not specified",
      incidentDate: incidentDate || undefined,
      locationText: locationText.trim() || undefined,
      consent: {
        shareWithServices: true,
        contactAllowed: !anonymous && Boolean(contact.trim()),
      },
      pin,
    };

    try {
      setIsSubmitting(true);

      console.log("PAST REPORT REQUEST:", {
        ...payload,
        pin: "[HIDDEN]",
      });

      const response = await fetch(`${API_URL}/reports`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await readResponse(response);

      console.log("PAST REPORT STATUS:", response.status);
      console.log("PAST REPORT RESPONSE:", data);

      if (!response.ok) {
        const message =
          data?.message ||
          data?.error?.message ||
          data?.error ||
          "Failed to submit your report.";

        throw new Error(
          typeof message === "string"
            ? message
            : JSON.stringify(message)
        );
      }

      const generatedCode =
        data?.data?.caseCode ||
        data?.caseCode ||
        data?.data?.report?.caseCode ||
        "";

      if (!generatedCode) {
        throw new Error(
          "The report may have been submitted, but the server did not return a case code. Please check your report before submitting again."
        );
      }

      setCaseCode(generatedCode);
      setSuccess(true);

      // Clear sensitive PIN from component state after submission.
      setPin("");

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (err) {
      console.error("PAST REPORT SUBMISSION ERROR:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while submitting your report."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Copy generated report code
  const copyCaseCode = async () => {
    try {
      await navigator.clipboard.writeText(caseCode);
    } catch {
      setError("Could not copy the case code. Please write it down manually.");
    }
  };

  return (
    <section className="min-h-screen bg-[#fffaf9] px-6 py-12">
      <div className="mx-auto max-w-3xl">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-8 flex items-center gap-2 text-sm text-gray-600 transition hover:text-[#80518e]"
        >
          <ArrowLeft size={18} />
          Back to report options
        </button>

        {/* Success Message */}
        {success && caseCode && (
          <div className="mb-8 rounded-2xl border border-green-200 bg-green-50 p-6">
            <div className="flex items-center gap-3 text-green-800">
              <CheckCircle2 size={26} />
              <h2 className="text-lg font-bold">
                Report submitted successfully
              </h2>
            </div>

            <p className="mt-3 text-sm leading-6 text-green-800">
              Your report has been received. Keep your case code safe.
              You will need it to check your report status later.
            </p>

            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-white p-4">
              <div>
                <p className="text-xs text-gray-500">Your case code</p>
                <p className="mt-1 text-2xl font-bold tracking-wider text-[#35451d]">
                  {caseCode}
                </p>
              </div>

              <button
                type="button"
                onClick={copyCaseCode}
                className="flex items-center gap-2 rounded-lg bg-[#315B42] px-4 py-3 text-sm font-semibold text-white hover:bg-[#244632]"
              >
                <Copy size={16} />
                Copy
              </button>
            </div>

            <p className="mt-4 text-xs leading-5 text-green-800">
              Remember your security PIN as well. You will need both
              your case code and PIN to access your report.
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={20} className="mt-0.5 shrink-0" />
            <p className="flex-1 break-words">{error}</p>

            <button
              type="button"
              onClick={() => setError("")}
              aria-label="Close error"
            >
              <X size={18} />
            </button>
          </div>
        )}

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

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* 01. Incident Details */}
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
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  max={new Date().toISOString().split("T")[0]}
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#29202a]">
                  Where did it happen? (Optional)
                </label>

                <input
                  type="text"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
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
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Describe what happened. Share only what you feel comfortable sharing..."
                  className={`${inputStyle} resize-y p-4`}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#29202a]">
                  Type of violence (Optional)
                </label>

                <select
                  value={violenceType}
                  onChange={(e) => setViolenceType(e.target.value)}
                  className={inputStyle}
                >
                  <option value="">Select a category</option>
                  <option value="Physical violence">Physical violence</option>
                  <option value="Sexual violence">Sexual violence</option>
                  <option value="Emotional or psychological abuse">
                    Emotional or psychological abuse
                  </option>
                  <option value="Economic abuse">Economic abuse</option>
                  <option value="Domestic violence">Domestic violence</option>
                  <option value="Online or digital abuse">
                    Online or digital abuse
                  </option>
                  <option value="Other / Not sure">Other / Not sure</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#29202a]">
                  Region
                </label>

                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className={inputStyle}
                  required
                >
                  <option value="addis-ababa">Addis Ababa</option>
                  <option value="oromia">Oromia</option>
                  <option value="amhara">Amhara</option>
                  <option value="tigray">Tigray</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#29202a]">
                  Preferred language
                </label>

                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className={inputStyle}
                >
                  <option value="am">Amharic</option>
                  <option value="om">Afaan Oromoo</option>
                  <option value="ti">Tigrinya</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          </div>

          {/* 02. Evidence Upload */}
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-xl font-bold text-[#29202a]">
              02. Supporting evidence
            </h2>

            <p className="mb-6 text-sm leading-6 text-gray-600">
              You can select files that may help explain or support
              your report. Providing evidence is optional.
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

            <p className="mt-4 text-xs leading-5 text-amber-700">
              Note: Files are currently selected in the browser only.
              They are not uploaded to the backend because we have not
              connected an evidence-upload endpoint yet.
            </p>
          </div>

          {/* 03. Support Needed */}
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-xl font-bold text-[#29202a]">
              03. What support do you need?
            </h2>

            <p className="mb-6 text-sm text-gray-600">
              Select all the types of support you would like to receive.
            </p>

            <div className="space-y-3">
              {(
                [
                  "Medical support",
                  "Psychological support",
                  "Legal support",
                  "Other assistance",
                ] as SupportOption[]
              ).map((item) => (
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

          {/* 04. Identity and Privacy */}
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
                  Do not include my contact details in this report.
                </span>
              </span>
            </label>

            {!anonymous && (
              <div className="mt-5">
                <label className="mb-2 block text-sm font-medium text-[#29202a]">
                  Phone number
                </label>

                <input
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="e.g. 0911223344"
                  className={inputStyle}
                  required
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
                Your report may contain sensitive information. It should
                only be accessed by authorized personnel for handling
                your report and coordinating the support you request.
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

          {/* 05. Security PIN */}
          <div className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-xl font-bold text-[#29202a]">
              05. Security PIN
            </h2>

            <p className="mb-5 text-sm leading-6 text-gray-600">
              Create a four-digit PIN to securely access your report
              later. Keep it private and do not share it with anyone.
            </p>

            <label className="mb-2 block text-sm font-medium text-[#29202a]">
              Create your 4-digit PIN
            </label>

            <input
              type="password"
              inputMode="numeric"
              autoComplete="new-password"
              maxLength={4}
              minLength={4}
              value={pin}
              onChange={(e) =>
                setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
              }
              placeholder="Enter 4-digit PIN"
              className={inputStyle}
              required
            />

            <p className="mt-2 text-xs text-gray-500">
              Your PIN must contain exactly four numbers.
            </p>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!consent || isSubmitting || success}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#80518e] py-4 font-semibold text-white shadow-sm transition hover:bg-[#693b78] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                Submitting your report...
              </>
            ) : success ? (
              <>
                <CheckCircle2 size={20} />
                Report submitted
              </>
            ) : (
              <>
                <HeartHandshake size={20} />
                Submit report and request support
              </>
            )}
          </button>

          <p className="text-center text-xs leading-5 text-gray-500">
            You are not required to provide your identity or upload
            evidence. Only share what you feel safe sharing.
          </p>
        </form>
      </div>
    </section>
  );
}
