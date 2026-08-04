import { forwardRef, type ButtonHTMLAttributes } from "react";

import { classNames } from "@/lib/class-names";

import { Spinner } from "./spinner";

export type ButtonVariant =
  "primary" | "secondary" | "outline" | "ghost" | "destructive";

export type ButtonSize = "small" | "medium" | "large";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  loadingLabel?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:bg-secondary/70",
  outline:
    "border border-input bg-surface text-foreground hover:bg-muted active:bg-secondary",
  ghost: "bg-transparent text-foreground hover:bg-muted active:bg-secondary",
  destructive:
    "bg-error text-error-foreground hover:bg-error/90 active:bg-error/80",
};

const sizeClasses: Record<ButtonSize, string> = {
  small: "min-h-11 px-3 py-2 text-body-small",
  medium: "min-h-11 px-4 py-2 text-body",
  large: "min-h-12 px-6 py-3 text-body",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      "aria-disabled": ariaDisabled,
      "aria-busy": ariaBusy,
      children,
      className,
      disabled,
      loading = false,
      loadingLabel = "Loading",
      size = "medium",
      type = "button",
      variant = "primary",
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={loading || ariaBusy || undefined}
        aria-disabled={isDisabled || ariaDisabled || undefined}
        className={classNames(
          "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
          "disabled:cursor-not-allowed disabled:opacity-60",
          variantClasses[variant],
          sizeClasses[size],
          className,
        )}
        {...props}
      >
        {loading ? <Spinner label={loadingLabel} size="small" /> : null}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
