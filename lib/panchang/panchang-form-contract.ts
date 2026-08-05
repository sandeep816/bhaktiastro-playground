import { isJsonObject } from "@/lib/contracts/bhaktiastro-engine-guards";
import type { PanchangRequest } from "@/lib/contracts/bhaktiastro-engine";

export type PanchangFormField =
  | "year"
  | "month"
  | "day"
  | "hour"
  | "minute"
  | "second"
  | "latitude"
  | "longitude"
  | "timezoneOffset"
  | "language"
  | "ayanamsa";

export interface PanchangFormValues {
  ayanamsa: "lahiri";
  day: string;
  hour: string;
  language: "en" | "hi";
  latitude: string;
  longitude: string;
  minute: string;
  month: string;
  second: string;
  timezoneOffset: string;
  year: string;
}

export const PANCHANG_FORM_DEFAULTS: PanchangFormValues = {
  ayanamsa: "lahiri",
  day: "",
  hour: "12",
  language: "hi",
  latitude: "",
  longitude: "",
  minute: "0",
  month: "",
  second: "0",
  timezoneOffset: "5.5",
  year: "",
};

export const PANCHANG_FORM_FIELD_ORDER: readonly PanchangFormField[] = [
  "year",
  "month",
  "day",
  "hour",
  "minute",
  "second",
  "latitude",
  "longitude",
  "timezoneOffset",
  "language",
  "ayanamsa",
];

export interface PanchangFormError {
  code:
    | "invalid_format"
    | "out_of_range"
    | "required"
    | "unexpected_field"
    | "unsupported_value";
  field: PanchangFormField | null;
  message: string;
}

export type PanchangFormConversion =
  | { ok: true; request: PanchangRequest }
  | { errors: PanchangFormError[]; ok: false };

type PanchangFormFailure = Extract<PanchangFormConversion, { ok: false }>;

const FORM_KEYS: ReadonlySet<string> = new Set(PANCHANG_FORM_FIELD_ORDER);

const REQUIRED_MESSAGES: Record<PanchangFormField, string> = {
  ayanamsa: "Ayanamsha is required.",
  day: "Day is required.",
  hour: "Hour is required.",
  language: "Language is required.",
  latitude: "Latitude is required.",
  longitude: "Longitude is required.",
  minute: "Minute is required.",
  month: "Month is required.",
  second: "Second is required.",
  timezoneOffset: "UTC offset is required.",
  year: "Year is required.",
};

const RANGE_MESSAGES: Partial<Record<PanchangFormField, string>> = {
  day: "Enter a whole day from 1 to 31.",
  hour: "Enter a whole hour from 0 to 23.",
  latitude: "Enter a latitude from -90 to 90.",
  longitude: "Enter a longitude from -180 to 180.",
  minute: "Enter a whole minute from 0 to 59.",
  month: "Enter a whole month from 1 to 12.",
  second: "Enter a whole second from 0 to 59.",
  timezoneOffset: "Enter a fixed UTC offset from -12 to 14.",
  year: "Enter a whole year from 1900 to 2100.",
};

function error(
  field: PanchangFormField,
  code: PanchangFormError["code"],
  message: string,
): PanchangFormFailure {
  return { errors: [{ code, field, message }], ok: false };
}

function readString(
  value: unknown,
  field: PanchangFormField,
): { ok: true; value: string } | PanchangFormFailure {
  if (typeof value !== "string") {
    return error(field, "invalid_format", `${field} must be text.`);
  }
  if (value === "") {
    return error(field, "required", REQUIRED_MESSAGES[field]);
  }
  if (value !== value.trim()) {
    return error(
      field,
      "invalid_format",
      "Remove spaces before or after the value.",
    );
  }
  return { ok: true, value };
}

function parseNumberField(
  value: unknown,
  field: PanchangFormField,
  minimum: number,
  maximum: number,
  integer: boolean,
): { ok: true; value: number } | PanchangFormFailure {
  const text = readString(value, field);
  if (!text.ok) {
    return text;
  }

  const pattern = integer ? /^\d+$/ : /^-?(?:\d+|\d*\.\d+)$/;
  if (!pattern.test(text.value)) {
    return error(
      field,
      "invalid_format",
      integer
        ? "Enter digits only, without decimals."
        : "Enter a decimal number without units or exponent notation.",
    );
  }

  const number = Number(text.value);
  if (
    !Number.isFinite(number) ||
    (integer && !Number.isInteger(number)) ||
    number < minimum ||
    number > maximum
  ) {
    return error(
      field,
      "out_of_range",
      RANGE_MESSAGES[field] ?? "The value is outside the supported range.",
    );
  }

  return { ok: true, value: number };
}

export function convertPanchangFormToRequest(
  value: unknown,
): PanchangFormConversion {
  if (!isJsonObject(value)) {
    return {
      errors: [
        {
          code: "invalid_format",
          field: null,
          message: "Panchang form values must be an object.",
        },
      ],
      ok: false,
    };
  }

  if (Object.keys(value).some((key) => !FORM_KEYS.has(key))) {
    return {
      errors: [
        {
          code: "unexpected_field",
          field: null,
          message: "The form contains an unsupported field.",
        },
      ],
      ok: false,
    };
  }

  const year = parseNumberField(value.year, "year", 1900, 2100, true);
  const month = parseNumberField(value.month, "month", 1, 12, true);
  const day = parseNumberField(value.day, "day", 1, 31, true);
  const hour = parseNumberField(value.hour, "hour", 0, 23, true);
  const minute = parseNumberField(value.minute, "minute", 0, 59, true);
  const second = parseNumberField(value.second, "second", 0, 59, true);
  const latitude = parseNumberField(value.latitude, "latitude", -90, 90, false);
  const longitude = parseNumberField(
    value.longitude,
    "longitude",
    -180,
    180,
    false,
  );
  const timezoneOffset = parseNumberField(
    value.timezoneOffset,
    "timezoneOffset",
    -12,
    14,
    false,
  );
  const conversions = [
    year,
    month,
    day,
    hour,
    minute,
    second,
    latitude,
    longitude,
    timezoneOffset,
  ];
  const failed = conversions.find((conversion) => !conversion.ok);
  if (failed !== undefined && !failed.ok) {
    return failed;
  }

  if (value.language !== "hi" && value.language !== "en") {
    return error(
      "language",
      value.language === "" ? "required" : "unsupported_value",
      value.language === ""
        ? REQUIRED_MESSAGES.language
        : "Choose Hindi or English.",
    );
  }
  if (value.ayanamsa !== "lahiri") {
    return error(
      "ayanamsa",
      value.ayanamsa === "" ? "required" : "unsupported_value",
      value.ayanamsa === ""
        ? REQUIRED_MESSAGES.ayanamsa
        : "Only Lahiri Ayanamsha is supported.",
    );
  }

  if (
    !year.ok ||
    !month.ok ||
    !day.ok ||
    !hour.ok ||
    !minute.ok ||
    !second.ok ||
    !latitude.ok ||
    !longitude.ok ||
    !timezoneOffset.ok
  ) {
    return {
      errors: [
        {
          code: "invalid_format",
          field: null,
          message: "The form contains invalid values.",
        },
      ],
      ok: false,
    };
  }

  return {
    ok: true,
    request: {
      ayanamsa: value.ayanamsa,
      day: day.value,
      hour: hour.value,
      language: value.language,
      latitude: latitude.value,
      longitude: longitude.value,
      minute: minute.value,
      month: month.value,
      second: second.value,
      timezone_offset: timezoneOffset.value,
      year: year.value,
    },
  };
}
