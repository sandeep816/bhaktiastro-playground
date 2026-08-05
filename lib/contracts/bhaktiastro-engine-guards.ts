import type {
  EngineFrameworkValidationIssue,
  EngineFrameworkValidationResponse,
  EngineHealthResponse,
  EngineTechnicalError,
  EngineTechnicalErrorDetail,
  JsonObject,
  JsonValue,
  PanchangRequest,
  PlaygroundProxyErrorDetail,
} from "@/lib/contracts/bhaktiastro-engine";

const PANCHANG_REQUEST_KEYS = new Set([
  "ayanamsa",
  "day",
  "hour",
  "language",
  "latitude",
  "longitude",
  "minute",
  "month",
  "second",
  "timezone_offset",
  "year",
]);

type PanchangRequestParseResult =
  | { ok: true; value: PanchangRequest }
  | { details: PlaygroundProxyErrorDetail[]; ok: false };

export function isJsonObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isJsonValue(value: unknown): value is JsonValue {
  if (
    value === null ||
    typeof value === "boolean" ||
    typeof value === "string"
  ) {
    return true;
  }

  if (typeof value === "number") {
    return Number.isFinite(value);
  }

  if (Array.isArray(value)) {
    return value.every(isJsonValue);
  }

  return (
    isJsonObject(value) &&
    Object.values(value).every((item) => isJsonValue(item))
  );
}

function invalidField(path: string, code: string): PanchangRequestParseResult {
  return { details: [{ code, path: [path] }], ok: false };
}

function isIntegerInRange(
  value: unknown,
  minimum: number,
  maximum: number,
): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    Number.isInteger(value) &&
    value >= minimum &&
    value <= maximum
  );
}

function isNumberInRange(
  value: unknown,
  minimum: number,
  maximum: number,
): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= minimum &&
    value <= maximum
  );
}

export function parsePanchangRequest(
  value: unknown,
): PanchangRequestParseResult {
  if (!isJsonObject(value)) {
    return {
      details: [{ code: "object_required", path: [] }],
      ok: false,
    };
  }

  if (Object.keys(value).some((key) => !PANCHANG_REQUEST_KEYS.has(key))) {
    return {
      details: [{ code: "unexpected_field", path: [] }],
      ok: false,
    };
  }

  if (!isIntegerInRange(value.year, 1900, 2100)) {
    return invalidField("year", "invalid_integer");
  }
  if (!isIntegerInRange(value.month, 1, 12)) {
    return invalidField("month", "invalid_integer");
  }
  if (!isIntegerInRange(value.day, 1, 31)) {
    return invalidField("day", "invalid_integer");
  }
  if (value.hour !== undefined && !isIntegerInRange(value.hour, 0, 23)) {
    return invalidField("hour", "invalid_integer");
  }
  if (value.minute !== undefined && !isIntegerInRange(value.minute, 0, 59)) {
    return invalidField("minute", "invalid_integer");
  }
  if (value.second !== undefined && !isIntegerInRange(value.second, 0, 59)) {
    return invalidField("second", "invalid_integer");
  }
  if (
    value.timezone_offset !== undefined &&
    !isNumberInRange(value.timezone_offset, -12, 14)
  ) {
    return invalidField("timezone_offset", "invalid_number");
  }
  if (!isNumberInRange(value.latitude, -90, 90)) {
    return invalidField("latitude", "invalid_number");
  }
  if (!isNumberInRange(value.longitude, -180, 180)) {
    return invalidField("longitude", "invalid_number");
  }
  if (
    value.language !== undefined &&
    value.language !== "hi" &&
    value.language !== "en"
  ) {
    return invalidField("language", "invalid_enum");
  }
  if (value.ayanamsa !== undefined && value.ayanamsa !== "lahiri") {
    return invalidField("ayanamsa", "invalid_enum");
  }

  return {
    ok: true,
    value: {
      ...(value.ayanamsa === undefined ? {} : { ayanamsa: value.ayanamsa }),
      day: value.day,
      ...(value.hour === undefined ? {} : { hour: value.hour }),
      ...(value.language === undefined ? {} : { language: value.language }),
      latitude: value.latitude,
      longitude: value.longitude,
      ...(value.minute === undefined ? {} : { minute: value.minute }),
      month: value.month,
      ...(value.second === undefined ? {} : { second: value.second }),
      ...(value.timezone_offset === undefined
        ? {}
        : { timezone_offset: value.timezone_offset }),
      year: value.year,
    },
  };
}

export function isEngineHealthResponse(
  value: unknown,
): value is EngineHealthResponse {
  return (
    isJsonObject(value) &&
    value.status === "ok" &&
    typeof value.app === "string" &&
    value.app.length > 0 &&
    typeof value.version === "string" &&
    value.version.length > 0
  );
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

function isFrameworkValidationIssue(
  value: unknown,
): value is EngineFrameworkValidationIssue {
  return (
    isJsonObject(value) &&
    typeof value.type === "string" &&
    isPath(value.loc) &&
    typeof value.msg === "string"
  );
}

export function isEngineFrameworkValidationResponse(
  value: unknown,
): value is EngineFrameworkValidationResponse {
  return (
    isJsonObject(value) &&
    Array.isArray(value.detail) &&
    value.detail.every(isFrameworkValidationIssue)
  );
}

export function sanitizeFrameworkValidationResponse(
  value: EngineFrameworkValidationResponse,
): EngineFrameworkValidationResponse {
  return {
    detail: value.detail.map(({ loc, msg, type }) => ({ loc, msg, type })),
  };
}

function isEngineTechnicalErrorDetail(
  value: unknown,
): value is EngineTechnicalErrorDetail {
  return (
    isJsonObject(value) &&
    Object.keys(value).length === 2 &&
    typeof value.code === "string" &&
    isPath(value.path)
  );
}

export function isEngineTechnicalError(
  value: unknown,
): value is EngineTechnicalError {
  return (
    isJsonObject(value) &&
    Object.keys(value).length === 4 &&
    value.schema_version === "1.0" &&
    typeof value.error === "string" &&
    typeof value.message === "string" &&
    Array.isArray(value.details) &&
    value.details.every(isEngineTechnicalErrorDetail)
  );
}
