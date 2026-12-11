"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { Button } from "./Button";

const fieldClass =
  "mt-1 min-h-11 w-full border border-border bg-background px-3 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ContactForm({
  title = "Send a note",
  titleId = "contact-form-title",
  onClose,
}: {
  title?: string;
  titleId?: string;
  onClose?: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="py-4 text-center sm:py-6">
        <h2 id={titleId} className="font-serif text-3xl text-primary">
          Thank you
        </h2>
        <p className="mt-3 text-foreground-muted">
          Please call{" "}
          <a className="link" href={`tel:${site.phoneTel}`}>
            {site.phoneDisplay}
          </a>{" "}
          or email{" "}
          <a className="link" href={`mailto:${site.email}`}>
            {site.email}
          </a>{" "}
          so we don&apos;t miss your note.
        </p>
        {onClose ? (
          <Button type="button" className="mt-6" onClick={onClose}>
            Close
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <h2 id={titleId} className="font-serif text-3xl text-primary">
        {title}
      </h2>
      <label className="block text-sm font-semibold">
        Name
        <input required name="name" autoComplete="name" className={fieldClass} />
      </label>
      <label className="block text-sm font-semibold">
        Email
        <input required type="email" name="email" autoComplete="email" className={fieldClass} />
      </label>
      <label className="block text-sm font-semibold">
        Phone
        <input required type="tel" name="phone" autoComplete="tel" className={fieldClass} />
      </label>
      <label className="block text-sm font-semibold">
        Home or community of interest
        <input name="interest" className={fieldClass} />
      </label>
      <label className="block text-sm font-semibold">
        Message
        <textarea name="message" rows={4} className={`${fieldClass} py-2`} />
      </label>
      <Button type="submit" className="w-full">
        Contact Us
      </Button>
    </form>
  );
}
