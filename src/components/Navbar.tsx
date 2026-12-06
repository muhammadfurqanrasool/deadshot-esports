"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Crosshair } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "PC & Console Specs", href: "/#specs" },
    { label: "Arenas & Locations", href: "/#locations" },
    { label: "Tournaments", href: "/tournaments" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#070709]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-[#e8192c]/50 bg-black p-0.5 transition group-hover:border-[#e8192c]">
            <Image
              src="/images/logo.png"
              alt="Deadshot Gaming Zone Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div>
            <span className="block font-[family-name:var(--font-display)] text-xl font-bold tracking-wider text-white uppercase">
              DEADSHOT <span className="text-[#e8192c]">ESPORTS</span>
            </span>
            <span className="block text-[11px] font-semibold tracking-[0.22em] text-zinc-400 uppercase">
              Lock.Aim.Game
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 transition hover:text-[#e8192c]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Primary CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-md bg-[#e8192c] px-5 py-2.5 text-sm font-bold tracking-wide text-white uppercase transition hover:bg-[#c81425] glow-red-hover"
          >
            <Crosshair className="h-4 w-4" />
            Book Arena
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="rounded-md border border-zinc-800 p-2 text-zinc-300 md:hidden hover:border-[#e8192c] hover:text-white"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="border-t border-zinc-800 bg-[#0b0b0e] px-4 py-5 md:hidden space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-zinc-200 hover:text-[#e8192c]"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={() => setOpen(false)}
            className="block w-full rounded-md bg-[#e8192c] py-3 text-center text-sm font-bold tracking-wider text-white uppercase"
          >
            Book Your Station
          </Link>
        </div>
      )}
    </header>
  );
}