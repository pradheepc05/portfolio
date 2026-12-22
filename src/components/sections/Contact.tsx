"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { buttonStyles } from "@/components/ui/Button";
import { Accent } from "@/components/ui/SectionTitle";
import { useSectionReveal } from "@/hooks/useSectionReveal";

const FIELD_CLASSES =
  "mt-2 w-full rounded-xl border border-line-strong bg-[var(--field-bg)] px-4 py-3 text-[0.95rem] text-ink placeholder:text-subtle outline-none transition-[border-color,box-shadow,background-color] duration-300 focus:border-primary/65 focus:bg-[var(--field-bg-focus)] focus:ring-2 focus:ring-primary/25 aria-[invalid=true]:border-peach";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const [formStatus, setFormStatus] = useState<{ kind: "idle" | "error" | "success"; message: string }>({
    kind: "idle",
    message: "",
  });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const { heading, headline, blurb } = portfolio.contact;
  const words = headline.trim().split(/\s+/);
  const accentWord = words.pop() ?? "";
  const headlineLead = words.join(" ");

  /**
   * Static site, no backend: validates trimmed input, shows accessible inline
   * feedback when invalid, and otherwise hands the message to the visitor's
   * email client via a `mailto:` link.
   */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!email) nextErrors.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (!message) nextErrors.message = "Please enter a message.";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFormStatus({ kind: "error", message: "Please fix the highlighted fields above." });
      const firstInvalid = nextErrors.name
        ? "contact-name"
        : nextErrors.email
          ? "contact-email"
          : "contact-message";
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    setErrors({});
    const subject = `Portfolio message from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    const mailto = `mailto:${portfolio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setFormStatus({
      kind: "success",
      message: `Opening your email app with your message. If nothing happens, email ${portfolio.email} directly.`,
    });
    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="section-pad outline-none"
    >
      <div className="shell">
        <div
          data-reveal
          className="relative overflow-hidden rounded-[2rem] border border-line bg-[image:var(--panel-grad-strong)] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-18"
        >
          {/* Ambient light + orbit lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-44 -right-24 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(141,185,240,0.22),transparent_64%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-52 -left-28 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(245,182,158,0.12),transparent_64%)] blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-28 hidden h-[24rem] w-[24rem] rounded-full border border-line md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 hidden h-[15rem] w-[15rem] rounded-full border border-line-strong md:block"
          />

          <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-3 font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase">
                <span className="text-xs text-primary">09</span>
                <span aria-hidden="true">/</span>
                <span>{heading}</span>
              </p>

              <h2
                id="contact-title"
                className="mt-6 max-w-[12ch] text-[clamp(2.4rem,5vw,4.05rem)] leading-[0.98] font-semibold tracking-[-0.05em] text-ink"
              >
                {headlineLead}{" "}
                <Accent tone="gradient">{accentWord}</Accent>
              </h2>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
                {blurb}
              </p>

              <dl className="mt-10 grid gap-7 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <dt className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase">
                    <Mail aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                    Email
                  </dt>
                  <dd className="mt-2.5">
                    <a
                      href={`mailto:${portfolio.email}`}
                      className="inline-block rounded-sm font-display text-lg font-medium tracking-[-0.02em] break-all text-ink underline-offset-4 transition-colors duration-300 hover:text-primary sm:text-xl"
                    >
                      {portfolio.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.2em] text-subtle uppercase">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                    Location
                  </dt>
                  <dd className="mt-2.5 font-display text-lg font-medium tracking-[-0.02em] text-ink sm:text-xl">
                    {portfolio.location}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-5">
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="contact-form-title"
                className="rounded-[1.6rem] border border-line-strong bg-[image:var(--panel-grad)] p-6 sm:p-8"
              >
                <h3
                  id="contact-form-title"
                  className="font-display text-2xl leading-tight font-semibold tracking-[-0.03em] text-ink sm:text-[1.7rem]"
                >
                  Send a Message
                </h3>

                <div className="mt-7 grid gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[0.6875rem] tracking-[0.16em] text-subtle uppercase"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      onChange={() => {
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your name"
                      className={FIELD_CLASSES}
                    />
                    {errors.name ? (
                      <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-peach">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[0.6875rem] tracking-[0.16em] text-subtle uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      onChange={() => {
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      className={FIELD_CLASSES}
                    />
                    {errors.email ? (
                      <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-peach">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="font-mono text-[0.6875rem] tracking-[0.16em] text-subtle uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      onChange={() => {
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Tell me about your project, opportunity, or idea…"
                      className={`${FIELD_CLASSES} resize-y`}
                    />
                    {errors.message ? (
                      <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-peach">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <button
                  type="submit"
                  className={buttonStyles({ size: "lg", className: "mt-7 w-full justify-center" })}
                >
                  Send Message
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5"
                  />
                </button>

                <p
                  role={formStatus.kind === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`mt-4 min-h-[1rem] text-xs leading-relaxed ${
                    formStatus.kind === "error"
                      ? "font-medium text-peach"
                      : formStatus.kind === "success"
                        ? "text-primary"
                        : "text-subtle"
                  }`}
                >
                  {formStatus.message}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
