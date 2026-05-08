import { PhotoPlaceholder } from "./Art";

const spaces = [
  { label: "Open Kitchen", variant: "warm" as const, file: "space-1" },
  { label: "Gallery Wall", variant: "peach" as const, file: "space-2" },
  { label: "Window Light", variant: "blue" as const, file: "space-3" },
  { label: "Coffee Bar", variant: "sage" as const, file: "space-4" },
  { label: "Corner Table", variant: "mixed" as const, file: "space-5" },
];

export default function Space() {
  // Duplicate for seamless loop
  const loop = [...spaces, ...spaces];

  return (
    <section className="relative paper-white py-16 md:py-24">
      <div className="max-w-container mx-auto px-6 text-center mb-10 md:mb-14">
        <p className="text-[12px] tracking-[0.28em] uppercase text-terracotta-deep font-medium mb-3">
          Walk In
        </p>
        <h2 className="font-serif text-ink leading-tight"
            style={{ fontSize: "clamp(24px, 3.6vw, 32px)" }}>
          The Space
        </h2>
      </div>

      <div className="gallery-mask relative w-full overflow-hidden">
        <div className="gallery-track gap-5 md:gap-6 px-5 md:px-6">
          {loop.map((s, i) => (
            <div
              key={i}
              className="shrink-0 w-[260px] sm:w-[300px] md:w-[340px]"
              aria-hidden={i >= spaces.length}
            >
              <PhotoPlaceholder
                label={s.label}
                variant={s.variant}
                aspect="4 / 5"
                filename={s.file}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-container mx-auto px-6 mt-10 md:mt-14">
        <p className="text-warm-gray text-[15px] md:text-[16px] text-center max-w-[700px] mx-auto leading-[1.75]">
          7–8 intimate tables. An art gallery upstairs. Open kitchen. Natural light. And a blue
          door you'll recognize the second time.
        </p>
      </div>
    </section>
  );
}
