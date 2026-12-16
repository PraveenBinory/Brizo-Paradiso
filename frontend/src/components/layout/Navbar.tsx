
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center
        justify-between px-6 py-5 lg:px-12"
      >
        {/* Hotel logo */}
        <Link href="/" aria-label={siteConfig.name}>
          <Image
            src="/images/logo.png"
            alt={siteConfig.name}
            width={150}
            height={50}
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm font-medium text-white
                transition-opacity duration-300
                hover:opacity-70"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Booking button */}
        <a
          href={siteConfig.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-white px-6
          py-2.5 text-sm font-semibold text-primary
          transition-colors duration-300
          hover:bg-primary hover:text-white lg:inline-flex"
        >
          Book Now
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="flex h-10 w-10 flex-col items-center
          justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />

          <span
            className={`h-0.5 w-6 bg-white transition-opacity ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />

          <span
            className={`h-0.5 w-6 bg-white transition-transform ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="mx-6 rounded-2xl bg-white p-6
          shadow-lg lg:hidden"
        >
          <ul className="flex flex-col gap-5">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block rounded-full bg-primary
            px-6 py-3 text-center text-sm
            font-semibold text-white"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
