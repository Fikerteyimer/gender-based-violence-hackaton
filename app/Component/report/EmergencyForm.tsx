
"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Siren,
  MapPin,
  Navigation,
  Mic,
  Video,
  Square,
  Trash2,
  ShieldCheck,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { useRouter } from "next/navigation";

const API_URL = "https://gbv-backend-5x51.onrender.com/api/v1";

type RecordingType = "audio" | "video";

const NEED_OPTIONS = [
  { value: "medical", label: "Medical assistance" },
  { value: "legal", label: "Legal assistance" },
  { value: "psychological", label: "Psychological support" },
];

export default function EmergencyForm() {
  const router = useRouter();

  const [recordingType, setRecordingType] =
    useState<RecordingType>("audio");

  const [isRecording, setIsRecording] = useState(false);
  const [recording, setRecording] = useState<Blob | null>(null);
  const [recordingUrl, setRecordingUrl] = useState("");

  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null>(null);

  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState("");

  // Backend report fields
  const [description, setDescription] = useState("");
  const [contact, setContact] = useState("");
  const [pin, setPin] = useState("");
  const [region, setRegion] = useState("addis-ababa");
  const [language, setLanguage] = useState("am");
  const [violenceType, setViolenceType] = useState("Physical violence");

  // Date values are initialized in the browser after mounting.
  const [incidentDate, setIncidentDate] = useState("");
  const [todayDate, setTodayDate] = useState("");

  const [locationText, setLocationText] = useState("");

  const [needs, setNeeds] = useState<string[]>(["medical"]);

  const [recordingConsent, setRecordingConsent] = useState(false);
  const [locationConsent, setLocationConsent] = useState(false);
  const [contactAllowed, setContactAllowed] = useState(false);
  const [submitConsent, setSubmitConsent] = useState(false);

  const [message, setMessage] = useState("");
  const [caseCode, setCaseCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // Initialize the current date in the browser.
  useEffect(() => {
    const currentDate = new Date().toISOString().split("T")[0];

    setTodayDate(currentDate);
    setIncidentDate(currentDate);
  }, []);

  // Stop media streams and release recording URLs when appropriate.
  useEffect(() => {
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());

      if (recordingUrl) {
        URL.revokeObjectURL(recordingUrl);
      }
    };
  }, [recordingUrl]);

  const inputStyle =
    "w-full rounded-xl border border-[#d9a3a3] bg-[#fffafa] p-4 text-[#29202a] placeholder:text-gray-500 outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-500/20";

  // SELECT SUPPORT NEEDS
  const toggleNeed = (value: string) => {
    setNeeds((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    );
  };

  // GET LOCATION
  const shareLocation = () => {
    if (!locationConsent) {
      setLocationError("Please agree to location sharing first.");
      return;
    }

    if (!navigator.geolocation) {
      setLocationError("Location is not supported by this browser.");
      return;
    }

    setLocationLoading(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });

        setLocationLoading(false);
      },
      () => {
        setLocationError(
          "Unable to access your location. Check your device permissions."
        );
        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // START RECORDING
  const startRecording = async () => {
    if (!recordingConsent) {
      setMessage("Please agree before recording.");
      return;
    }

    try {
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        setMessage("Recording is not supported by this browser.");
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia(
        recordingType === "audio"
          ? { audio: true }
          : { audio: true, video: true }
      );

      streamRef.current = stream;
      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType,
        });

        setRecording(blob);
        setRecordingUrl(URL.createObjectURL(blob));

        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      };

      recorder.start();
      setIsRecording(true);
      setMessage("");
    } catch {
      setMessage(
        "Could not access your microphone or camera. Check browser permissions."
      );
    }
  };

  // STOP RECORDING
  const stopRecording = () => {
    if (recorderRef.current?.state === "recording") {
      recorderRef.current.stop();
    }

    setIsRecording(false);
  };

  // DELETE RECORDING
  const deleteRecording = () => {
    if (recordingUrl) {
      URL.revokeObjectURL(recordingUrl);
    }

    setRecording(null);
    setRecordingUrl("");
    chunksRef.current = [];
  };

  // SUBMIT REPORT TO BACKEND DATABASE
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage("");
    setCaseCode("");

    if (!submitConsent) {
      setMessage("Please provide consent before submitting.");
      return;
    }

    if (!contact.trim()) {
      setMessage("Please enter your contact number.");
      return;
    }

    if (!/^\d{4}$/.test(pin)) {
      setMessage("Your security PIN must contain exactly 4 digits.");
      return;
    }

    if (needs.length === 0) {
      setMessage("Please select at least one support need.");
      return;
    }

    if (isRecording) {
      setMessage("Please stop your recording before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      const reportData = {
        needs,
        region,
        language,
        urgency: "urgent",
        details: description,
        contact: contact.trim(),
        violenceType,
        incidentDate,
        locationText,
        gpsCoordinates: location
          ? {
              lat: location.latitude,
              lng: location.longitude,
            }
          : undefined,
        consent: {
          shareWithServices: submitConsent,
          contactAllowed,
        },
        pin,
      };

      const response = await fetch(`${API_URL}/reports`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reportData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message ||
            result.error ||
            "Unable to submit your emergency report."
        );
      }

      // Read the reference returned by the backend.
      const returnedCaseCode =
        result.caseCode ||
        result.data?.caseCode ||
        result.report?.caseCode ||
        result.data?.report?.caseCode;

      setCaseCode(returnedCaseCode || "");

      setMessage(
        result.message ||
          "Your emergency report has been submitted successfully."
      );

      // Reset form after successful database submission.
      setDescription("");
      setContact("");
      setPin("");
      setLocation(null);
      setLocationText("");
      setNeeds(["medical"]);
      setIncidentDate(todayDate);
      setRecording(null);

      if (recordingUrl) {
        URL.revokeObjectURL(recordingUrl);
        setRecordingUrl("");
      }

      setRecordingConsent(false);
      setLocationConsent(false);
      setContactAllowed(false);
      setSubmitConsent(false);
      setLocationError("");
      chunksRef.current = [];

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#fffaf9] px-5 py-10 md:px-6">
      <div className="mx-auto max-w-3xl">

        <button
          type="button"
          onClick={() => router.back()}
          className="mb-8 flex items-center gap-2 text-sm text-gray-600 hover:text-red-600"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
            <Siren size={18} />
            Emergency assistance
          </div>

          <h1 className="mb-3 text-3xl font-bold text-[#29202a] md:text-4xl">
            You deserve help.
          </h1>

          <p className="leading-7 text-gray-600">
            If you are experiencing violence right now, request
            assistance and share the information necessary to
            connect you with support.
          </p>
        </div>

        <div className="mb-8 flex gap-3 rounded-xl border border-red-200 bg-[#fff1f1] p-5">
          <AlertTriangle className="mt-1 shrink-0 text-red-600" size={22} />

          <div>
            <h3 className="font-semibold text-red-800">
              Your immediate safety comes first
            </h3>
            <p className="mt-1 text-sm leading-6 text-red-700">
              Do not risk your safety to record evidence. If possible,
              move to a safe place and contact local emergency services.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">

          {/* INCIDENT DETAILS */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-5 text-xl font-bold text-[#29202a]">
              01. What is happening?
            </h2>

            <div className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Type of violence
                </label>

                <select
                  value={violenceType}
                  onChange={(e) => setViolenceType(e.target.value)}
                  className={inputStyle}
                >
                  <option>Physical violence</option>
                  <option>Sexual violence</option>
                  <option>Emotional violence</option>
                  <option>Psychological violence</option>
                  <option>Economic violence</option>
                  <option>Domestic violence</option>
                  <option>Online harassment</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Incident date
                </label>

                <input
                  type="date"
                  value={incidentDate}
                  max={todayDate || undefined}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Describe what is happening
                </label>

                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your situation..."
                  className={`${inputStyle} resize-y`}
                />
              </div>
            </div>
          </div>

          {/* SUPPORT NEEDS */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-xl font-bold text-[#29202a]">
              02. What support do you need?
            </h2>

            <p className="mb-5 text-sm text-gray-600">
              Select all the services you need.
            </p>

            <div className="space-y-3">
              {NEED_OPTIONS.map((need) => (
                <label
                  key={need.value}
                  className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#e5caca] bg-[#fffafa] p-4"
                >
                  <input
                    type="checkbox"
                    checked={needs.includes(need.value)}
                    onChange={() => toggleNeed(need.value)}
                    className="h-4 w-4 accent-red-600"
                  />

                  <span className="text-sm font-medium">
                    {need.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* CONTACT AND REGION */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-5 text-xl font-bold text-[#29202a]">
              03. Contact and location details
            </h2>

            <div className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Contact number
                </label>

                <input
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="e.g. 0911223344"
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Region
                </label>

                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className={inputStyle}
                >
                  <option value="addis-ababa">Addis Ababa</option>
                  <option value="afar">Afar</option>
                  <option value="amhara">Amhara</option>
                  <option value="oromia">Oromia</option>
                  <option value="sidama">Sidama</option>
                  <option value="somali">Somali</option>
                  <option value="tigray">Tigray</option>
                  <option value="south-ethiopia">South Ethiopia</option>
                  <option value="central-ethiopia">Central Ethiopia</option>
                  <option value="south-west-ethiopia">
                    South West Ethiopia
                  </option>
                  <option value="harari">Harari</option>
                  <option value="dire-dawa">Dire Dawa</option>
                  <option value="benishangul-gumuz">
                    Benishangul-Gumuz
                  </option>
                  <option value="gambela">Gambela</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Preferred language
                </label>

                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className={inputStyle}
                >
                  <option value="am">Amharic</option>
                  <option value="en">English</option>
                  <option value="om">Afan Oromo</option>
                  <option value="ti">Tigrinya</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Location description
                </label>

                <input
                  type="text"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder="e.g. Bole, near the airport"
                  className={inputStyle}
                />
              </div>
            </div>
          </div>

          {/* GPS LOCATION */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-red-50 p-3 text-red-600">
                <MapPin size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#29202a]">
                  04. Share your GPS location
                </h2>

                <p className="text-sm text-gray-600">
                  Help emergency responders locate you.
                </p>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e5caca] bg-[#fffafa] p-4">
              <input
                type="checkbox"
                checked={locationConsent}
                onChange={(e) => {
                  setLocationConsent(e.target.checked);
                  setLocation(null);
                  setLocationError("");
                }}
                className="mt-1 h-4 w-4 accent-red-600"
              />

              <span className="text-sm leading-6">
                I agree to share my current device location.
              </span>
            </label>

            <button
              type="button"
              onClick={shareLocation}
              disabled={!locationConsent || locationLoading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-red-300 bg-[#fffafa] py-3 font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              {locationLoading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <Navigation size={18} />
              )}

              {locationLoading
                ? "Getting location..."
                : "Get my current location"}
            </button>

            {location && (
              <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                <p className="font-semibold">
                  Location captured
                </p>

                <p className="mt-2">
                  Latitude: {location.latitude.toFixed(6)}
                </p>

                <p>
                  Longitude: {location.longitude.toFixed(6)}
                </p>

                <p>
                  Accuracy: approximately {Math.round(location.accuracy)} metres
                </p>
              </div>
            )}

            {locationError && (
              <p className="mt-3 text-sm text-red-600">
                {locationError}
              </p>
            )}
          </div>

          {/* RECORDING */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-red-50 p-3 text-red-600">
                <Video size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#29202a]">
                  05. Record evidence
                </h2>

                <p className="text-sm text-gray-600">
                  Optional audio or video recording.
                </p>
              </div>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                disabled={isRecording || !!recording}
                onClick={() => setRecordingType("audio")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 font-medium ${
                  recordingType === "audio"
                    ? "border-red-400 bg-[#fff1f1] text-red-600"
                    : "border-[#e5caca] text-gray-700"
                }`}
              >
                <Mic size={19} />
                Audio
              </button>

              <button
                type="button"
                disabled={isRecording || !!recording}
                onClick={() => setRecordingType("video")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 font-medium ${
                  recordingType === "video"
                    ? "border-red-400 bg-[#fff1f1] text-red-600"
                    : "border-[#e5caca] text-gray-700"
                }`}
              >
                <Video size={19} />
                Video
              </button>
            </div>

            <label className="mb-5 flex cursor-pointer items-start gap-3 rounded-xl border border-[#e5caca] bg-[#fffafa] p-4">
              <input
                type="checkbox"
                checked={recordingConsent}
                onChange={(e) => setRecordingConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-red-600"
              />

              <span className="text-sm leading-6">
                I understand that my microphone
                {recordingType === "video" ? " and camera" : ""}
                will be accessed to create a recording, and I choose
                to record if it is safe.
              </span>
            </label>

            {!recording && (
              <button
                type="button"
                onClick={isRecording ? stopRecording : startRecording}
                className={`flex w-full items-center justify-center gap-3 rounded-xl py-4 font-semibold text-white ${
                  isRecording
                    ? "bg-gray-800"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {isRecording ? (
                  <>
                    <Square size={19} />
                    Stop recording
                  </>
                ) : (
                  <>
                    {recordingType === "audio" ? (
                      <Mic size={20} />
                    ) : (
                      <Video size={20} />
                    )}
                    Start {recordingType} recording
                  </>
                )}
              </button>
            )}

            {recording && (
              <div className="space-y-4 rounded-xl border border-[#e5caca] bg-[#fffafa] p-4">
                <p className="font-semibold text-green-700">
                  Recording completed (local preview only)
                </p>

                {recordingType === "audio" ? (
                  <audio src={recordingUrl} controls className="w-full" />
                ) : (
                  <video
                    src={recordingUrl}
                    controls
                    playsInline
                    className="max-h-72 w-full rounded-lg"
                  />
                )}

                <button
                  type="button"
                  onClick={deleteRecording}
                  className="flex items-center gap-2 text-sm font-medium text-red-600"
                >
                  <Trash2 size={17} />
                  Delete recording
                </button>
              </div>
            )}
          </div>

          {/* SECURITY PIN */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-xl font-bold text-[#29202a]">
              06. Create your security PIN
            </h2>

            <p className="mb-5 text-sm leading-6 text-gray-600">
              This PIN will help you securely look up or delete
              your report later. Keep it private.
            </p>

            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              minLength={4}
              pattern="[0-9]{4}"
              value={pin}
              onChange={(e) =>
                setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
              }
              placeholder="Enter 4-digit PIN"
              required
              className={inputStyle}
            />
          </div>

          {/* CONSENT */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-4 flex items-center gap-2 text-red-600">
              <ShieldCheck size={22} />

              <h2 className="text-xl font-bold text-[#29202a]">
                07. Privacy and consent
              </h2>
            </div>

            <label className="mb-4 flex cursor-pointer items-start gap-3 rounded-xl border border-[#e5caca] bg-[#fffafa] p-4">
              <input
                type="checkbox"
                checked={contactAllowed}
                onChange={(e) => setContactAllowed(e.target.checked)}
                className="mt-1 h-4 w-4 accent-red-600"
              />

              <span className="text-sm leading-6">
                I allow authorized responders to contact me using
                the contact information I provided.
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e5caca] bg-[#fffafa] p-4">
              <input
                type="checkbox"
                required
                checked={submitConsent}
                onChange={(e) => setSubmitConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-red-600"
              />

              <span className="text-sm leading-6">
                I consent to submitting this report and sharing
                the information I have chosen with authorized
                support services.
              </span>
            </label>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={!submitConsent || isRecording || isSubmitting}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 py-5 text-lg font-bold text-white shadow-sm hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={22} className="animate-spin" />
                Submitting report...
              </>
            ) : (
              <>
                <Siren size={23} />
                Request emergency assistance
              </>
            )}
          </button>

          {message && (
            <div
              role="status"
              className="rounded-xl border border-red-200 bg-[#fff1f1] p-4 text-center text-sm leading-6 text-red-700"
            >
              {message}

              {caseCode && (
                <div className="mt-4 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800">
                  <p className="font-semibold">
                    Your report reference
                  </p>

                  <p className="mt-2 text-xl font-bold">
                    {caseCode}
                  </p>

                  <p className="mt-2 text-xs">
                    Keep this reference and your PIN safe.
                  </p>
                </div>
              )}
            </div>
          )}

          <p className="text-center text-xs leading-5 text-gray-500">
            You can request assistance without recording or sharing
            your GPS location. Your safety comes first.
          </p>

        </form>
      </div>
    </section>
  );
}
