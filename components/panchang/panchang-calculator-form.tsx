import type { FormEvent, Ref, RefObject } from "react";

import {
  Alert,
  AlertDescription,
  Button,
  Input,
  Label,
  Select,
} from "@/components/ui";
import type { PanchangUiError } from "@/lib/panchang/panchang-error-mapping";
import type {
  PanchangFormField,
  PanchangFormValues,
} from "@/lib/panchang/panchang-form-contract";

export interface PanchangCalculatorFormProps {
  error: PanchangUiError | null;
  formRef: RefObject<HTMLFormElement | null>;
  isBusy: boolean;
  isSubmitting: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onValuesChange: (values: PanchangFormValues) => void;
  summaryRef: Ref<HTMLHeadingElement>;
  values: PanchangFormValues;
}

function errorForField(
  error: PanchangUiError | null,
  field: PanchangFormField,
): string | null {
  const transportField = field === "timezoneOffset" ? "timezone_offset" : field;
  return (
    error?.fieldErrors.find(
      (item) => item.field === field || item.field === transportField,
    )?.message ?? null
  );
}

function describedBy(helpId: string, errorId: string, message: string | null) {
  return message === null ? helpId : `${helpId} ${errorId}`;
}

export function PanchangCalculatorForm({
  error,
  formRef,
  isBusy,
  isSubmitting,
  onSubmit,
  onValuesChange,
  summaryRef,
  values,
}: PanchangCalculatorFormProps) {
  const yearError = errorForField(error, "year");
  const monthError = errorForField(error, "month");
  const dayError = errorForField(error, "day");
  const hourError = errorForField(error, "hour");
  const minuteError = errorForField(error, "minute");
  const secondError = errorForField(error, "second");
  const latitudeError = errorForField(error, "latitude");
  const longitudeError = errorForField(error, "longitude");
  const timezoneError = errorForField(error, "timezoneOffset");
  const languageError = errorForField(error, "language");
  const ayanamsaError = errorForField(error, "ayanamsa");

  return (
    <form ref={formRef} className="space-y-6" noValidate onSubmit={onSubmit}>
      {error === null ? null : (
        <Alert variant="error">
          <h2 ref={summaryRef} className="font-semibold" tabIndex={-1}>
            {error.title}
          </h2>
          <AlertDescription>{error.message}</AlertDescription>
          {error.fieldErrors.length === 0 ? null : (
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {error.fieldErrors.map((item, index) => (
                <li key={`${item.field ?? "form"}-${index}`}>{item.message}</li>
              ))}
            </ul>
          )}
        </Alert>
      )}

      <fieldset className="space-y-4">
        <legend className="text-heading-4 font-semibold">Date</legend>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <div className="space-y-2">
            <Label htmlFor="panchang-year">Year</Label>
            <Input
              id="panchang-year"
              name="year"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="YYYY"
              required
              disabled={isSubmitting}
              value={values.year}
              aria-invalid={yearError === null ? undefined : true}
              aria-describedby={describedBy(
                "panchang-year-help",
                "panchang-year-error",
                yearError,
              )}
              onChange={(event) =>
                onValuesChange({ ...values, year: event.target.value })
              }
            />
            <p
              id="panchang-year-help"
              className="text-caption text-muted-foreground"
            >
              Whole number from 1900 to 2100. Example: 2026.
            </p>
            <FieldError id="panchang-year-error" message={yearError} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="panchang-month">Month</Label>
            <Input
              id="panchang-month"
              name="month"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="MM"
              required
              disabled={isSubmitting}
              value={values.month}
              aria-invalid={monthError === null ? undefined : true}
              aria-describedby={describedBy(
                "panchang-month-help",
                "panchang-month-error",
                monthError,
              )}
              onChange={(event) =>
                onValuesChange({ ...values, month: event.target.value })
              }
            />
            <p
              id="panchang-month-help"
              className="text-caption text-muted-foreground"
            >
              Whole number from 1 to 12. Example: 8.
            </p>
            <FieldError id="panchang-month-error" message={monthError} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="panchang-day">Day</Label>
            <Input
              id="panchang-day"
              name="day"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="DD"
              required
              disabled={isSubmitting}
              value={values.day}
              aria-invalid={dayError === null ? undefined : true}
              aria-describedby={describedBy(
                "panchang-day-help",
                "panchang-day-error",
                dayError,
              )}
              onChange={(event) =>
                onValuesChange({ ...values, day: event.target.value })
              }
            />
            <p
              id="panchang-day-help"
              className="text-caption text-muted-foreground"
            >
              Whole number from 1 to 31. The Engine checks the complete date.
            </p>
            <FieldError id="panchang-day-error" message={dayError} />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-heading-4 font-semibold">Time</legend>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          <TimeField
            id="hour"
            label="Hour"
            help="Local hour from 0 to 23."
            value={values.hour}
            error={hourError}
            disabled={isSubmitting}
            onChange={(value) => onValuesChange({ ...values, hour: value })}
          />
          <TimeField
            id="minute"
            label="Minute"
            help="Whole number from 0 to 59."
            value={values.minute}
            error={minuteError}
            disabled={isSubmitting}
            onChange={(value) => onValuesChange({ ...values, minute: value })}
          />
          <TimeField
            id="second"
            label="Second"
            help="Whole number from 0 to 59."
            value={values.second}
            error={secondError}
            disabled={isSubmitting}
            onChange={(value) => onValuesChange({ ...values, second: value })}
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-heading-4 font-semibold">
          Location and fixed offset
        </legend>
        <div className="space-y-4">
          <DecimalField
            id="latitude"
            label="Latitude"
            help="Decimal degrees from −90 to 90; north is positive. Example: 26.2389."
            value={values.latitude}
            error={latitudeError}
            disabled={isSubmitting}
            onChange={(value) => onValuesChange({ ...values, latitude: value })}
          />
          <DecimalField
            id="longitude"
            label="Longitude"
            help="Decimal degrees from −180 to 180; east is positive. Example: 73.0243."
            value={values.longitude}
            error={longitudeError}
            disabled={isSubmitting}
            onChange={(value) =>
              onValuesChange({ ...values, longitude: value })
            }
          />
          <DecimalField
            id="timezoneOffset"
            label="UTC offset"
            help="Fixed decimal UTC hours from −12 to 14. Named time zones and daylight-saving rules are not supported."
            value={values.timezoneOffset}
            error={timezoneError}
            disabled={isSubmitting}
            onChange={(value) =>
              onValuesChange({ ...values, timezoneOffset: value })
            }
          />
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="text-heading-4 font-semibold">
          Calculation settings
        </legend>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="panchang-language">
              Response language preference
            </Label>
            <Select
              id="panchang-language"
              name="language"
              required
              disabled={isSubmitting}
              value={values.language}
              aria-invalid={languageError === null ? undefined : true}
              aria-describedby={describedBy(
                "panchang-language-help",
                "panchang-language-error",
                languageError,
              )}
              onChange={(event) => {
                if (
                  event.target.value === "hi" ||
                  event.target.value === "en"
                ) {
                  onValuesChange({
                    ...values,
                    language: event.target.value,
                  });
                }
              }}
            >
              <option value="hi">Hindi</option>
              <option value="en">English</option>
            </Select>
            <p
              id="panchang-language-help"
              className="text-caption text-muted-foreground"
            >
              Compatibility setting. The Engine returns multilingual names; this
              does not translate the interface.
            </p>
            <FieldError id="panchang-language-error" message={languageError} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="panchang-ayanamsa">Ayanamsha</Label>
            <Select
              id="panchang-ayanamsa"
              name="ayanamsa"
              required
              disabled={isSubmitting}
              value={values.ayanamsa}
              aria-invalid={ayanamsaError === null ? undefined : true}
              aria-describedby={describedBy(
                "panchang-ayanamsa-help",
                "panchang-ayanamsa-error",
                ayanamsaError,
              )}
              onChange={(event) => {
                if (event.target.value === "lahiri") {
                  onValuesChange({ ...values, ayanamsa: "lahiri" });
                }
              }}
            >
              <option value="lahiri">Lahiri</option>
            </Select>
            <p
              id="panchang-ayanamsa-help"
              className="text-caption text-muted-foreground"
            >
              Only Lahiri Ayanamsha is currently supported.
            </p>
            <FieldError id="panchang-ayanamsa-error" message={ayanamsaError} />
          </div>
        </div>
      </fieldset>

      <Button
        type="submit"
        className="w-full"
        loading={isSubmitting}
        loadingLabel="Calculating Panchang"
        disabled={isBusy}
      >
        {isSubmitting ? "Calculating Panchang" : "Calculate Panchang"}
      </Button>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message: string | null }) {
  return message === null ? null : (
    <p id={id} className="text-body-small text-error">
      {message}
    </p>
  );
}

