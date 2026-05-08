import { BlueDoor, PaintStroke } from "./Art";

export default function Visit() {
  return (
    <section id="visit" className="relative paper-white py-16 md:py-24">
      <div className="max-w-container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-10 md:mb-14">
          <BlueDoor width={42} className="mb-4" />
          <h2 className="font-serif text-ink leading-tight"
              style={{ fontSize: "clamp(26px, 4vw, 36px)" }}>
            Find the Blue Door
          </h2>
        </div>

        <div className="gallery-frame !p-8 md:!p-10 max-w-[600px] mx-auto bg-white">
          <div className="text-center">
            <p className="font-serif text-blue-door text-[20px] tracking-wide">
              THE BLUE DOOR CAFE
            </p>
            <div className="w-12 h-px bg-frame mx-auto my-5" />

            <dl className="space-y-5 text-left">
              <Row label="Address">
                66, Middle Lane, Khan Market,<br />
                Opp. Cafe Coffee Day,<br />
                New Delhi – 110003
              </Row>
              <Row label="Hours">
                <span className="font-semibold text-terracotta-deep">7:30 AM</span>
                <span className="text-ink-soft"> – 12 Midnight</span>
                <span className="block text-warm-gray text-[13.5px] mt-0.5">7 days a week</span>
              </Row>
              <Row label="Phone">
                <a href="tel:+919910005124" className="text-blue-door hover:underline">
                  +91 99100 05124
                </a>
              </Row>
              <Row label="Metro">Khan Market (Violet Line)</Row>
            </dl>

            <p className="italic text-warm-gray text-[14px] leading-[1.7] mt-7 pt-6 border-t border-frame">
              Look for the blue door in Middle Lane — narrow staircase up to the first floor.
              You'll know it.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-7 justify-center">
              <a
                href="https://maps.app.goo.gl/s7rAhPkY5TSfL48bA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-blue-door hover:bg-blue-door-deep text-white text-[12px] font-medium tracking-[0.2em] uppercase px-6 py-3 rounded transition-colors min-h-[44px]"
              >
                Get Directions
              </a>
              <a
                href="tel:+919910005124"
                className="inline-flex items-center justify-center border-[1.5px] border-blue-door text-blue-door hover:bg-blue-door hover:text-white text-[12px] font-medium tracking-[0.2em] uppercase px-6 py-3 rounded transition-colors min-h-[44px]"
              >
                Call
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-20" aria-hidden="true">
        <PaintStroke variant={3} color="#C5D4B8" className="w-full h-[40px]" />
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[88px_1fr] gap-4 items-baseline">
      <dt className="text-[11px] tracking-[0.2em] uppercase text-warm-gray font-medium">
        {label}
      </dt>
      <dd className="text-ink-soft text-[15px] leading-[1.65]">{children}</dd>
    </div>
  );
}
