"use client";

import { useEffect, useState } from "react";
import { BASE_PATH, NAV_LINKS, SITE } from "@/lib/site";

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="relative mx-auto max-w-[1440px] rounded-[32px] border border-ink/[0.06] bg-paper/70 shadow-[0_10px_40px_-18px_rgba(23,20,15,0.25)] backdrop-blur-xl">
        <div className="flex items-center justify-between px-2 py-2 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="group relative grid size-12 place-items-center rounded-full bg-white/70 text-ink ring-1 ring-ink/10 transition-all duration-300 active:scale-95 lg:hidden"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
            >
              <span className="menu-ripple" />
              <span className="menu-ripple [animation-delay:1.2s]" />
            </span>
            {open ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="size-5"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="size-5 transition-transform duration-500 group-hover:-rotate-12"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h10" />
              </svg>
            )}
          </button>

          {/* Logo */}
          <a
            href="#top"
            aria-label="Nexlevr home"
            className="justify-self-center lg:justify-self-start lg:pl-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${BASE_PATH}/nexlevr-mark.png`}
              alt="Nexlevr"
              width={809}
              height={597}
              className="h-9 w-auto invert lg:h-11"
            />
          </a>

          {/* Desktop nav */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-2 rounded-full bg-ink/[0.04] p-1 ring-1 ring-ink/[0.06] lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-current={link.active ? "page" : undefined}
                className={`rounded-full px-5 py-2 text-[17px] leading-6 font-medium transition-colors ${
                  link.active
                    ? "bg-ink text-paper"
                    : "text-ink/65 hover:bg-ink/[0.06] hover:text-ink"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2 justify-self-end">
            <a
              href={SITE.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open nexlevr.app in a new tab"
              className="grid size-12 place-items-center rounded-full bg-ink/[0.05] text-ink ring-1 ring-ink/10 transition-colors hover:bg-ink/10 lg:hidden"
            >
              <ArrowIcon className="size-5 -rotate-45" />
            </a>
            <a
              href="https://cal.com/janeesh"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Schedule a call with Nexlevr"
              className="group hidden items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 text-[17px] leading-6 font-bold text-paper transition-colors hover:bg-[#2a251d] lg:inline-flex"
            >
              Call
              <span className="grid h-9 w-9 place-items-center rounded-full bg-paper text-ink">
                <ArrowIcon className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-45" />
              </span>
            </a>
          </div>
        </div>

        {/* Mobile dropdown */}
        <div
          id="mobile-menu"
          className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <nav
              aria-label="Mobile"
              className={`flex flex-col gap-1 px-3 pb-3 transition-opacity duration-300 ${
                open ? "opacity-100" : "opacity-0"
              }`}
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[17px] font-medium transition-colors ${
                    link.active
                      ? "bg-ink text-paper"
                      : "text-ink/75 hover:bg-ink/[0.05] hover:text-ink"
                  }`}
                >
                  {link.label}
                  <ArrowIcon className="size-4 opacity-60" />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
