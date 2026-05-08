import { ColorDots, PaintStroke, PhotoPlaceholder } from "./Art";

const items = [
  {
    cat: "BREAKFAST",
    name: "Eggs Benedict",
    desc: "Poached eggs, hollandaise, the works. The dish that built our reputation.",
    variant: "warm" as const,
    file: "breakfast-eggs-benedict",
  },
  {
    cat: "BREAKFAST",
    name: "Pork English Breakfast",
    desc: "Sausage, bacon, omelette, hash brown, grilled tomato, toast. The full ritual.",
    variant: "peach" as const,
    file: "breakfast-english",
  },
  {
    cat: "CREPES",
    name: "Nutella Crepe",
    desc: "Sweet, thin, indulgent. The guilty pleasure that balances the bowls.",
    variant: "warm" as const,
    file: "breakfast-crepe",
  },
  {
    cat: "BOWLS",
    name: "Smoothie Bowl",
    desc: "Banana, almonds, berries, muesli. Beautiful inside and out.",
    variant: "sage" as const,
    file: "breakfast-bowl",
  },
  {
    cat: "SEAFOOD",
    name: "King Prawns & Quinoa",
    desc: "Light, fresh, protein-packed. Healthy and fancy.",
    variant: "blue" as const,
    file: "breakfast-prawns",
  },
];

export default function Breakfast() {
  return (
    <section id="breakfast" className="relative paper-white py-16 md:py-24">
      <div className="max-w-container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <div className="flex justify-center mb-4">
            <ColorDots variant="warm" />
          </div>
          <h2 className="font-serif text-ink leading-tight"
              style={{ fontSize: "clamp(28px, 4.5vw, 40px)" }}>
            What Mornings Are Made Of
          </h2>
          <p className="text-warm-gray mt-4 max-w-xl mx-auto text-[15px] md:text-[16px]">
            Five dishes the regulars come back for. Photos do them no justice.
          </p>
        </div>

        {/* 3 + 2 grid on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 md:gap-8">
          {items.slice(0, 3).map((item) => (
            <Card key={item.name} item={item} className="lg:col-span-2" />
          ))}
          <div className="hidden lg:block lg:col-span-1" />
          {items.slice(3).map((item) => (
            <Card key={item.name} item={item} className="lg:col-span-2" />
          ))}
          <div className="hidden lg:block lg:col-span-1" />
        </div>

        <div className="text-center mt-12 md:mt-14">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-blue-door hover:text-blue-door-deep text-[12px] md:text-[13px] font-medium tracking-[0.22em] uppercase border-b-[1.5px] border-blue-door pb-1 transition-colors"
          >
            View Full Menu <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="mt-16 md:mt-20" aria-hidden="true">
        <PaintStroke variant={2} color="#C5D4B8" className="w-full h-[40px]" />
      </div>
    </section>
  );
}

function Card({
  item,
  className = "",
}: {
  item: (typeof items)[number];
  className?: string;
}) {
  return (
    <article className={`group ${className}`}>
      <PhotoPlaceholder
        label={item.name}
        variant={item.variant}
        aspect="4 / 3"
        filename={item.file}
      />
      <div className="px-1 mt-5">
        <p className="text-[10.5px] tracking-[0.24em] uppercase text-terracotta-deep font-medium">
          {item.cat}
        </p>
        <h3 className="font-serif text-ink mt-1.5"
            style={{ fontSize: "clamp(18px, 2.4vw, 22px)" }}>
          {item.name}
        </h3>
        <p className="text-warm-gray text-[14.5px] leading-[1.65] mt-2">{item.desc}</p>
      </div>
    </article>
  );
}
