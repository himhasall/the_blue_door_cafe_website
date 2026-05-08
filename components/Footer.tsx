import { BlueDoor } from "./Art";

export default function Footer() {
  return (
    <footer className="bg-navy text-white py-16 md:py-20">
      <div className="max-w-container mx-auto px-6 text-center">
        <div className="flex justify-center mb-5">
          <BlueDoor width={36} color="#ffffff" accent="#F5DCC8" />
        </div>

        <h2 className="font-serif leading-tight"
            style={{ fontSize: "clamp(32px, 5.5vw, 48px)" }}>
          The Blue Door Cafe
        </h2>
        <p className="text-white/70 text-[14px] tracking-wide mt-3">
          Healthy Breakfast &amp; Bowls · Khan Market, Delhi
        </p>

        {/* Social */}
        <div className="flex justify-center gap-5 mt-7">
          <a
            href="https://www.instagram.com/thebluedoorcafe/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6"/>
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6"/>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
            </svg>
          </a>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.7c0-.9.3-1.4 1.5-1.4h1.6V4.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H8v3h2.5V21h3Z"/>
            </svg>
          </a>
        </div>

        <div className="mt-8 text-white/75 text-[14px] space-y-1">
          <p>
            <a href="mailto:tbdc66@gmail.com" className="hover:text-white">tbdc66@gmail.com</a>
            <span className="mx-2 text-white/35">·</span>
            <a href="tel:+919910005124" className="hover:text-white">+91 99100 05124</a>
          </p>
          <p>66, Middle Lane, Khan Market, New Delhi – 110003</p>
        </div>

        <div className="mt-10 pt-7 border-t border-white/15 text-white/50 text-[12px] flex flex-col md:flex-row justify-between gap-2">
          <p>© 2026 The Blue Door Cafe. All rights reserved.</p>
          <p className="text-white/40">Website by [Your Name]</p>
        </div>
      </div>
    </footer>
  );
}
