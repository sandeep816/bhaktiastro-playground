import type { HTMLAttributes } from "react";

import { classNames } from "@/lib/class-names";

export type BadgeVariant =
  "neutral" | "information" | "success" | "warning" | "error";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "bg-muted text-foreground",
  information: "bg-information-surface text-information",
  success: "bg-success-surface text-success",
  warning: "bg-warning-surface text-warning",
  error: "bg-error-surface text-error",
};

export function Badge({
  className,
  variant = "neutral",
  ...props
}: BadgeProps) {
  return (
    <span
      className={classNames(
        "inline-flex min-h-6 items-center rounded-full px-2 py-1 text-caption font-medium",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}
