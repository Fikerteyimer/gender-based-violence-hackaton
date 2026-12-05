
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
} from "lucide-react";
import { useRouter } from "next/navigation";

type RecordingType = "audio" | "video";

type EmergencyReport = {
  id: string;
  type: "Ongoing Incident";
  date: string;
  timestamp: string;
  location: {
    latitude: number;
    longitude: number;
    accuracy: number;
  } | null;
  description: string;
  needs: string[];
  recordingIncluded: boolean;
  recordingType: RecordingType | null;
  locationConsent: boolean;
  recordingConsent: boolean;
  submitConsent: boolean;
  status: "Urgent";
};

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

  const [description, setDescription] = useState("");
  const [recordingConsent, setRecordingConsent] = useState(false);
  const [locationConsent, setLocationConsent] = useState(false);
  const [submitConsent, setSubmitConsent] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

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
    setMessage("");
  };

  // SUBMIT EMERGENCY REPORT
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!submitConsent) {
      setMessage("Please provide consent before submitting.");
      return;
    }

    if (isRecording) {
      setMessage("Please stop your recording before submitting.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      const newReport: EmergencyReport = {
        id: `TSM-${Date.now()}`,
        type: "Ongoing Incident",
        date: new Date().toLocaleString(),
        timestamp: new Date().toISOString(),

        location: locationConsent ? location : null,

        description,

        needs: ["Emergency", "Medical"],

        recordingIncluded: !!recording,
        recordingType: recording ? recordingType : null,

        locationConsent,
        recordingConsent,
        submitConsent,

        status: "Urgent",
      };

      const storedReports = localStorage.getItem("tsema_reports");

      const existingReports: EmergencyReport[] = storedReports
        ? JSON.parse(storedReports)
        : [];

      existingReports.push(newReport);

      localStorage.setItem(
        "tsema_reports",
        JSON.stringify(existingReports)
      );

      // Notify other open browser tabs.
      window.dispatchEvent(new Event("tsema-reports-updated"));

      setMessage(
        `Your emergency report has been submitted successfully. Reference: ${newReport.id}`
      );

      setDescription("");
      setLocation(null);
      setRecording(null);
      setRecordingUrl("");
      setRecordingConsent(false);
      setLocationConsent(false);
      setSubmitConsent(false);
      chunksRef.current = [];
    } catch {
      setMessage(
        "We could not save your report. Please try again when it is safe."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#fffaf9] px-5 py-10 md:px-6">
      <div className="mx-auto max-w-3xl">

        {/* Back */}
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-8 flex items-center gap-2 text-sm text-gray-600 transition hover:text-red-600"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">
            <Siren size={18} />
            Emergency assistance
          </div>

          <h1 className="mb-3 text-3xl font-bold text-[#29202a] md:text-4xl">
            You deserve help.
          </h1>

          <p className="leading-7 text-gray-600">
            If you are experiencing violence right now, you can
            request assistance, share your location and send a
            recording if it is safe to do so.
          </p>
        </div>

        {/* Safety Notice */}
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

          {/* Emergency Description */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <h2 className="mb-2 text-xl font-bold text-[#29202a]">
              01. What is happening?
            </h2>

            <p className="mb-5 text-sm text-gray-600">
              Briefly explain the situation. You can leave this blank
              if you cannot safely type.
            </p>

            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what is happening..."
              className={`${inputStyle} resize-y`}
            />
          </div>

          {/* Location */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-red-50 p-3 text-red-600">
                <MapPin size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#29202a]">
                  02. Share your location
                </h2>
                <p className="text-sm text-gray-600">
                  Help the response team understand where you are.
                </p>
              </div>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e5caca] bg-[#fffafa] p-4 transition hover:border-red-300">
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

              <span className="text-sm leading-6 text-[#29202a]">
                I agree to share my current device location with the
                authorized emergency response team.
              </span>
            </label>

            <button
              type="button"
              onClick={shareLocation}
              disabled={!locationConsent || locationLoading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-red-300 bg-[#fffafa] py-3 font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Navigation size={18} />
              {locationLoading
                ? "Getting location..."
                : "Get my current location"}
            </button>

            {location && (
              <div className="mt-4 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
                <p className="font-semibold">
                  <MapPin size={16} className="mr-1 inline" />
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

            <p className="mt-3 text-xs leading-5 text-gray-500">
              This captures your location once. Continuous live location
              sharing will require a separate backend feature.
            </p>
          </div>

          {/* Recording */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-red-50 p-3 text-red-600">
                <Video size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#29202a]">
                  03. Record evidence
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
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 font-medium transition ${
                  recordingType === "audio"
                    ? "border-red-400 bg-[#fff1f1] text-red-600"
                    : "border-[#e5caca] bg-[#fffafa] text-gray-700 hover:border-red-300"
                }`}
              >
                <Mic size={19} />
                Audio
              </button>

              <button
                type="button"
                disabled={isRecording || !!recording}
                onClick={() => setRecordingType("video")}
                className={`flex items-center justify-center gap-2 rounded-xl border p-4 font-medium transition ${
                  recordingType === "video"
                    ? "border-red-400 bg-[#fff1f1] text-red-600"
                    : "border-[#e5caca] bg-[#fffafa] text-gray-700 hover:border-red-300"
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

              <span className="text-sm leading-6 text-[#29202a]">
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
                className={`flex w-full items-center justify-center gap-3 rounded-xl py-4 font-semibold text-white transition ${
                  isRecording
                    ? "bg-gray-800 hover:bg-gray-900"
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
                  Recording completed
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
                  className="flex items-center gap-2 text-sm font-medium text-red-600 transition hover:text-red-800"
                >
                  <Trash2 size={17} />
                  Delete recording
                </button>
              </div>
            )}
          </div>

          {/* Consent */}
          <div className="rounded-2xl border border-[#efdada] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-4 flex items-center gap-2 text-red-600">
              <ShieldCheck size={22} />
              <h2 className="text-xl font-bold text-[#29202a]">
                04. Privacy and consent
              </h2>
            </div>

            <p className="mb-5 text-sm leading-6 text-gray-700">
              Your report and any recording or location you choose
              to provide contain sensitive information. They should
              only be accessible to authorized emergency response
              personnel for handling your request.
            </p>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e5caca] bg-[#fffafa] p-4">
              <input
                type="checkbox"
                required
                checked={submitConsent}
                onChange={(e) => setSubmitConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-red-600"
              />

              <span className="text-sm leading-6 text-[#29202a]">
                I consent to submitting my emergency request and
                sharing the information I have chosen to provide.
              </span>
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!submitConsent || isRecording || isSubmitting}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-red-600 py-5 text-lg font-bold text-white shadow-sm transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Siren size={23} />
            {isSubmitting
              ? "Submitting..."
              : "Request emergency assistance"}
          </button>

          {message && (
            <p
              role="status"
              className="rounded-xl border border-red-200 bg-[#fff1f1] p-4 text-center text-sm leading-6 text-red-700"
            >
              {message}
            </p>
          )}

          <p className="text-center text-xs leading-5 text-gray-500">
            You can request assistance without recording or sharing
            your location. Your safety comes first.
          </p>

        </form>
      </div>
    </section>
  );
}
