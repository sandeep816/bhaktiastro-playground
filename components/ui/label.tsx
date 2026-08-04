import type { LabelHTMLAttributes } from "react";

import { classNames } from "@/lib/class-names";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  disabled?: boolean;
}

export function Label({ className, disabled = false, ...props }: LabelProps) {
  return (
    <label
      data-disabled={disabled || undefined}
      className={classNames(
        "text-label font-medium text-foreground data-[disabled=true]:cursor-not-allowed data-[disabled=true]:text-subtle-foreground",
        className,
      )}
      {...props}
    />
  );
}
