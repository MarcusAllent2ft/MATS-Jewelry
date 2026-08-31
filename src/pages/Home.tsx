import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { ProductSwatch } from "../components/ProductSwatch";
import { TrustBadges } from "../components/TrustBadges";
import { StarIcon } from "../components/Icons";
import { categories, products } from "../data/products";

const FEATURED_SLUGS = ["aurum-chain", "sterling-cuff", "tennis-line", "black-leather-wrap"];
const featured = FEATURED_SLUGS.map((slug) => products.find((p) => p.slug === slug)!).filter(Boolean);

const CATEGORY_SWATCH: Record<string, string> = {
  women: "from-[#f2cfc4] via-[#d9a58f] to-[#b97e63]",
  men: "from-[#5c5f66] via-[#33353b] to-[#16171a]",
  unisex: "from-[#e8d7a8] via-[#b08d57] to-[#8f7143]",
};

const TESTIMONIALS = [
  {
    quote:
      "The Sterling Cuff has become my everyday piece — solid, simple, and it hasn't tarnished after months of wear.",
    author: "Daniel R.",
  },
  {
    quote: "Ordered the Tennis Line for myself and it photographs even better in person. Fast shipping too.",
    author: "Priya M.",
  },
  {
    quote: "Finally a brand that does bracelets for both of us. My partner and I both found pieces we love.",
    author: "Jordan & Casey",
  },
];

export function Home() {
  return (
    <div>
      <section className="relative overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(176,141,87,0.35),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-32">
          <div>
            <p className="eyebrow text-gold-light">New Season Collection</p>
            <h1 className="mt-4 max-w-lg font-serif text-5xl leading-[1.1] text-ivory sm:text-6xl">
              Bracelets worth talking about.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/70">
              Considered designs in gold, silver, leather and stone — made for men and women who
              want jewelry that fits into everyday life, not just special occasions.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/shop" className="btn-primary bg-gold-dark hover:bg-gold-light hover:text-ink">
                Shop All Bracelets
              </Link>
              <Link to="/about" className="btn-secondary border-ivory/40 text-ivory hover:border-gold-light hover:text-gold-light">
                Our Story
              </Link>
            </div>
          </div>
          <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-4">
            <ProductSwatch
              swatch="from-[#e8d7a8] via-[#b08d57] to-[#8f7143]"
              material="gold"
              name="Gold chain bracelet"
              className="translate-y-6 rounded-sm"
            />
            <ProductSwatch
              swatch="from-[#e9e9ec] via-[#b7b8bd] to-[#8a8b90]"
              material="silver"
              name="Silver cuff bracelet"
              className="rounded-sm"
            />
            <ProductSwatch
              swatch="from-[#3a3733] via-[#211f1c] to-[#0e0d0b]"
              material="leather"
              name="Leather wrap bracelet"
              className="rounded-sm"
            />
            <ProductSwatch
              swatch="from-[#eef1f5] via-[#cfd6e0] to-[#a9b3c2]"
              material="beaded"
              name="Beaded bracelet"
              className="translate-y-6 rounded-sm"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <TrustBadges />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl text-ink">Shop by Category</h2>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {categories.map((c) => (
            <Link key={c.id} to={`/shop?category=${c.id}`} className="group block">
              <ProductSwatch
                swatch={CATEGORY_SWATCH[c.id]}
                material="gold"
                name={`${c.label} bracelets`}
                className="rounded-sm transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <p className="mt-4 flex items-center justify-between text-lg font-medium text-ink">
                {c.label}
                <span className="text-sm font-normal text-gold-dark transition-transform duration-200 group-hover:translate-x-1">
                  Shop &rarr;
                </span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-fog py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow">Editor's Picks</p>
              <h2 className="mt-2 font-serif text-3xl text-ink">Bestsellers &amp; New Arrivals</h2>
            </div>
            <Link to="/shop" className="hidden text-sm font-medium text-ink hover:text-gold-dark sm:block">
              View all &rarr;
            </Link>
          </div>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="eyebrow text-center">What Customers Say</p>
        <h2 className="mt-2 text-center font-serif text-3xl text-ink">Worn &amp; loved daily</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.author} className="border border-line bg-paper p-6">
              <div className="flex gap-1 text-gold-dark" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-ink">"{t.quote}"</blockquote>
              <figcaption className="mt-4 text-xs font-medium tracking-wide text-stone uppercase">
                {t.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-ink py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl text-ivory sm:text-4xl">Find your everyday piece.</h2>
          <p className="mt-4 text-ivory/70">
            Free shipping on orders over $75. Free 30-day returns on every order, every time.
          </p>
          <Link
            to="/shop"
            className="btn-primary mt-8 inline-flex bg-gold-dark hover:bg-gold-light hover:text-ink"
          >
            Explore the Collection
          </Link>
        </div>
      </section>
    </div>
  );
}