function TimeField({
  disabled,
  error,
  help,
  id,
  label,
  onChange,
  value,
}: {
  disabled: boolean;
  error: string | null;
  help: string;
  id: "hour" | "minute" | "second";
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  const inputId = `panchang-${id}`;
  const helpId = `${inputId}-help`;
  const errorId = `${inputId}-error`;
  return (
    <div className="space-y-2">
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        id={inputId}
        name={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        required
        disabled={disabled}
        value={value}
        aria-invalid={error === null ? undefined : true}
        aria-describedby={describedBy(helpId, errorId, error)}
        onChange={(event) => onChange(event.target.value)}
      />
      <p id={helpId} className="text-caption text-muted-foreground">
        {help}
      </p>
      <FieldError id={errorId} message={error} />
    </div>
  );
}

function DecimalField({
  disabled,
  error,
  help,
  id,
  label,
  onChange,
  value,
}: {
  disabled: boolean;
  error: string | null;
  help: string;
  id: "latitude" | "longitude" | "timezoneOffset";
  label: string;
  onChange: (value: string) => void;
  value: string;
}) {
  const inputId = `panchang-${id}`;
  const helpId = `${inputId}-help`;
  const errorId = `${inputId}-error`;
  return (
    <div className="space-y-2">
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        id={inputId}
        name={id}
        aria-label={
          id === "timezoneOffset"
            ? "Coordinated Universal Time (UTC) offset"
            : undefined
        }
        type="text"
        inputMode="decimal"
        autoComplete="off"
        required
        disabled={disabled}
        value={value}
        aria-invalid={error === null ? undefined : true}
        aria-describedby={describedBy(helpId, errorId, error)}
        onChange={(event) => onChange(event.target.value)}
      />
      <p id={helpId} className="text-caption text-muted-foreground">
        {help}
      </p>
      <FieldError id={errorId} message={error} />
    </div>
  );
}
