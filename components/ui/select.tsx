import { forwardRef, type SelectHTMLAttributes } from "react";

import { classNames } from "@/lib/class-names";

import { fieldClassName } from "./field-styles";

export type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={classNames(fieldClassName, "appearance-auto", className)}
      {...props}
    >
      {children}
    </select>
  ),
);

Select.displayName = "Select";
