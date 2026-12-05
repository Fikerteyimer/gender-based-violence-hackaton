
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import tsema from "../../app/tsema.jpg";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Report", href: "/report" },
  { name: "Find Support", href: "/support" },
  { name: "Know Your Rights", href: "/rights" },
  { name: "Apply as a Help Provider", href: "/apply" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#7cab05] bg-[#bfff00]">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={tsema}
            alt="TSEMA"
            className="h-12 w-auto object-contain"
          />
          <span className="text-2xl font-extrabold tracking-tight text-[#35451d]">
            #tsema
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${
                pathname === link.href
                  ? "text-[#46551c]"
                  : "text-[#292f1c] hover:text-[#596b20]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">

          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full border border-[#35451d]/30 px-4 py-3 text-sm font-semibold text-[#35451d] transition hover:bg-[#d8f77a]"
          >
            <ShieldCheck size={17} />
            Admin
          </Link>

          <Link
            href="/report"
            className="flex items-center gap-2 rounded-full bg-[#35451d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263416]"
          >
            Get Help
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-[#292f1c] hover:bg-[#cce600] lg:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-[#7cab05] bg-[#bfff00] px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-sm font-semibold ${
                  pathname === link.href
                    ? "text-[#46551c]"
                    : "text-[#292f1c]"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="flex flex-col gap-3 border-t border-[#7cab05] pt-4">

              {/* Correct Admin Login Route */}
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full border border-[#35451d]/30 px-5 py-3 text-sm font-semibold text-[#35451d] transition hover:bg-[#d8f77a]"
              >
                <ShieldCheck size={17} />
                Admin Login
              </Link>

              <Link
                href="/report"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#35451d] px-5 py-3 text-sm font-semibold text-white"
              >
                Get Help
                <ArrowUpRight size={16} />
              </Link>

            </div>
          </div>
        </div>
      )}
    </header>
  );
}
