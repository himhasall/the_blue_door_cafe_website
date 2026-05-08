"use client";

import { useState } from "react";

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section
      id="reserve"
      className="relative bg-blue-door text-white py-16 md:py-24 overflow-hidden"
    >
      {/* Subtle texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #ffffff 0%, transparent 40%), radial-gradient(circle at 80% 70%, #ffffff 0%, transparent 45%)",
        }}
      />

      <div className="relative max-w-container mx-auto px-6">
        <div className="text-center mb-12 md:mb-14">
          <h2 className="font-serif leading-tight"
              style={{ fontSize: "clamp(28px, 4.5vw, 40px)" }}>
            Book Your Table
          </h2>
          <p className="text-white/80 mt-4 text-[15px] max-w-[520px] mx-auto leading-[1.7]">
            We only have 7–8 tables — booking ahead is a good idea, especially on weekends.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="bg-white/10 border border-white/25 rounded p-8 text-center backdrop-blur-sm">
                <div className="text-3xl mb-2" aria-hidden="true">✓</div>
                <h3 className="font-serif text-[22px] mb-2">Booked!</h3>
                <p className="text-white/85 text-[15px]">
                  We'll confirm your reservation within 30 minutes.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Date" required>
                    <input
                      type="date"
                      required
                      className="form-input"
                    />
                  </Field>
                  <Field label="Time" required>
                    <select required className="form-input" defaultValue="">
                      <option value="" disabled>Select a slot</option>
                      <option>Breakfast (7:30 AM – 11:00 AM)</option>
                      <option>Lunch (12:00 PM – 3:00 PM)</option>
                      <option>Evening (4:00 PM – 7:00 PM)</option>
                      <option>Night (8:00 PM – 11:30 PM)</option>
                    </select>
                  </Field>
                </div>

                <Field label="Guests" required>
                  <select required className="form-input" defaultValue="2">
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "guest" : "guests"}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Name" required>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      className="form-input"
                      placeholder="Your full name"
                    />
                  </Field>
                  <Field label="Phone" required>
                    <input
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      className="form-input"
                      placeholder="+91"
                    />
                  </Field>
                </div>

                <Field label="Special Requests">
                  <textarea
                    rows={3}
                    className="form-input resize-none"
                    placeholder="High chair, allergies, anything we should know"
                  />
                </Field>

                <button
                  type="submit"
                  className="w-full mt-2 bg-white text-blue-door hover:bg-cream text-[12px] font-semibold tracking-[0.22em] uppercase py-4 rounded transition-colors min-h-[48px]"
                >
                  Request Reservation
                </button>
              </form>
            )}
          </div>

          {/* WhatsApp + Delivery */}
          <div className="space-y-7">
            <div className="bg-white/8 border border-white/20 rounded p-7 backdrop-blur-sm">
              <p className="text-[11px] tracking-[0.24em] uppercase text-white/70 font-medium">
                Faster Way
              </p>
              <h3 className="font-serif text-[22px] mt-1">Prefer WhatsApp?</h3>
              <p className="text-white/80 text-[14.5px] mt-2 leading-[1.7]">
                Drop us a message — we usually reply within minutes.
              </p>
              <a
                href="https://wa.me/919910005124?text=Hi!%20I'd%20like%20to%20book%20a%20table%20at%20The%20Blue%20Door%20Cafe."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white text-[12px] font-semibold tracking-[0.2em] uppercase px-6 py-3 rounded transition-colors min-h-[44px] w-full sm:w-auto"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.5 3.5A11 11 0 0 0 3.6 17.7L2 22l4.4-1.5a11 11 0 0 0 14.1-17ZM12 20a8.4 8.4 0 0 1-4.3-1.2l-.3-.2-2.6.9.9-2.5-.2-.3A8.4 8.4 0 1 1 12 20Zm4.6-6.3c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5a9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.4-.5.2-.4c0-.1 0-.3-.1-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3 2.1 3.2 5 4.5c.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.3.2-.7.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3Z"/>
                </svg>
                Message on WhatsApp
              </a>
            </div>

            <div className="bg-white/8 border border-white/20 rounded p-7 backdrop-blur-sm">
              <p className="text-[11px] tracking-[0.24em] uppercase text-white/70 font-medium">
                Can't make it in?
              </p>
              <h3 className="font-serif text-[22px] mt-1">Order Delivery</h3>
              <p className="text-white/80 text-[14.5px] mt-2 leading-[1.7]">
                The full menu is on Zomato — breakfast, bowls, the lot.
              </p>
              <a
                href="https://www.zomato.com/ncr/the-blue-door-cafe-khan-market-new-delhi/order"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center bg-[#E23744] hover:bg-[#C42E3A] text-white text-[12px] font-semibold tracking-[0.2em] uppercase px-6 py-3 rounded transition-colors min-h-[44px] w-full sm:w-auto"
              >
                Order on Zomato
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .form-input {
          width: 100%;
          background: #ffffff;
          color: #1c1c1c;
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 6px;
          padding: 12px 14px;
          font-size: 15px;
          font-family: inherit;
          min-height: 48px;
          transition: box-shadow 200ms ease, border-color 200ms ease;
        }
        .form-input::placeholder {
          color: #9a9a90;
        }
        .form-input:focus {
          outline: none;
          border-color: #ffffff;
          box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-[11px] tracking-[0.2em] uppercase text-white/85 font-medium mb-2">
        {label}
        {required && <span className="text-white/60 ml-1" aria-hidden="true">*</span>}
      </span>
      {children}
    </label>
  );
}
