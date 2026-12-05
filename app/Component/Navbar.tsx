
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import tsema from "../../app/tsema.jpg";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Report", href: "/report" },
  { name: "Find Support", href: "/support" },
  { name: "Know Your Rights", href: "/rights" },
  { name: "About Us", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#7cab05] bg-[#bfff00]">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">

        {/* Logo and Brand Name */}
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
        <div className="hidden items-center gap-8 md:flex">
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

        {/* Get Help */}
        <Link
          href="/report"
          className="hidden items-center gap-2 rounded-full bg-[#35451d] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263416] md:flex"
        >
          Get Help
          <ArrowUpRight size={16} />
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-[#292f1c] hover:bg-[#cce600] md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-[#7cab05] bg-[#bfff00] px-5 py-5 md:hidden">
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
      )}
    </header>
  );
}
