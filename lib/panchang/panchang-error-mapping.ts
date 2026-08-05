import type { PanchangFormError } from "@/lib/panchang/panchang-form-contract";
import {
  isEngineFrameworkValidationResponse,
  isEngineTechnicalError,
  isJsonObject,
} from "@/lib/contracts/bhaktiastro-engine-guards";
import type { PlaygroundProxyErrorCode } from "@/lib/contracts/bhaktiastro-engine";

export type PanchangErrorSource =
  | "engine_framework_validation"
  | "engine_technical"
  | "invalid_response"
  | "local_form"
  | "playground_proxy";

export interface PanchangUiError {
  code: string;
  fieldErrors: { field: string | null; message: string }[];
  message: string;
  source: PanchangErrorSource;
  title: string;
}

export type PanchangErrorMapping =
  | { error: PanchangUiError; state: "engine_technical_error" }
  | { error: PanchangUiError; state: "engine_validation_error" }
  | { error: PanchangUiError; state: "proxy_error" }
  | { error: PanchangUiError; state: "unavailable" }
  | { error: PanchangUiError; state: "validation_error" };

export function mapPanchangFormErrors(
  errors: PanchangFormError[],
): PanchangErrorMapping {
  return {
    error: {
      code: "form_validation_failed",
      fieldErrors: errors.map(({ field, message }) => ({ field, message })),
      message: "Review the highlighted Panchang input values.",
      source: "local_form",
      title: "Check the form",
    },
    state: "validation_error",
  };
}

function isPath(value: unknown): value is (number | string)[] {
  return (
    Array.isArray(value) &&
    value.every(
      (part) =>
        typeof part === "string" ||
        (typeof part === "number" &&
          Number.isFinite(part) &&
          Number.isInteger(part)),
    )
  );
}

function isProxyErrorCode(value: unknown): value is PlaygroundProxyErrorCode {
  return (
    value === "engine_configuration_invalid" ||
    value === "engine_response_invalid" ||
    value === "engine_transport_failed" ||
    value === "invalid_request_body"
  );
}

function isProxyError(value: unknown): value is {
  details: { code: string; path: (number | string)[] }[];
  error: PlaygroundProxyErrorCode;
  message: string;
  schema_version: "1.0";
  source: "playground_proxy";
} {
  return (
    isJsonObject(value) &&
    value.schema_version === "1.0" &&
    value.source === "playground_proxy" &&
    isProxyErrorCode(value.error) &&
    typeof value.message === "string" &&
    Array.isArray(value.details) &&
    value.details.every(
      (detail) =>
        isJsonObject(detail) &&
        typeof detail.code === "string" &&
        isPath(detail.path),
    )
  );
}

export function mapPanchangHttpError(
  status: number,
  body: unknown,
): PanchangErrorMapping {
  if (status === 422 && isEngineFrameworkValidationResponse(body)) {
    return {
      error: {
        code: "engine_validation_failed",
        fieldErrors: body.detail.map(({ loc, msg }) => ({
          field: loc.length > 0 ? String(loc.at(-1)) : null,
          message: msg,
        })),
        message: "The Engine rejected one or more request fields.",
        source: "engine_framework_validation",
        title: "Check the submitted values",
      },
      state: "engine_validation_error",
    };
  }

  if (isEngineTechnicalError(body)) {
    return {
      error: {
        code: body.error,
        fieldErrors: [],
        message: body.message,
        source: "engine_technical",
        title: status >= 500 ? "Engine unavailable" : "Request not accepted",
      },
      state: "engine_technical_error",
    };
  }

  if (isProxyError(body)) {
    const unavailable = body.error === "engine_transport_failed";
    const message =
      body.error === "engine_configuration_invalid"
        ? "The Engine connection is not configured."
        : body.error === "engine_response_invalid"
          ? "The Engine returned an unsupported response."
          : body.error === "invalid_request_body"
            ? "The Panchang request was not accepted."
            : "The Engine could not be reached.";
    return {
      error: {
        code: body.error,
        fieldErrors: [],
        message,
        source: "playground_proxy",
        title: unavailable
          ? "Engine unavailable"
          : "Request could not complete",
      },
      state: unavailable ? "unavailable" : "proxy_error",
    };
  }

  return {
    error: {
      code: "invalid_response",
      fieldErrors: [],
      message: "The service returned an unsupported response.",
      source: "invalid_response",
      title: "Result unavailable",
    },
    state: "unavailable",
  };
}
