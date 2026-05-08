"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#breakfast", label: "Breakfast" },
  { href: "#bowls", label: "Bowls" },
  { href: "#about", label: "About" },
  { href: "#visit", label: "Visit" },
  { href: "#reserve", label: "Reserve" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 bg-white/95 backdrop-blur-sm transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_16px_-8px_rgba(28,28,28,0.12)]" : ""
        }`}
      >
        <div className="max-w-container mx-auto flex items-center justify-between px-5 md:px-8 h-16 md:h-[72px]">
          <a
            href="#top"
            className="font-serif text-blue-door tracking-wide text-[15px] md:text-[17px] leading-none"
          >
            <span className="hidden sm:inline">THE BLUE DOOR CAFE</span>
            <span className="sm:hidden">BLUE DOOR</span>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[12px] font-medium tracking-[0.18em] uppercase text-ink-soft hover:text-blue-door transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#reserve"
            className="hidden md:inline-flex items-center justify-center bg-blue-door hover:bg-blue-door-deep text-white text-[12px] font-medium tracking-[0.18em] uppercase px-5 py-2.5 rounded transition-colors"
          >
            Book a Table
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex items-center justify-center w-11 h-11 -mr-2 text-blue-door"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M4 7 H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M4 12 H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <path d="M4 17 H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        className={`md:hidden fixed inset-0 z-30 bg-white transition-opacity duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div className="pt-24 px-8 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-serif text-3xl text-blue-door py-4 border-b border-frame"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#reserve"
          onClick={() => setOpen(false)}
          className="fixed bottom-5 left-5 right-5 bg-blue-door text-white text-center py-4 rounded text-[13px] font-medium tracking-[0.18em] uppercase"
        >
          Book a Table
        </a>
      </div>
    </>
  );
}
