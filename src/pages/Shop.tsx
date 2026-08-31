import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { categories, materials, products, type Category, type Material } from "../data/products";
import { CloseIcon } from "../components/Icons";

type SortKey = "featured" | "price-asc" | "price-desc" | "name";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name", label: "Name: A to Z" },
];

const MAX_PRICE = 200;

export function Shop() {
  const [params, setParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeCategory = params.get("category") as Category | null;
  const activeMaterials = params.getAll("material") as Material[];
  const maxPrice = Number(params.get("maxPrice")) || MAX_PRICE;
  const sort = (params.get("sort") as SortKey) || "featured";

  function toggleCategory(category: Category) {
    const next = new URLSearchParams(params);
    if (activeCategory === category) {
      next.delete("category");
    } else {
      next.set("category", category);
    }
    setParams(next);
  }

  function toggleMaterial(material: Material) {
    const next = new URLSearchParams(params);
    const current = next.getAll("material");
    next.delete("material");
    const updated = current.includes(material) ? current.filter((m) => m !== material) : [...current, material];
    updated.forEach((m) => next.append("material", m));
    setParams(next);
  }

  function setSort(value: SortKey) {
    const next = new URLSearchParams(params);
    if (value === "featured") next.delete("sort");
    else next.set("sort", value);
    setParams(next);
  }

  function setMaxPrice(value: number) {
    const next = new URLSearchParams(params);
    if (value >= MAX_PRICE) next.delete("maxPrice");
    else next.set("maxPrice", String(value));
    setParams(next);
  }

  function clearFilters() {
    setParams(new URLSearchParams());
  }

  const hasActiveFilters = Boolean(activeCategory) || activeMaterials.length > 0 || maxPrice < MAX_PRICE;

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (activeCategory && p.category !== activeCategory) return false;
      if (activeMaterials.length > 0 && !activeMaterials.includes(p.material)) return false;
      if (p.price > maxPrice) return false;
      return true;
    });

    list = [...list];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [activeCategory, activeMaterials, maxPrice, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <p className="eyebrow">Collection</p>
        <h1 className="mt-2 font-serif text-4xl text-ink">Shop All Bracelets</h1>
        <p className="mt-2 max-w-xl text-sm text-stone">
          {filtered.length} {filtered.length === 1 ? "piece" : "pieces"} for men and women, in gold,
          silver, leather and stone.
        </p>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 border-b border-line pb-4 md:hidden">
        <button
          type="button"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="btn-secondary px-4 py-2 text-xs"
          aria-expanded={mobileFiltersOpen}
        >
          {mobileFiltersOpen ? "Hide Filters" : "Filters & Sort"}
        </button>
      </div>

      <div className="mt-8 grid gap-10 md:grid-cols-[220px_1fr]">
        <aside className={`${mobileFiltersOpen ? "block" : "hidden"} md:block`}>
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-semibold tracking-wide text-ink">Category</h2>
              <ul className="mt-3 space-y-2">
                {categories.map((c) => (
                  <li key={c.id}>
                    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-stone">
                      <input
                        type="checkbox"
                        checked={activeCategory === c.id}
                        onChange={() => toggleCategory(c.id)}
                        className="h-4 w-4 cursor-pointer accent-[#8f7143]"
                      />
                      {c.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold tracking-wide text-ink">Material</h2>
              <ul className="mt-3 space-y-2">
                {materials.map((m) => (
                  <li key={m.id}>
                    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-stone">
                      <input
                        type="checkbox"
                        checked={activeMaterials.includes(m.id)}
                        onChange={() => toggleMaterial(m.id)}
                        className="h-4 w-4 cursor-pointer accent-[#8f7143]"
                      />
                      {m.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-sm font-semibold tracking-wide text-ink">
                Max Price: <span className="font-normal text-stone">${maxPrice}</span>
              </h2>
              <input
                type="range"
                min={20}
                max={MAX_PRICE}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full cursor-pointer accent-[#8f7143]"
                aria-label="Maximum price"
              />
            </div>

            {hasActiveFilters && (
              <button type="button" onClick={clearFilters} className="text-sm font-medium text-gold-dark hover:underline">
                Clear all filters
              </button>
            )}
          </div>
        </aside>

        <div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {activeCategory && (
                <FilterChip label={categories.find((c) => c.id === activeCategory)?.label ?? activeCategory} onRemove={() => toggleCategory(activeCategory)} />
              )}
              {activeMaterials.map((m) => (
                <FilterChip key={m} label={materials.find((x) => x.id === m)?.label ?? m} onRemove={() => toggleMaterial(m)} />
              ))}
              {maxPrice < MAX_PRICE && <FilterChip label={`Under $${maxPrice}`} onRemove={() => setMaxPrice(MAX_PRICE)} />}
            </div>

            <label className="flex items-center gap-2 text-sm text-stone">
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="cursor-pointer border border-line bg-paper px-3 py-2 text-sm text-ink"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-16 text-center">
              <p className="text-ink">No bracelets match these filters.</p>
              <button type="button" onClick={clearFilters} className="mt-3 text-sm font-medium text-gold-dark hover:underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="flex items-center gap-1.5 border border-line bg-paper py-1.5 pl-3 pr-1.5 text-xs font-medium text-ink">
      {label}
      <button
        type="button"
        onClick={onRemove}
        className="cursor-pointer p-0.5 text-stone hover:text-gold-dark"
        aria-label={`Remove ${label} filter`}
      >
        <CloseIcon className="h-3.5 w-3.5" />
      </button>
    </span>
  );
}
