
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Siren,
  Users,
  Brain,
  Scale,
  HeartPulse,
  Settings,
  LogOut,
  ShieldCheck,
  Building2,
} from "lucide-react";

const navigation = [
  {
    title: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
  title: "Service Management",
  href: "/admin/services",
  icon: Building2,
},
  {
    title: "Emergency Reports",
    href: "/admin/emergency",
    icon: Siren,
  },
 
];

const departments = [
  {
    title: "Psychological",
    href: "/admin/psychological",
    icon: Brain,
  },
  {
    title: "Legal",
    href: "/admin/legal",
    icon: Scale,
  },
  {
    title: "Medical",
    href: "/admin/medical",
    icon: HeartPulse,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-[#E8EDE4] bg-white px-5 py-6">

      {/* Logo */}
      <Link href="/admin" className="mb-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#718D16] text-white">
          <ShieldCheck size={23} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-[#26351E]">
            Tsema
          </h1>
          <p className="text-xs text-gray-500">
            Admin Portal
          </p>
        </div>
      </Link>

      {/* Navigation */}
      <div className="flex-1 space-y-7 overflow-y-auto">

        <div>
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Main Menu
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-[#EEF3E5] text-[#536D0D]"
                      : "text-gray-600 hover:bg-[#F5F8F1] hover:text-[#536D0D]"
                  }`}
                >
                  <item.icon size={19} />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Departments
          </p>

          <nav className="space-y-1">
            {departments.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-[#EEF3E5] text-[#536D0D]"
                      : "text-gray-600 hover:bg-[#F5F8F1] hover:text-[#536D0D]"
                  }`}
                >
                  <item.icon size={19} />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Management
          </p>

          <Link
            href="/admin/users"
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
              pathname === "/admin/users"
                ? "bg-[#EEF3E5] text-[#536D0D]"
                : "text-gray-600 hover:bg-[#F5F8F1] hover:text-[#536D0D]"
            }`}
          >
            <Users size={19} />
            Admin Management
          </Link>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-[#E8EDE4] pt-4 space-y-2">

        <Link
          href="/admin/settings"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-600 hover:bg-[#F5F8F1]"
        >
          <Settings size={19} />
          Settings
        </Link>

        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-500 hover:bg-red-50">
          <LogOut size={19} />
          Logout
        </button>

        <div className="mt-3 rounded-xl bg-[#F5F8F1] p-3">
          <p className="text-sm font-semibold text-[#26351E]">
            Super Admin
          </p>
          <p className="text-xs text-gray-500">
            Platform Administrator
          </p>
        </div>

      </div>
    </aside>
  );
}
