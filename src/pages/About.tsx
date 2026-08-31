import { Link } from "react-router-dom";
import { ShieldIcon, RefreshIcon, TruckIcon } from "../components/Icons";
import { ProductSwatch } from "../components/ProductSwatch";

const VALUES = [
  {
    icon: ShieldIcon,
    title: "Built to last",
    body: "We select materials — 925 sterling silver, 18k gold vermeil, full-grain leather — that hold up to daily wear, not just a season.",
  },
  {
    icon: TruckIcon,
    title: "Designed for everyone",
    body: "Every collection is designed in parallel for men and women, sized and styled with equal care rather than resized as an afterthought.",
  },
  {
    icon: RefreshIcon,
    title: "Stand behind it",
    body: "Free 30-day returns and a 2-year craftsmanship warranty on every piece we make.",
  },
];

export function About() {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div>
          <p className="eyebrow">Our Story</p>
          <h1 className="mt-3 font-serif text-5xl leading-tight text-ink">
            Jewelry that keeps up with your day.
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-stone">
            MATS Jewelry started with a simple frustration: most bracelets were designed for one
            gender, one occasion, or one outfit. We build pieces meant to be worn constantly —
            through work, workouts, and everything after — without losing their shine or their
            shape. Every design is developed for men and women alike, using the same standard of
            materials and finishing.
          </p>
          <Link to="/shop" className="btn-primary mt-8 inline-flex">
            Shop the Collection
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <ProductSwatch swatch="from-[#e8d7a8] via-[#b08d57] to-[#8f7143]" material="gold" name="Gold bracelet detail" className="translate-y-6 rounded-sm" />
          <ProductSwatch swatch="from-[#3a3733] via-[#211f1c] to-[#0e0d0b]" material="leather" name="Leather bracelet detail" className="rounded-sm" />
        </div>
      </section>

      <section className="bg-fog py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl text-ink">What we stand for</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, body }) => (
              <div key={title} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ink text-ivory">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-base font-medium text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl text-ink">Have a question before you order?</h2>
        <p className="mt-4 text-sm text-stone">Our team is happy to help you find the right fit and finish.</p>
        <Link to="/contact" className="btn-secondary mt-6 inline-flex">
          Get in Touch
        </Link>
      </section>
    </div>
  );
}
