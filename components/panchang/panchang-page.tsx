"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import { Card, CardContent, CardHeader } from "@/components/ui";
import {
  mapPanchangFormErrors,
  mapPanchangHttpError,
} from "@/lib/panchang/panchang-error-mapping";
import {
  convertPanchangFormToRequest,
  PANCHANG_FORM_DEFAULTS,
  type PanchangFormField,
  type PanchangFormValues,
} from "@/lib/panchang/panchang-form-contract";
import {
  toPanchangErrorState,
  type PanchangUiState,
} from "@/lib/panchang/panchang-ui-state";
import { mapPanchangResponseToViewModel } from "@/lib/panchang/panchang-view-model";

import { PanchangCalculatorForm } from "./panchang-calculator-form";
import { PanchangResultPanel } from "./panchang-result-panel";

const FORM_ERROR_STATES = new Set<PanchangUiState["status"]>([
  "validation_error",
  "engine_validation_error",
]);

function knownFormField(field: string | null): PanchangFormField | null {
  switch (field) {
    case "year":
    case "month":
    case "day":
    case "hour":
    case "minute":
    case "second":
    case "latitude":
    case "longitude":
    case "language":
    case "ayanamsa":
      return field;
    case "timezone_offset":
    case "timezoneOffset":
      return "timezoneOffset";
    default:
      return null;
  }
}

function focusResult(
  heading: HTMLHeadingElement,
  shouldScrollOnNarrowScreen: boolean,
) {
  heading.focus({ preventScroll: true });
  if (
    shouldScrollOnNarrowScreen &&
    window.matchMedia("(max-width: 1023px)").matches
  ) {
    const bounds = heading.getBoundingClientRect();
    if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
      heading.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }
}

export function PanchangPage() {
  const [values, setValues] = useState<PanchangFormValues>({
    ...PANCHANG_FORM_DEFAULTS,
  });
  const [state, setState] = useState<PanchangUiState>({ status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const formSummaryRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const submissionActiveRef = useRef(false);

  useEffect(() => {
    if (
      state.status === "validation_error" ||
      state.status === "engine_validation_error"
    ) {
      const firstField = state.error.fieldErrors
        .map(({ field }) => knownFormField(field))
        .find((field) => field !== null);
      if (firstField !== undefined) {
        const control = formRef.current?.elements.namedItem(firstField);
        if (control instanceof HTMLElement) {
          control.focus();
          return;
        }
      }
      formSummaryRef.current?.focus();
      return;
    }

    if (state.status === "success") {
      const heading = resultHeadingRef.current;
      if (heading !== null) {
        focusResult(heading, true);
      }
      return;
    }

    if (
      state.status === "engine_technical_error" ||
      state.status === "proxy_error" ||
      state.status === "unavailable"
    ) {
      const heading = resultHeadingRef.current;
      if (heading !== null) {
        focusResult(heading, true);
      }
    }
  }, [state]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionActiveRef.current) {
      return;
    }

    submissionActiveRef.current = true;
    setState({ status: "validating" });
    await new Promise<void>((resolve) => window.setTimeout(resolve, 0));
    const conversion = convertPanchangFormToRequest(values);
    if (!conversion.ok) {
      setState(toPanchangErrorState(mapPanchangFormErrors(conversion.errors)));
      submissionActiveRef.current = false;
      return;
    }

    setState({ status: "submitting" });
    try {
      const response = await fetch("/api/engine/panchang", {
        body: JSON.stringify(conversion.request),
        cache: "no-store",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        method: "POST",
      });
      const body = await readJsonBody(response);

      if (!response.ok) {
        setState(
          toPanchangErrorState(mapPanchangHttpError(response.status, body)),
        );
        return;
      }

      const mapped = mapPanchangResponseToViewModel(body);
      if (!mapped.ok) {
        setState(toPanchangErrorState(mapPanchangHttpError(0, undefined)));
        return;
      }

      setState({ result: mapped.value, status: "success" });
    } catch {
      setState(toPanchangErrorState(mapPanchangHttpError(0, undefined)));
    } finally {
      submissionActiveRef.current = false;
    }
  }

  const formError =
    FORM_ERROR_STATES.has(state.status) && "error" in state
      ? state.error
      : null;
  const isBusy = state.status === "validating" || state.status === "submitting";

  return (
    <main className="min-h-svh bg-background px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-standard space-y-8">
        <header className="max-w-3xl space-y-3">
          <h1 className="text-heading-1 font-semibold tracking-tight">
            Panchang Calculator
          </h1>
          <p className="text-body-large text-muted-foreground">
            Calculate and inspect a technical Panchang result using supported
            BhaktiAstro Engine inputs.
          </p>
          <p className="text-body-small text-muted-foreground">
            Enter a fixed numeric Coordinated Universal Time (UTC) offset. Named
            time zones and daylight-saving rules are not supported.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-8">
          <Card className="min-w-0">
            <CardHeader>
              <h2 className="text-heading-2 font-semibold tracking-tight">
                Calculation inputs
              </h2>
            </CardHeader>
            <CardContent>
              <PanchangCalculatorForm
                error={formError}
                formRef={formRef}
                isBusy={isBusy}
                isSubmitting={state.status === "submitting"}
                onSubmit={handleSubmit}
                onValuesChange={setValues}
                summaryRef={formSummaryRef}
                values={values}
              />
            </CardContent>
          </Card>

          <section aria-label="Panchang result region" className="min-w-0">
            <PanchangResultPanel headingRef={resultHeadingRef} state={state} />
          </section>
        </div>
      </div>
    </main>
  );
}

async function readJsonBody(response: Response): Promise<unknown> {
  const text = await response.text();
  if (text === "") {
    return undefined;
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}
