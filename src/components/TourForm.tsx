"use client";

import { useState } from "react";
import { Button } from "./Button";

type TourFormProps = {
  open: boolean;
  onClose: () => void;
};

export function TourForm({ open, onClose }: TourFormProps) {
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-walnut/70"
        aria-label="Close tour form"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="tour-form-title"
        className="relative z-10 max-h-[92dvh] w-full overflow-y-auto bg-background p-6 shadow-2xl sm:max-w-lg sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 min-h-11 min-w-11 text-2xl leading-none text-foreground"
          aria-label="Close"
        >
          ×
        </button>
        {submitted ? (
          <div className="py-8 text-center">
            <h2 id="tour-form-title" className="font-serif text-3xl text-primary">
              Thank you
            </h2>
            <p className="mt-3 text-foreground-muted">
              This form is not connected to email yet. Please call{" "}
              <a className="link" href="tel:+17176797927">
                (717) 679-7927
              </a>{" "}
              or email nicole@phbchomes.com to schedule a tour.
            </p>
            <Button type="button" className="mt-6" onClick={onClose}>
              Close
            </Button>
          </div>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <h2 id="tour-form-title" className="pr-8 font-serif text-3xl text-primary">
              Schedule a Tour
            </h2>
            <p className="text-sm text-foreground-muted">
              <span className="placeholder-mark">placeholder</span>
              Form destination is not wired. Submissions stay on this page for now.
            </p>
            <label className="block text-sm font-semibold">
              Name
              <input
                required
                name="name"
                className="mt-1 min-h-11 w-full border border-border bg-background px-3"
              />
            </label>
            <label className="block text-sm font-semibold">
              Email
              <input
                required
                type="email"
                name="email"
                className="mt-1 min-h-11 w-full border border-border bg-background px-3"
              />
            </label>
            <label className="block text-sm font-semibold">
              Phone
              <input
                required
                type="tel"
                name="phone"
                className="mt-1 min-h-11 w-full border border-border bg-background px-3"
              />
            </label>
            <label className="block text-sm font-semibold">
              Home or community of interest
              <input name="interest" className="mt-1 min-h-11 w-full border border-border bg-background px-3" />
            </label>
            <label className="block text-sm font-semibold">
              Message
              <textarea
                name="message"
                rows={4}
                className="mt-1 w-full border border-border bg-background px-3 py-2"
              />
            </label>
            <Button type="submit" className="w-full">
              Request a tour
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
