import { forwardRef, type InputHTMLAttributes } from "react";

import { classNames } from "@/lib/class-names";

import { fieldClassName } from "./field-styles";

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={classNames(fieldClassName, className)}
      {...props}
    />
  ),
);

Input.displayName = "Input";
