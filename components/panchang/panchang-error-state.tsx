import type { Ref } from "react";

import { Alert, AlertDescription } from "@/components/ui";
import type { PanchangUiError } from "@/lib/panchang/panchang-error-mapping";

export interface PanchangErrorStateProps {
  error: PanchangUiError;
  headingRef?: Ref<HTMLHeadingElement>;
  unavailable?: boolean;
}

export function PanchangErrorState({
  error,
  headingRef,
  unavailable = false,
}: PanchangErrorStateProps) {
  return (
    <Alert variant={unavailable ? "warning" : "error"}>
      <h2
        ref={headingRef}
        id="panchang-error-heading"
        className="font-semibold"
        tabIndex={-1}
      >
        {error.title}
      </h2>
      <AlertDescription>{error.message}</AlertDescription>
      <p className="mt-3 text-body-small">
        Review the form and submit again when ready.
      </p>
      <details className="mt-3 text-body-small">
        <summary className="min-h-11 cursor-pointer py-2 font-medium">
          Technical error code
        </summary>
        <code className="block [overflow-wrap:anywhere] rounded-sm bg-surface px-2 py-1">
          {error.code}
        </code>
      </details>
    </Alert>
  );
}
