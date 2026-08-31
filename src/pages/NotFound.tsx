import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 font-serif text-4xl text-ink">Page not found</h1>
      <p className="mt-3 text-sm text-stone">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn-primary mt-8 inline-flex">
        Back to Home
      </Link>
    </div>
  );
}
