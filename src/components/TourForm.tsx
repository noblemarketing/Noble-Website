"use client";

import { ContactForm } from "./ContactForm";

type TourFormProps = {
  open: boolean;
  onClose: () => void;
};

export function TourForm({ open, onClose }: TourFormProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-walnut/70"
        aria-label="Close contact form"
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
        <div className="pr-8">
          <ContactForm title="Contact Us" titleId="tour-form-title" onClose={onClose} />
        </div>
      </div>
    </div>
  );
}
