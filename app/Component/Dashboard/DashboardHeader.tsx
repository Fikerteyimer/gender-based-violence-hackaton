
"use client";

import { Bell, Search, ChevronDown } from "lucide-react";

export default function DashboardHeader() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-[#E8EDE4] bg-white px-8">

      {/* Left side */}
      <div>
        <h1 className="text-xl font-bold text-[#26351E]">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's what's happening with Tsema today.
        </p>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl bg-[#F5F8F1] px-4 py-2.5 md:flex">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search reports..."
            className="w-40 bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>

        {/* Notifications */}
        <button
          className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-[#F5F8F1] hover:text-[#718D16]"
          aria-label="Notifications"
        >
          <Bell size={21} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        {/* Profile */}
        <button className="flex items-center gap-3 rounded-xl px-2 py-1.5 transition hover:bg-[#F5F8F1]">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EFD9] text-sm font-bold text-[#536D0D]">
            SA
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-[#26351E]">
              Super Admin
            </p>
            <p className="text-xs text-gray-500">
              Administrator
            </p>
          </div>

          <ChevronDown size={16} className="text-gray-400" />
        </button>

      </div>
    </header>
  );
}
