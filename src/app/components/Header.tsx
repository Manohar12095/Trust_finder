"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface HeaderProps {
  showBack?: boolean;
  subtitle?: string;
}

export default function Header({ showBack = false, subtitle }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="header-bar relative z-50">
        {/* Left: Back button */}
        <div className="w-20">
          {showBack && (
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1 rounded-full bg-gray-100 hover:bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 transition-colors"
            >
              Back
            </Link>
          )}
        </div>

        {/* Center: Logo */}
        <Link href="/" className="flex flex-col items-center flex-1">
          <Image
            src="/images/logo.png"
            alt="TrustMeNot"
            width={120}
            height={60}
            className="hover:scale-105 transition-transform duration-200"
            priority
          />
          {subtitle && (
            <span className="mt-1 text-sm font-medium text-gray-500">{subtitle}</span>
          )}
        </Link>

        {/* Right: Hamburger */}
        <div className="w-20 flex justify-end">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            <span
              className={`h-0.5 w-6 rounded-full bg-gray-800 transition-all duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-gray-800 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-gray-800 transition-all duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-72 p-6 pt-20 shadow-2xl bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col gap-3">
              <Link
                href="/"
                className="rounded-xl px-4 py-3 text-lg font-semibold text-gray-700 hover:bg-indigo-50 hover:text-primary transition-colors flex items-center gap-3"
                onClick={() => setMenuOpen(false)}
              >
                <span>🏠</span> Home
              </Link>
              <Link
                href="/create"
                className="rounded-xl px-4 py-3 text-lg font-semibold text-gray-700 hover:bg-indigo-50 hover:text-primary transition-colors flex items-center gap-3"
                onClick={() => setMenuOpen(false)}
              >
                <span>✨</span> Create Quiz
              </Link>

            </nav>
          </div>
        </div>
      )}
    </>
  );
}
