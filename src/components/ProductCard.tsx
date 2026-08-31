import { Link } from "react-router-dom";
import type { Product } from "../data/products";
import { ProductSwatch } from "./ProductSwatch";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/shop/${product.slug}`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-dark"
    >
      <div className="relative">
        <ProductSwatch
          swatch={product.swatch}
          material={product.material}
          name={product.name}
          className="transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {(product.isNew || product.isBestseller || product.compareAtPrice) && (
          <span className="absolute left-3 top-3 bg-ink px-2.5 py-1 text-[11px] font-medium tracking-wide text-ivory">
            {product.compareAtPrice ? "Sale" : product.isNew ? "New" : "Bestseller"}
          </span>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-medium text-ink">{product.name}</h3>
          <p className="mt-0.5 text-sm capitalize text-stone">
            {product.material} · {product.category}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <span className="text-base font-medium text-ink">${product.price}</span>
          {product.compareAtPrice && (
            <span className="ml-2 text-sm text-stone-light line-through">${product.compareAtPrice}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
