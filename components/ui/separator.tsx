import type { ComponentPropsWithoutRef } from "react";

import { classNames } from "@/lib/class-names";

export interface SeparatorProps extends ComponentPropsWithoutRef<"hr"> {
  decorative?: boolean;
}

export function Separator({
  className,
  decorative = true,
  ...props
}: SeparatorProps) {
  return (
    <hr
      role={decorative ? "presentation" : "separator"}
      aria-hidden={decorative || undefined}
      className={classNames("h-px w-full border-0 bg-border", className)}
      {...props}
    />
  );
}
