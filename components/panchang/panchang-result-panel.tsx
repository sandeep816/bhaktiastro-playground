import type { Ref } from "react";

import {
  Alert,
  AlertDescription,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  LoadingIndicator,
  Separator,
} from "@/components/ui";
import type { PanchangUiState } from "@/lib/panchang/panchang-ui-state";

import { PanchangCelestialSummary } from "./panchang-celestial-summary";
import { PanchangElementsGrid } from "./panchang-elements-grid";
import { PanchangEmptyState } from "./panchang-empty-state";
import { PanchangErrorState } from "./panchang-error-state";
import { PanchangTimingGrid } from "./panchang-timing-grid";

export interface PanchangResultPanelProps {
  headingRef: Ref<HTMLHeadingElement>;
  state: PanchangUiState;
}

export function PanchangResultPanel({
  headingRef,
  state,
}: PanchangResultPanelProps) {
  if (state.status === "idle") {
    return <PanchangEmptyState />;
  }

  if (state.status === "validating") {
    return (
      <Card aria-live="polite" aria-busy="true">
        <CardHeader>
          <h2 className="text-heading-3 font-semibold tracking-tight">
            Checking input values
          </h2>
          <CardDescription>
            Validating the supported Panchang fields.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (state.status === "submitting") {
    return (
      <Card aria-live="polite" aria-busy="true">
        <CardHeader>
          <h2 className="text-heading-3 font-semibold tracking-tight">
            Panchang result
          </h2>
          <CardDescription>
            The previous result has been cleared.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex min-h-24 items-center justify-center gap-3">
            <LoadingIndicator label="Calculating Panchang" />
            <span>Calculating Panchang</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (
    state.status === "validation_error" ||
    state.status === "engine_validation_error"
  ) {
    return (
      <Card>
        <CardHeader>
          <h2 className="text-heading-3 font-semibold tracking-tight">
            Panchang result
          </h2>
          <CardDescription>No result is available.</CardDescription>
        </CardHeader>
        <CardContent>
          Correct the form errors, then calculate again.
        </CardContent>
      </Card>
    );
  }

  if (state.status !== "success") {
    return (
      <PanchangErrorState
        error={state.error}
        headingRef={headingRef}
        unavailable={state.status === "unavailable"}
      />
    );
  }

  return (
    <div className="space-y-8">
      <Card role="status">
        <CardHeader>
          <h2
            ref={headingRef}
            className="text-heading-2 font-semibold tracking-tight"
            tabIndex={-1}
          >
            Panchang result
          </h2>
          <CardDescription>
            Technical calculation completed successfully.
          </CardDescription>
        </CardHeader>
      </Card>

      <PanchangTimingGrid timings={state.result.timings} />
      <Separator />
      <PanchangElementsGrid elements={state.result.elements} />
      <Separator />
      <PanchangCelestialSummary planets={state.result.planets} />
      <Alert variant="information">
        <h2 className="font-semibold">Limitations</h2>
        <AlertDescription>
          Times use the submitted fixed UTC offset and do not apply named time
          zone or daylight-saving rules. Results are technical Engine output,
          not interpretation, prediction, remedy, or favorable/unfavorable
          judgment.
        </AlertDescription>
      </Alert>
    </div>
  );
}
