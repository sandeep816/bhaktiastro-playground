import type { HTMLAttributes } from "react";

import { classNames } from "@/lib/class-names";

export type SpinnerSize = "small" | "medium" | "large";

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  label?: string;
  size?: SpinnerSize;
}

const sizeClasses: Record<SpinnerSize, string> = {
  small: "size-4",
  medium: "size-5",
  large: "size-6",
};

export function Spinner({
  className,
  label = "Loading",
  size = "medium",
  ...props
}: SpinnerProps) {
  return (
    <span
      role="status"
      className={classNames("inline-flex items-center", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={classNames(
          "animate-spin rounded-full border-2 border-current border-r-transparent",
          sizeClasses[size],
        )}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export const LoadingIndicator = Spinner;
