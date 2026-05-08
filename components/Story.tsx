import { PaintStroke, PhotoPlaceholder } from "./Art";

export default function Story() {
  return (
    <section id="about" className="relative paper-cream py-16 md:py-24">
      <div className="max-w-container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="font-hand text-terracotta" style={{ fontSize: "clamp(20px, 2.6vw, 24px)" }}>
              our story
            </p>
            <h2 className="font-serif text-ink leading-tight mt-1"
                style={{ fontSize: "clamp(26px, 4vw, 36px)" }}>
              Behind the blue door
            </h2>

            <p className="text-ink-soft mt-6 text-[15.5px] md:text-[16px] leading-[1.8]">
              We open at <strong className="text-ink font-semibold">7:30 in the morning</strong> —
              when most of Khan Market is still asleep. Because breakfast isn't an afterthought
              here. It's the whole point. From{" "}
              <strong className="text-ink font-semibold">eggs benedict with proper hollandaise</strong>{" "}
              to <strong className="text-ink font-semibold">crepes made the French way</strong> to
              our new <strong className="text-ink font-semibold">healthy breakfast bowls</strong>{" "}
              — every dish is built without shortcuts.
            </p>

            <p className="text-ink-soft mt-5 text-[15.5px] md:text-[16px] leading-[1.8]">
              The walls tell their own story. Every painting you see is part of{" "}
              <strong className="text-ink font-semibold">Passage Art Gallery</strong> — all for
              sale, all rotating. It makes every visit a little different. Add in the{" "}
              <strong className="text-ink font-semibold">open kitchen</strong>, the{" "}
              <strong className="text-ink font-semibold">natural light</strong> flooding through
              those big windows, and a team that's been doing this for over a decade — and
              you've got a cafe that earns its regulars.
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-3 md:gap-4">
              <div className="col-span-8">
                <PhotoPlaceholder
                  label="Cafe Interior"
                  variant="warm"
                  aspect="4 / 5"
                  filename="story-interior"
                />
              </div>
              <div className="col-span-7 col-start-6 -mt-12 md:-mt-16 relative z-[1]">
                <PhotoPlaceholder
                  label="The Blue Door"
                  variant="blue"
                  aspect="1 / 1"
                  filename="story-blue-door"
                />
              </div>
            </div>
            {/* Stray paint dots */}
            <span aria-hidden="true" className="hidden md:block absolute -top-2 right-4 w-2.5 h-2.5 rounded-full bg-soft-sage opacity-80" />
            <span aria-hidden="true" className="hidden md:block absolute bottom-6 -left-3 w-3 h-3 rounded-full bg-peach opacity-80" />
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-20" aria-hidden="true">
        <PaintStroke variant={1} color="#B8CDE0" className="w-full h-[40px]" flip />
      </div>
    </section>
  );
}
