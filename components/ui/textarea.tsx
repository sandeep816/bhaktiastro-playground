import { forwardRef, type TextareaHTMLAttributes } from "react";

import { classNames } from "@/lib/class-names";

import { fieldClassName } from "./field-styles";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={classNames(fieldClassName, "min-h-24 resize-y", className)}
      {...props}
    />
  ),
);

Textarea.displayName = "Textarea";
