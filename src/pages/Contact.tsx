import { useState, type FormEvent } from "react";
import { CheckIcon } from "../components/Icons";

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL: ContactForm = { name: "", email: "", subject: "", message: "" };

export function Contact() {
  const [form, setForm] = useState<ContactForm>(INITIAL);
  const [errors, setErrors] = useState<Partial<ContactForm>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Partial<ContactForm> = {};
    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.email.trim()) nextErrors.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!form.message.trim()) nextErrors.message = "Message is required.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      setForm(INITIAL);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="eyebrow text-center">Contact</p>
      <h1 className="mt-2 text-center font-serif text-4xl text-ink">We'd love to hear from you</h1>
      <p className="mt-3 text-center text-sm text-stone">
        Questions about sizing, an order, or a custom piece — reach out and we'll respond within
        one business day.
      </p>

      {submitted && (
        <p className="mt-8 flex items-center gap-2 border border-gold-light bg-fog px-4 py-3 text-sm text-ink" role="status">
          <CheckIcon className="h-4 w-4 shrink-0 text-gold-dark" /> Thanks for reaching out — we'll be in touch soon.
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm text-ink">
              Name
            </label>
            <input
              id="name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={`mt-1.5 w-full border bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-gold-dark ${
                errors.name ? "border-error" : "border-line"
              }`}
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 text-xs text-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-ink">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`mt-1.5 w-full border bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-gold-dark ${
                errors.email ? "border-error" : "border-line"
              }`}
            />
            {errors.email && (
              <p id="email-error" className="mt-1.5 text-xs text-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm text-ink">
            Subject <span className="text-stone-light">(optional)</span>
          </label>
          <input
            id="subject"
            value={form.subject}
            onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
            className="mt-1.5 w-full border border-line bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-gold-dark"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm text-ink">
            Message
          </label>
          <textarea
            id="message"
            rows={5}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={`mt-1.5 w-full border bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-gold-dark ${
              errors.message ? "border-error" : "border-line"
            }`}
          />
          {errors.message && (
            <p id="message-error" className="mt-1.5 text-xs text-error" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>
    </div>
  );
}
