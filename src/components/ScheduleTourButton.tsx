"use client";

import { useState } from "react";
import { Button } from "./Button";
import { TourForm } from "./TourForm";

export function ScheduleTourButton({
  className = "",
  variant = "primary",
  children = "Schedule a Tour",
}: {
  className?: string;
  variant?: "primary" | "secondary" | "secondaryOnDark";
  children?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button type="button" variant={variant} className={className} onClick={() => setOpen(true)}>
        {children}
      </Button>
      <TourForm open={open} onClose={() => setOpen(false)} />
    </>
  );
}
