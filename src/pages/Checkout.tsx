import { useMemo, useState, type FocusEvent, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { CheckIcon, LockIcon } from "../components/Icons";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";

interface FormState {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

const INITIAL_FORM: FormState = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
};

type FormErrors = Partial<Record<keyof FormState, string>>;

function validateField(name: keyof FormState, value: string): string | undefined {
  const trimmed = value.trim();
  switch (name) {
    case "email":
      if (!trimmed) return "Email is required.";
      if (!/^\S+@\S+\.\S+$/.test(trimmed)) return "Enter a valid email address.";
      return undefined;
    case "firstName":
    case "lastName":
    case "address":
    case "city":
    case "country":
      return trimmed ? undefined : "This field is required.";
    case "postalCode":
      return trimmed ? undefined : "Postal code is required.";
    case "cardNumber":
      if (!trimmed) return "Card number is required.";
      if (!/^\d{13,19}$/.test(trimmed.replace(/\s+/g, ""))) return "Enter a valid card number.";
      return undefined;
    case "expiry":
      if (!trimmed) return "Expiry is required.";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(trimmed)) return "Use MM/YY format.";
      return undefined;
    case "cvc":
      if (!trimmed) return "CVC is required.";
      if (!/^\d{3,4}$/.test(trimmed)) return "Enter a valid CVC.";
      return undefined;
    default:
      return undefined;
  }
}

const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 8;

export function Checkout() {
  const { lines, clear } = useCart();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

  const items = lines
    .map((line) => ({ line, product: products.find((p) => p.id === line.productId) }))
    .filter((entry): entry is { line: (typeof lines)[number]; product: NonNullable<(typeof entry)["product"]> } =>
      Boolean(entry.product)
    );
  const subtotal = items.reduce((sum, { line, product }) => sum + product.price * line.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  const fieldOrder = useMemo(() => Object.keys(INITIAL_FORM) as (keyof FormState)[], []);

  function handleChange(name: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  }

  function handleBlur(e: FocusEvent<HTMLInputElement>) {
    const name = e.target.name as keyof FormState;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, form[name]) }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: FormErrors = {};
    for (const name of fieldOrder) {
      const error = validateField(name, form[name]);
      if (error) nextErrors[name] = error;
    }
    setErrors(nextErrors);
    setTouched(Object.fromEntries(fieldOrder.map((name) => [name, true])));

    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = fieldOrder.find((name) => nextErrors[name]);
      if (firstInvalid) document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("processing");
    window.setTimeout(() => {
      setStatus("success");
      clear();
    }, 900);
  }

  if (items.length === 0 && status !== "success") {
    return <Navigate to="/cart" replace />;
  }

  if (status === "success") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-dark text-ivory">
          <CheckIcon className="h-7 w-7" />
        </div>
        <h1 className="mt-6 font-serif text-4xl text-ink">Order confirmed</h1>
        <p className="mt-3 text-sm text-stone">
          Thank you, {form.firstName || "friend"}. A confirmation has been sent to {form.email}. This is a
          demo checkout — no payment has actually been processed.
        </p>
        <Link to="/shop" className="btn-primary mt-8 inline-flex">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-ink">Checkout</h1>
      <p className="mt-2 max-w-lg text-xs text-stone">
        Demo checkout for illustration only — form data stays in your browser and no payment is processed.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-10">
          <fieldset>
            <legend className="text-sm font-semibold tracking-wide text-ink">Contact</legend>
            <div className="mt-4">
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                error={touched.email ? errors.email : undefined}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="email"
              />
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold tracking-wide text-ink">Shipping Address</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="First name" name="firstName" value={form.firstName} error={touched.firstName ? errors.firstName : undefined} onChange={handleChange} onBlur={handleBlur} autoComplete="given-name" />
              <Field label="Last name" name="lastName" value={form.lastName} error={touched.lastName ? errors.lastName : undefined} onChange={handleChange} onBlur={handleBlur} autoComplete="family-name" />
              <Field label="Address" name="address" value={form.address} error={touched.address ? errors.address : undefined} onChange={handleChange} onBlur={handleBlur} autoComplete="street-address" className="sm:col-span-2" />
              <Field label="City" name="city" value={form.city} error={touched.city ? errors.city : undefined} onChange={handleChange} onBlur={handleBlur} autoComplete="address-level2" />
              <Field label="Postal code" name="postalCode" value={form.postalCode} error={touched.postalCode ? errors.postalCode : undefined} onChange={handleChange} onBlur={handleBlur} autoComplete="postal-code" />
              <Field label="Country" name="country" value={form.country} error={touched.country ? errors.country : undefined} onChange={handleChange} onBlur={handleBlur} autoComplete="country-name" className="sm:col-span-2" />
            </div>
          </fieldset>

          <fieldset>
            <legend className="flex items-center gap-2 text-sm font-semibold tracking-wide text-ink">
              <LockIcon className="h-4 w-4 text-gold-dark" /> Payment (demo)
            </legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Card number" name="cardNumber" value={form.cardNumber} error={touched.cardNumber ? errors.cardNumber : undefined} onChange={handleChange} onBlur={handleBlur} placeholder="4242 4242 4242 4242" inputMode="numeric" autoComplete="cc-number" className="sm:col-span-2" />
              <Field label="Expiry (MM/YY)" name="expiry" value={form.expiry} error={touched.expiry ? errors.expiry : undefined} onChange={handleChange} onBlur={handleBlur} placeholder="MM/YY" autoComplete="cc-exp" />
              <Field label="CVC" name="cvc" value={form.cvc} error={touched.cvc ? errors.cvc : undefined} onChange={handleChange} onBlur={handleBlur} inputMode="numeric" autoComplete="cc-csc" />
            </div>
          </fieldset>
        </div>

        <div className="h-fit border border-line bg-fog p-6">
          <h2 className="text-sm font-semibold tracking-wide text-ink">Order Summary</h2>
          <ul className="mt-4 space-y-3 text-sm text-stone">
            {items.map(({ line, product }) => (
              <li key={`${line.productId}-${line.size}`} className="flex justify-between gap-2">
                <span>
                  {product.name} ({line.size}) &times; {line.quantity}
                </span>
                <span className="shrink-0 text-ink">${product.price * line.quantity}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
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
          <button type="submit" disabled={status === "processing"} className="btn-primary mt-6 flex w-full">
            {status === "processing" ? "Processing…" : `Place Order — $${total}`}
          </button>
        </div>
      </form>
    </div>
  );
}

interface FieldProps {
  label: string;
  name: keyof FormState;
  value: string;
  error?: string;
  onChange: (name: keyof FormState, value: string) => void;
  onBlur: (e: FocusEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "numeric" | "text";
  className?: string;
}

function Field({
  label,
  name,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
  className = "",
}: FieldProps) {
  const errorId = `${name}-error`;
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm text-ink">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        onChange={(e) => onChange(name, e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`mt-1.5 w-full border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-stone-light focus:border-gold-dark ${
          error ? "border-error" : "border-line"
        }`}
      />
      {error && (
        <p id={errorId} className="mt-1.5 text-xs text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
