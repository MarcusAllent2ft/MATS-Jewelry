import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { CheckIcon, MinusIcon, PlusIcon } from "../components/Icons";
import { ProductCard } from "../components/ProductCard";
import { ProductSwatch } from "../components/ProductSwatch";
import { TrustBadges } from "../components/TrustBadges";
import { getProductBySlug, getRelatedProducts } from "../data/products";
import { useCart } from "../context/CartContext";

export function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setQuantity(1);
      setJustAdded(false);
    }
  }, [product]);

  if (!slug) return <Navigate to="/shop" replace />;
  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-3xl text-ink">We couldn't find that bracelet.</h1>
        <p className="mt-3 text-sm text-stone">It may have sold out or the link may be incorrect.</p>
        <Link to="/shop" className="btn-primary mt-8 inline-flex">
          Back to Shop
        </Link>
      </div>
    );
  }

  const related = getRelatedProducts(product);

  function handleAddToCart() {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addItem(product!, selectedSize, quantity);
    setJustAdded(true);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="text-xs text-stone">
        <ol className="flex items-center gap-2">
          <li>
            <Link to="/" className="hover:text-gold-dark">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link to="/shop" className="hover:text-gold-dark">
              Shop
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink" aria-current="page">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="grid grid-cols-4 gap-3 lg:grid-cols-3">
          <ProductSwatch
            swatch={product.swatch}
            material={product.material}
            name={product.name}
            className="col-span-4 rounded-sm lg:col-span-3"
          />
          <ProductSwatch swatch={product.swatch} material={product.material} name={`${product.name} detail`} className="rounded-sm" />
          <ProductSwatch swatch={product.swatch} material={product.material} name={`${product.name} clasp detail`} className="rounded-sm" />
          <ProductSwatch swatch={product.swatch} material={product.material} name={`${product.name} worn`} className="rounded-sm" />
        </div>

        <div>
          {(product.isNew || product.isBestseller) && (
            <p className="eyebrow">{product.isNew ? "New Arrival" : "Bestseller"}</p>
          )}
          <h1 className="mt-2 font-serif text-4xl text-ink">{product.name}</h1>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="text-2xl font-medium text-ink">${product.price}</span>
            {product.compareAtPrice && (
              <span className="text-lg text-stone-light line-through">${product.compareAtPrice}</span>
            )}
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-stone">{product.description}</p>

          <fieldset className="mt-8">
            <legend className="text-sm font-semibold tracking-wide text-ink">
              Size {sizeError && <span className="font-normal text-error">— please select a size</span>}
            </legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setSelectedSize(size);
                    setSizeError(false);
                  }}
                  aria-pressed={selectedSize === size}
                  className={`min-w-[3.25rem] cursor-pointer border px-3 py-2 text-sm transition-colors duration-200 ${
                    selectedSize === size
                      ? "border-ink bg-ink text-ivory"
                      : "border-line text-ink hover:border-gold-dark"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center border border-line">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="cursor-pointer p-3 text-ink hover:text-gold-dark disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
              >
                <MinusIcon className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-medium text-ink" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="cursor-pointer p-3 text-ink hover:text-gold-dark disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Increase quantity"
                disabled={quantity >= 10}
              >
                <PlusIcon className="h-4 w-4" />
              </button>
            </div>

            <button type="button" onClick={handleAddToCart} className="btn-primary flex-1 sm:flex-none sm:px-10">
              Add to Cart — ${product.price * quantity}
            </button>
          </div>

          {justAdded && (
            <p className="mt-4 flex items-center gap-2 text-sm text-gold-dark" role="status">
              <CheckIcon className="h-4 w-4" /> Added to cart.{" "}
              <Link to="/cart" className="font-medium underline">
                View cart
              </Link>
            </p>
          )}

          <div className="mt-10 border-t border-line pt-6">
            <h2 className="text-sm font-semibold tracking-wide text-ink">Details &amp; Care</h2>
            <ul className="mt-3 space-y-2 text-sm text-stone">
              {product.details.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="text-gold-dark" aria-hidden="true">
                    —
                  </span>
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <TrustBadges />
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="font-serif text-3xl text-ink">You Might Also Like</h2>
          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
