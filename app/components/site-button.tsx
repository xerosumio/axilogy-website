"use client";

import type { ComponentPropsWithoutRef } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { playClickSound } from "./click-sound";
import { flashControl } from "./pilot-feedback";
import controls from "./pilot-interactions.module.css";
import brand from "./home-opening.module.css";

type SiteButtonProps = Omit<ComponentPropsWithoutRef<typeof Button>, "asChild"> & {
  tone?: "primary" | "secondary";
};

export default function SiteButton({
  tone = "primary",
  className,
  children,
  onClick,
  ...props
}: SiteButtonProps) {
  const primary = tone === "primary";

  return (
    <Button
      {...props}
      className={cn(
        controls.control,
        brand.action,
        primary ? brand.mainAction : brand.secondaryAction,
        className,
      )}
      onClick={(event) => {
        if (primary) playClickSound();
        else flashControl(event);
        onClick?.(event);
      }}
    >
      {children}
      {primary && <span className={brand.buttonLight} aria-hidden="true" />}
    </Button>
  );
}
