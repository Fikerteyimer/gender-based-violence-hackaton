
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Building2,
  ClipboardList,
  FolderOpen,
  CalendarDays,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronRight,
} from "lucide-react";

const navLinks = [
  {
    name: "Overview",
    href: "dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Organization Profile",
    href: "dashboard/profile",
    icon: Building2,
  },
  {
    name: "Referral Requests",
    href: "dashboard/referrals",
    icon: ClipboardList,
  },
  {
    name: "Assigned Cases",
    href: "dashboard/cases",
    icon: FolderOpen,
  },
  {
    name: "Availability",
    href: "dashboard/availability",
    icon: CalendarDays,
  },
  {
    name: "Reports",
    href: "dashboard/reports",
    icon: BarChart3,
  },
  {
    name: "Settings",
    href: "dashboard/settings",
    icon: Settings,
  },
];

export default function ProviderDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    router.push("/provider/login");
  };

  const sidebarContent = (
    <>
      <div className="flex h-20 items-center gap-3 border-b border-[#E8EDE4] px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#35451d] text-xl font-bold text-[#bfff00]">
          T
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#35451d]">
            #tsema
          </h2>
          <p className="text-xs text-gray-500">Provider Portal</p>
        </div>
      </div>

      <div className="px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive =
              pathname === link.href ||
              (link.href !== "/provider/dashboard" &&
                pathname.startsWith(link.href));

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#35451d] text-[#bfff00]"
                    : "text-gray-600 hover:bg-[#F1F5EB] hover:text-[#35451d]"
                }`}
              >
                <Icon size={19} />
                <span>{link.name}</span>
                {isActive && (
                  <ChevronRight size={16} className="ml-auto" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto border-t border-[#E8EDE4] p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#F5F8F1]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-[#E8EDE4] bg-white lg:flex">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close sidebar"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <aside className="absolute inset-y-0 left-0 flex w-72 flex-col bg-white shadow-xl">
            <div className="flex justify-end p-3">
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Area */}
      <div className="min-h-screen lg:pl-64">
        {/* Constant Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E8EDE4] bg-white px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg p-2 text-[#35451d] hover:bg-[#F1F5EB] lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <h1 className="text-lg font-bold text-[#35451d]">
                Service Provider Portal
              </h1>
              <p className="hidden text-xs text-gray-500 sm:block">
                Manage your organization and support requests
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Notifications"
              className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-[#F1F5EB] hover:text-[#35451d]"
            >
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-[#35451d] text-sm font-bold text-[#bfff00] sm:flex">
              P
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-[#35451d]">
                Your Organization
              </p>
              <p className="text-xs text-gray-500">Service Provider</p>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
