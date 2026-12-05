
"use client";

import { useState } from "react";
import {
  Bell,
  Lock,
  ShieldCheck,
  User,
  Mail,
  Eye,
  EyeOff,
  Save,
  KeyRound,
  AlertCircle,
} from "lucide-react";

export default function ProviderSettingsPage() {
  const [notifications, setNotifications] = useState({
    newReferrals: true,
    referralUpdates: true,
    emailNotifications: true,
    emergencyAlerts: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const [saved, setSaved] = useState(false);

  const toggleNotification = (
    key: keyof typeof notifications
  ) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));

    setSaved(false);
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !passwords.current ||
      !passwords.new ||
      !passwords.confirm
    ) {
      alert("Please complete all password fields.");
      return;
    }

    if (passwords.new.length < 8) {
      alert("Your new password must contain at least 8 characters.");
      return;
    }

    if (passwords.new !== passwords.confirm) {
      alert("Your new passwords do not match.");
      return;
    }

    alert(
      "Password change requires a secure backend connection. This form is not connected yet."
    );
  };

  const handleSaveNotifications = () => {
    setSaved(true);

    // Notification preferences will be saved to the database
    // when the backend is connected.
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7">

      {/* Header */}
      <section>
        <h1 className="text-2xl font-bold text-[#26351E]">
          Settings
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your account, security, and notifications.
        </p>
      </section>

      {/* Account information */}
      <section className="overflow-hidden rounded-2xl border border-[#E8EDE4] bg-white">
        <div className="flex items-center gap-3 border-b border-[#EEF1E9] p-6">
          <div className="rounded-xl bg-[#EEF3E5] p-3 text-[#536D0D]">
            <User size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Account Information
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Your registered provider account details.
            </p>
          </div>
        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-500">
              Account Type
            </label>

            <div className="rounded-xl bg-[#F7F9F4] px-4 py-3 text-sm text-[#35451D]">
              Service Provider
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-500">
              Account Status
            </label>

            <div className="flex items-center gap-2 rounded-xl bg-[#F0F5E8] px-4 py-3 text-sm font-semibold text-[#536D0D]">
              <ShieldCheck size={17} />
              Approved Provider
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-500">
              Registered Email
            </label>

            <div className="flex items-center gap-2 rounded-xl bg-[#F7F9F4] px-4 py-3 text-sm text-[#35451D]">
              <Mail size={16} className="text-gray-400" />
              provider@example.com
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-500">
              Account Role
            </label>

            <div className="rounded-xl bg-[#F7F9F4] px-4 py-3 text-sm text-[#35451D]">
              Organization Provider
            </div>
          </div>
        </div>
      </section>

      {/* Notifications */}
      <section className="overflow-hidden rounded-2xl border border-[#E8EDE4] bg-white">
        <div className="flex items-center gap-3 border-b border-[#EEF1E9] p-6">
          <div className="rounded-xl bg-[#EEF3E5] p-3 text-[#536D0D]">
            <Bell size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Notification Preferences
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Choose which updates you want to receive.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#EEF1E9] px-6">
          {[
            {
              key: "newReferrals" as const,
              title: "New Referral Requests",
              description: "Get notified when a survivor is referred to your organization.",
            },
            {
              key: "referralUpdates" as const,
              title: "Referral Updates",
              description: "Receive updates when referral information changes.",
            },
            {
              key: "emailNotifications" as const,
              title: "Email Notifications",
              description: "Receive important account updates by email.",
            },
            {
              key: "emergencyAlerts" as const,
              title: "Emergency Alerts",
              description: "Receive urgent notifications requiring immediate attention.",
            },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between gap-4 py-5"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#35451D]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-gray-400">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={notifications[item.key]}
                onClick={() => toggleNotification(item.key)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  notifications[item.key]
                    ? "bg-[#718D16]"
                    : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    notifications[item.key]
                      ? "left-6"
                      : "left-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-[#EEF1E9] bg-[#FAFBF8] p-5 sm:flex-row sm:items-center">
          <p className="text-xs text-gray-400">
            Save your notification preferences.
          </p>

          <button
            onClick={handleSaveNotifications}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#35451D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#536D0D]"
          >
            <Save size={16} />
            Save Preferences
          </button>
        </div>

        {saved && (
          <p className="px-6 pb-4 text-xs font-medium text-[#536D0D]">
            Preferences selected. Database saving will be enabled when the backend is connected.
          </p>
        )}
      </section>

      {/* Change password */}
      <section className="overflow-hidden rounded-2xl border border-[#E8EDE4] bg-white">
        <div className="flex items-center gap-3 border-b border-[#EEF1E9] p-6">
          <div className="rounded-xl bg-[#EEF3E5] p-3 text-[#536D0D]">
            <Lock size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#26351E]">
              Change Password
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Update your account password regularly.
            </p>
          </div>
        </div>

        <form
          onSubmit={handlePasswordChange}
          className="space-y-5 p-6"
        >
          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Current Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={passwords.current}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    current: e.target.value,
                  })
                }
                placeholder="Enter current password"
                className="w-full rounded-xl border border-[#E8EDE4] bg-[#FAFBF8] px-4 py-3 pr-12 text-sm outline-none focus:border-[#718D16]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                aria-label="Toggle current password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              New Password
            </label>

            <div className="relative">
              <input
                type={showNewPassword ? "text" : "password"}
                value={passwords.new}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    new: e.target.value,
                  })
                }
                placeholder="Enter new password"
                className="w-full rounded-xl border border-[#E8EDE4] bg-[#FAFBF8] px-4 py-3 pr-12 text-sm outline-none focus:border-[#718D16]"
              />

              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                aria-label="Toggle new password visibility"
              >
                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <p className="mt-2 text-xs text-gray-400">
              Use at least 8 characters.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Confirm New Password
            </label>

            <input
              type="password"
              value={passwords.confirm}
              onChange={(e) =>
                setPasswords({
                  ...passwords,
                  confirm: e.target.value,
                })
              }
              placeholder="Confirm your new password"
              className="w-full rounded-xl border border-[#E8EDE4] bg-[#FAFBF8] px-4 py-3 text-sm outline-none focus:border-[#718D16]"
            />
          </div>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#35451D] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#536D0D]"
          >
            <KeyRound size={17} />
            Update Password
          </button>
        </form>
      </section>

      {/* Security notice */}
      <section className="flex items-start gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-5">
        <AlertCircle
          size={21}
          className="mt-0.5 shrink-0 text-amber-600"
        />

        <div>
          <h3 className="text-sm font-bold text-amber-900">
            Account Security
          </h3>

          <p className="mt-1 text-xs leading-5 text-amber-800">
            Never share your password or survivor information with
            unauthorized people. Only access referrals assigned to
            your organization.
          </p>
        </div>
      </section>

    </div>
  );
}
