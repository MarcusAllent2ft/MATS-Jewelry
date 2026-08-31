import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { CartIcon, CloseIcon, MenuIcon } from "./Icons";

const NAV_LINKS = [
  { to: "/shop", label: "Shop All" },
  { to: "/shop?category=women", label: "Women" },
  { to: "/shop?category=men", label: "Men" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const { itemCount } = useCart();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur">
      <div className="bg-ink py-2 text-center text-[11px] tracking-wide text-ivory">
        Complimentary shipping on orders over $75 · Free returns within 30 days
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          className="cursor-pointer p-1 text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>

        <NavLink to="/" className="font-serif text-2xl font-semibold tracking-wide text-ink">
          MATS <span className="text-gold-dark">Jewelry</span>
        </NavLink>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors duration-200 hover:text-gold-dark ${
                  isActive ? "text-gold-dark" : "text-ink"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          to="/cart"
          className="relative flex items-center gap-2 p-1 text-ink transition-colors duration-200 hover:text-gold-dark"
          aria-label={`Cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
        >
          <CartIcon className="h-6 w-6" />
          {itemCount > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-gold-dark text-[11px] font-semibold text-ivory">
              {itemCount}
            </span>
          )}
        </NavLink>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line bg-ivory px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <NavLink
                  to={link.to}
                  className="block py-3 text-base font-medium text-ink transition-colors duration-200 hover:text-gold-dark"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
