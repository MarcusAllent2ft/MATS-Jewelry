import { Link } from "react-router-dom";
import { MinusIcon, PlusIcon, TrashIcon } from "../components/Icons";
import { ProductSwatch } from "../components/ProductSwatch";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";

const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 8;

export function Cart() {
  const { lines, updateQuantity, removeItem } = useCart();

  const items = lines
    .map((line) => ({ line, product: products.find((p) => p.id === line.productId) }))
    .filter((entry): entry is { line: (typeof lines)[number]; product: NonNullable<(typeof entry)["product"]> } =>
      Boolean(entry.product)
    );

  const subtotal = items.reduce((sum, { line, product }) => sum + product.price * line.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-serif text-4xl text-ink">Your cart is empty</h1>
        <p className="mt-3 text-sm text-stone">Find a bracelet you'll want to wear every day.</p>
        <Link to="/shop" className="btn-primary mt-8 inline-flex">
          Shop All Bracelets
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-ink">Your Cart</h1>

      {amountToFreeShipping > 0 ? (
        <p className="mt-4 border border-line bg-fog px-4 py-3 text-sm text-ink">
          Add <strong>${amountToFreeShipping}</strong> more to get free shipping.
        </p>
      ) : (
        <p className="mt-4 border border-gold-light bg-fog px-4 py-3 text-sm text-ink">
          You've unlocked free shipping.
        </p>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-line border-y border-line">
          {items.map(({ line, product }) => (
            <li key={`${line.productId}-${line.size}`} className="flex gap-4 py-6">
              <Link to={`/shop/${product.slug}`} className="w-24 shrink-0">
                <ProductSwatch swatch={product.swatch} material={product.material} name={product.name} className="rounded-sm" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link to={`/shop/${product.slug}`} className="text-sm font-medium text-ink hover:text-gold-dark">
                      {product.name}
                    </Link>
                    <p className="mt-1 text-xs text-stone">Size: {line.size}</p>
                  </div>
                  <p className="text-sm font-medium text-ink">${product.price * line.quantity}</p>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center border border-line">
                    <button
                      type="button"
                      onClick={() => updateQuantity(line.productId, line.size, line.quantity - 1)}
                      className="cursor-pointer p-2 text-ink hover:text-gold-dark"
                      aria-label={`Decrease quantity of ${product.name}`}
                    >
                      <MinusIcon className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-medium text-ink" aria-live="polite">
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(line.productId, line.size, line.quantity + 1)}
                      className="cursor-pointer p-2 text-ink hover:text-gold-dark"
                      aria-label={`Increase quantity of ${product.name}`}
                      disabled={line.quantity >= 10}
                    >
                      <PlusIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(line.productId, line.size)}
                    className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-stone hover:text-error"
                  >
                    <TrashIcon className="h-4 w-4" /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="h-fit border border-line bg-fog p-6">
          <h2 className="text-sm font-semibold tracking-wide text-ink">Order Summary</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone">Subtotal</dt>
              <dd className="text-ink">${subtotal}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone">Shipping</dt>
              <dd className="text-ink">{shipping === 0 ? "Free" : `$${shipping}`}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-medium">
              <dt className="text-ink">Total</dt>
              <dd className="text-ink">${total}</dd>
            </div>
          </dl>
          <Link to="/checkout" className="btn-primary mt-6 flex w-full">
            Proceed to Checkout
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-sm text-stone hover:text-gold-dark">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
