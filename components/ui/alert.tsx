import type { HTMLAttributes } from "react";

import { classNames } from "@/lib/class-names";

export type AlertVariant = "information" | "success" | "warning" | "error";

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
}

const variantClasses: Record<AlertVariant, string> = {
  information: "border-information bg-information-surface text-information",
  success: "border-success bg-success-surface text-success",
  warning: "border-warning bg-warning-surface text-warning",
  error: "border-error bg-error-surface text-error",
};

export function Alert({
  className,
  role,
  variant = "information",
  ...props
}: AlertProps) {
  return (
    <div
      role={role ?? (variant === "error" ? "alert" : "status")}
      className={classNames(
        "rounded-md border-l-4 p-4 text-body-small",
        variantClasses[variant],
        className,
      )}
      {...props}
    />
  );
}

export function AlertTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={classNames("font-semibold", className)} {...props} />;
}

export function AlertDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={classNames("mt-1", className)} {...props} />;
}
