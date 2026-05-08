import { ColorDots, PaintStroke, PhotoPlaceholder } from "./Art";

const bowls = [
  {
    name: "The Classic",
    desc: "Tornado eggs, spinach, brown rice, grilled tomatoes",
    tag: null,
  },
  {
    name: "The Protein Bowl",
    desc: "Grilled chicken, herbed rice, sautéed greens",
    tag: null,
  },
  {
    name: "Caribbean Tofu Bowl",
    desc: "Spiced tofu, quinoa, fresh herbs",
    tag: "Vegan",
  },
  {
    name: "Cottage Cheese Fuel Bowl",
    desc: "Grilled paneer, spiced rice, vegetables",
    tag: "Veg",
  },
];

export default function Bowls() {
  return (
    <section id="bowls" className="relative paper-sage py-16 md:py-24 overflow-hidden">
      <div className="max-w-container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 items-center">
          <div>
            <div className="mb-3">
              <ColorDots variant="cool" />
            </div>
            <p className="font-hand text-sage-deep" style={{ fontSize: "clamp(20px, 2.6vw, 24px)" }}>
              new on the menu
            </p>
            <h2 className="font-serif text-ink leading-tight mt-1"
                style={{ fontSize: "clamp(28px, 4.5vw, 40px)" }}>
              Bowls Built Right
            </h2>
            <p className="text-ink-soft mt-4 text-[16px] md:text-[17px] font-medium">
              Ingredient-first. Beautifully seasoned. Perfectly portioned.
            </p>
            <p className="text-warm-gray mt-5 text-[15px] md:text-[16px] leading-[1.75]">
              Our healthy bowls start with what matters — real ingredients, proper protein,
              and grains that actually taste good. Tornado eggs over sautéed spinach. Grilled
              chicken over herbed brown rice. Every bowl is a full meal — no filler, no
              shortcuts.
            </p>

            <ul className="mt-8 space-y-1">
              {bowls.map((b) => (
                <li
                  key={b.name}
                  className="flex items-start gap-3 py-3 border-b border-[#dde6d8] last:border-b-0"
                >
                  <span aria-hidden="true" className="text-sage-deep mt-1 select-none">→</span>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <h3 className="font-serif text-ink text-[18px] md:text-[19px]">
                        {b.name}
                      </h3>
                      {b.tag && (
                        <span className="text-[10px] tracking-[0.18em] uppercase text-sage-deep bg-white/60 border border-[#cdd9c1] rounded px-2 py-0.5 font-medium">
                          {b.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-warm-gray text-[14.5px] mt-0.5">{b.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <PhotoPlaceholder
              label="Signature Bowl"
              variant="sage"
              aspect="4 / 5"
              filename="bowl-feature"
            />
            {/* Soft accent dots */}
            <span aria-hidden="true" className="absolute -top-3 -left-3 w-3 h-3 rounded-full bg-peach opacity-80" />
            <span aria-hidden="true" className="absolute -bottom-2 right-6 w-2.5 h-2.5 rounded-full bg-terracotta opacity-70" />
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-20" aria-hidden="true">
        <PaintStroke variant={3} color="#F5DCC8" className="w-full h-[40px]" flip />
      </div>
    </section>
  );
}
