import { BlueDoor, ColorDots, PaintStroke } from "./Art";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative paper-hero min-h-[100svh] flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Decorative dots scattered subtly */}
      <span
        aria-hidden="true"
        className="hidden md:block absolute top-[18%] left-[12%] w-3 h-3 rounded-full bg-peach opacity-80"
      />
      <span
        aria-hidden="true"
        className="hidden md:block absolute top-[28%] right-[14%] w-2 h-2 rounded-full bg-soft-blue opacity-80"
      />
      <span
        aria-hidden="true"
        className="hidden md:block absolute bottom-[26%] left-[18%] w-2.5 h-2.5 rounded-full bg-soft-sage opacity-80"
      />
      <span
        aria-hidden="true"
        className="hidden md:block absolute bottom-[22%] right-[22%] w-2 h-2 rounded-full bg-terracotta opacity-70"
      />

      {/* Blue door motif — top-left */}
      <div className="hidden md:block absolute top-[14%] right-[10%] opacity-60">
        <BlueDoor width={56} />
      </div>

      <div className="relative z-10 max-w-container mx-auto px-6 text-center">
        <div className="flex justify-center mb-6">
          <ColorDots variant="mixed" />
        </div>

        <p className="text-[12px] md:text-[13px] font-medium tracking-[0.28em] uppercase text-warm-gray mb-5">
          Healthy Breakfast &amp; Bowls
        </p>

        <h1 className="font-serif text-blue-door leading-[1.05] tracking-[-0.01em]"
            style={{ fontSize: "clamp(36px, 7.2vw, 64px)" }}>
          The Blue Door Cafe
        </h1>

        <p className="font-hand text-terracotta mt-5"
           style={{ fontSize: "clamp(22px, 3.4vw, 28px)" }}>
          Open from 7:30 AM
        </p>

        <p className="text-[13px] md:text-[14px] text-warm-gray mt-4">
          <span className="text-terracotta">★</span> 4.4 on Google · 2,778+ Reviews
        </p>

        <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
          <a
            href="#breakfast"
            className="inline-flex items-center justify-center bg-blue-door hover:bg-blue-door-deep text-white text-[12px] md:text-[13px] font-medium tracking-[0.2em] uppercase px-7 py-3.5 rounded transition-colors min-w-[180px]"
          >
            Book a Table
          </a>
          <a
            href="#breakfast"
            className="inline-flex items-center justify-center border-[1.5px] border-blue-door text-blue-door hover:bg-blue-door hover:text-white text-[12px] md:text-[13px] font-medium tracking-[0.2em] uppercase px-7 py-3.5 rounded transition-colors min-w-[180px]"
          >
            View Menu
          </a>
        </div>

        <div className="mt-12 md:mt-16 flex justify-center text-warm-gray opacity-60" aria-hidden="true">
          <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
            <rect x="0.75" y="0.75" width="12.5" height="20.5" rx="6.25" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="7" cy="6.5" r="1.4" fill="currentColor" />
          </svg>
        </div>
      </div>

      {/* Paint stroke divider at hero bottom */}
      <div className="absolute bottom-0 inset-x-0 pointer-events-none" aria-hidden="true">
        <PaintStroke variant={1} color="#F5DCC8" className="w-full h-[44px]" />
      </div>
    </section>
  );
}
