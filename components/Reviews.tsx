import { ColorDots, PaintStroke } from "./Art";

const reviews = [
  {
    quote:
      "One of Delhi's finest breakfast spots. Went before 8 and they were all prepped up. Eggs Benedict and cappuccino were excellent. A must visit.",
    source: "Zomato",
  },
  {
    quote:
      "Lovely Sunday morning atmosphere — delicious vegan breakfast, coffee, large portions. Two visits in a row, I'm hooked.",
    source: "TripAdvisor",
  },
  {
    quote:
      "Great coffee and breakfast. They made me a cortado that wasn't even on the menu. Flexible, friendly, and I'll be back.",
    source: "Zomato",
  },
];

export default function Reviews() {
  return (
    <section className="relative paper-cream py-16 md:py-24">
      <div className="max-w-container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <div className="flex justify-center mb-4">
            <ColorDots variant="mixed" />
          </div>
          <h2 className="font-serif text-ink leading-tight"
              style={{ fontSize: "clamp(26px, 4vw, 36px)" }}>
            What People Say
          </h2>
          <p className="text-warm-gray mt-3 text-[14px]">
            <span className="text-terracotta">★</span> 4.4 on Google · 2,778+ Reviews
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {reviews.map((r, i) => (
            <article
              key={i}
              className="gallery-frame !p-7 md:!p-8 relative bg-white"
            >
              <span
                aria-hidden="true"
                className="absolute top-2 left-4 font-serif select-none leading-none"
                style={{ fontSize: 84, color: "rgba(46,94,140,0.18)" }}
              >
                “
              </span>
              <blockquote className="relative pt-7">
                <p className="text-ink-soft text-[15px] leading-[1.7] italic">
                  {r.quote}
                </p>
                <footer className="mt-5 pt-4 border-t border-frame">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-terracotta-deep font-medium">
                    via {r.source}
                  </span>
                </footer>
              </blockquote>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-16 md:mt-20" aria-hidden="true">
        <PaintStroke variant={2} color="#F5DCC8" className="w-full h-[40px]" />
      </div>
    </section>
  );
}
