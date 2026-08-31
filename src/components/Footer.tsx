import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { CheckIcon, InstagramIcon } from "./Icons";

export function Footer() {
  const [submitted, setSubmitted] = useState(false);
  const emailId = useId();

  return (
    <footer className="border-t border-line bg-fog">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="font-serif text-2xl font-semibold text-ink">
              MATS <span className="text-gold-dark">Jewelry</span>
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone">
              Stylish bracelets for men and women, designed for everyday wear and made to last.
              Join our list for early access to new drops and 10% off your first order.
            </p>
            <form
              className="mt-5 flex max-w-sm gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <label htmlFor={emailId} className="sr-only">
                Email address
              </label>
              <input
                id={emailId}
                type="email"
                required
                placeholder="you@email.com"
                className="w-full border border-line bg-paper px-4 py-2.5 text-sm text-ink placeholder:text-stone-light focus:border-gold-dark"
              />
              <button type="submit" className="btn-primary shrink-0 px-4 py-2.5 text-xs">
                Sign up
              </button>
            </form>
            {submitted && (
              <p className="mt-2 flex items-center gap-1.5 text-sm text-gold-dark" role="status">
                <CheckIcon className="h-4 w-4" /> Thanks — you're on the list.
              </p>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-ink">Shop</h3>
            <ul className="mt-4 space-y-3 text-sm text-stone">
              <li>
                <Link to="/shop?category=women" className="transition-colors hover:text-gold-dark">
                  Women
                </Link>
              </li>
              <li>
                <Link to="/shop?category=men" className="transition-colors hover:text-gold-dark">
                  Men
                </Link>
              </li>
              <li>
                <Link to="/shop?category=unisex" className="transition-colors hover:text-gold-dark">
                  Unisex
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition-colors hover:text-gold-dark">
                  All Bracelets
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide text-ink">Company</h3>
            <ul className="mt-4 space-y-3 text-sm text-stone">
              <li>
                <Link to="/about" className="transition-colors hover:text-gold-dark">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-gold-dark">
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 transition-colors hover:text-gold-dark"
                >
                  <InstagramIcon className="h-4 w-4" /> Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-stone sm:flex-row">
          <p>&copy; {new Date().getFullYear()} MATS Jewelry. All rights reserved.</p>
          <p>Designed with care, worn every day.</p>
        </div>
      </div>
    </footer>
  );
}
