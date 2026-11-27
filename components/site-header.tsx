"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const nav = [
  { href: "/", label: "Overview" },
  { href: "/chlorine-monitor", label: "Product" },
  { href: "/platform", label: "Platform" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/resources", label: "Resources" },
  { href: "/news", label: "News" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="mx-auto max-w-6xl px-6 pt-8">
      <div className="flex items-center justify-between gap-4">

        {/* Company identity */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/Navy%20Water.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 object-contain"
            priority
          />

          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-wide text-[#123E63]">
              OneStep Technologies
            </div>

            <div className="mt-0.5 text-xs text-slate-500">
              Online Free Chlorine Monitoring
            </div>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-[#F4F7FA] hover:text-[#123E63]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="rounded-lg border border-[#DCE5ED] px-3 py-2 text-sm font-medium text-[#123E63] transition-colors hover:bg-[#F4F7FA] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mt-5 border-t border-[#DCE5ED] pt-4 lg:hidden"
        >
          <div className="flex flex-col">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-slate-600 transition-colors hover:bg-[#F4F7FA] hover:text-[#123E63]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}

      <div className="mt-6 border-t border-[#DCE5ED]" />
    </header>
  );
}