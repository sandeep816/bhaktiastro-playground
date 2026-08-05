import { projectPanchangResponse } from "@/lib/contracts/panchang-response-guards";
import type {
  PanchangNames,
  PanchangResponse,
} from "@/lib/contracts/panchang-response";

export interface PanchangNameSet {
  english: string;
  hindi: string;
  sanskrit: string;
}

export interface PanchangTimingItem {
  availability: "available" | "unavailable";
  id: "moonrise" | "moonset" | "sunrise" | "sunset";
  label: string;
  localTime: string | null;
  timezoneOffset: number;
  utcDateTime: string | null;
}

export interface PanchangElementItem {
  details: { label: string; value: number | string }[];
  endsAtLocal: string | null;
  endsAtUtc: string | null;
  id: "karana" | "nakshatra" | "tithi" | "vara" | "yoga";
  label: string;
  names: PanchangNameSet;
}

export interface PanchangPlanetItem {
  degreeInRashi: number;
  id: "moon" | "sun";
  label: string;
  planet: string;
  rashiIndex: number;
  rashiNameHindi: string;
  retrograde: boolean;
  siderealLongitude: number;
  speed: number;
  tropicalLongitude: number;
}

export interface PanchangViewModel {
  elements: PanchangElementItem[];
  planets: PanchangPlanetItem[];
  timings: PanchangTimingItem[];
}

export type PanchangViewModelMapping =
  | { ok: true; value: PanchangViewModel }
  | { code: "invalid_panchang_response"; ok: false; paths: string[][] };

function names(value: PanchangNames): PanchangNameSet {
  return {
    english: value.name_en,
    hindi: value.name_hi,
    sanskrit: value.name_sa,
  };
}

function mapValidatedResponse(response: PanchangResponse): PanchangViewModel {
  return {
    elements: [
      {
        details: [
          { label: "Number", value: response.tithi.tithi_number },
          { label: "Paksha", value: response.tithi.paksha },
          {
            label: "Degrees completed",
            value: response.tithi.degrees_completed,
          },
          {
            label: "Degrees remaining",
            value: response.tithi.degrees_remaining,
          },
        ],
        endsAtLocal: response.tithi.end_time_local,
        endsAtUtc: response.tithi.end_time_utc,
        id: "tithi",
        label: "Tithi",
        names: names(response.tithi),
      },
      {
        details: [
          { label: "Index", value: response.nakshatra.index },
          { label: "Pada", value: response.nakshatra.pada },
          { label: "Ruling planet", value: response.nakshatra.ruling_planet },
          {
            label: "Degrees completed",
            value: response.nakshatra.degree_within_nakshatra,
          },
          {
            label: "Degrees remaining",
            value: response.nakshatra.degrees_remaining,
          },
        ],
        endsAtLocal: response.nakshatra.end_time_local,
        endsAtUtc: response.nakshatra.end_time_utc,
        id: "nakshatra",
        label: "Nakshatra",
        names: names(response.nakshatra),
      },
      {
        details: [
          { label: "Index", value: response.yoga.yoga_index },
          {
            label: "Degrees completed",
            value: response.yoga.degrees_completed,
          },
          {
            label: "Degrees remaining",
            value: response.yoga.degrees_remaining,
          },
        ],
        endsAtLocal: response.yoga.end_time_local,
        endsAtUtc: response.yoga.end_time_utc,
        id: "yoga",
        label: "Yoga",
        names: names(response.yoga),
      },
      {
        details: [
          { label: "Index", value: response.karana.karana_index },
          { label: "Type", value: response.karana.type },
          {
            label: "Half-Tithi index",
            value: response.karana.half_tithi_index,
          },
          {
            label: "Degrees completed",
            value: response.karana.degrees_completed,
          },
          {
            label: "Degrees remaining",
            value: response.karana.degrees_remaining,
          },
        ],
        endsAtLocal: response.karana.end_time_local,
        endsAtUtc: response.karana.end_time_utc,
        id: "karana",
        label: "Karana",
        names: names(response.karana),
      },
      {
        details: [
          { label: "Index", value: response.vara.index },
          { label: "Ruling planet", value: response.vara.ruling_planet },
        ],
        endsAtLocal: null,
        endsAtUtc: null,
        id: "vara",
        label: "Vara",
        names: names(response.vara),
      },
    ],
    planets: [
      {
        degreeInRashi: response.sun.degree_in_rashi,
        id: "sun",
        label: "Sun",
        planet: response.sun.planet,
        rashiIndex: response.sun.rashi_index,
        rashiNameHindi: response.sun.rashi_name_hi,
        retrograde: response.sun.retrograde,
        siderealLongitude: response.sun.sidereal_longitude,
        speed: response.sun.speed,
        tropicalLongitude: response.sun.tropical_longitude,
      },
      {
        degreeInRashi: response.moon.degree_in_rashi,
        id: "moon",
        label: "Moon",
        planet: response.moon.planet,
        rashiIndex: response.moon.rashi_index,
        rashiNameHindi: response.moon.rashi_name_hi,
        retrograde: response.moon.retrograde,
        siderealLongitude: response.moon.sidereal_longitude,
        speed: response.moon.speed,
        tropicalLongitude: response.moon.tropical_longitude,
      },
    ],
    timings: [
      {
        availability:
          response.sunrise.local_time === null &&
          response.sunrise.utc_datetime === null
            ? "unavailable"
            : "available",
        id: "sunrise",
        label: "Sunrise",
        localTime: response.sunrise.local_time,
        timezoneOffset: response.sunrise.timezone_offset,
        utcDateTime: response.sunrise.utc_datetime,
      },
      {
        availability:
          response.sunset.local_time === null &&
          response.sunset.utc_datetime === null
            ? "unavailable"
            : "available",
        id: "sunset",
        label: "Sunset",
        localTime: response.sunset.local_time,
        timezoneOffset: response.sunset.timezone_offset,
        utcDateTime: response.sunset.utc_datetime,
      },
      {
        availability:
          response.moonrise.local_time === null &&
          response.moonrise.utc_datetime === null
            ? "unavailable"
            : "available",
        id: "moonrise",
        label: "Moonrise",
        localTime: response.moonrise.local_time,
        timezoneOffset: response.moonrise.timezone_offset,
        utcDateTime: response.moonrise.utc_datetime,
      },
      {
        availability:
          response.moonset.local_time === null &&
          response.moonset.utc_datetime === null
            ? "unavailable"
            : "available",
        id: "moonset",
        label: "Moonset",
        localTime: response.moonset.local_time,
        timezoneOffset: response.moonset.timezone_offset,
        utcDateTime: response.moonset.utc_datetime,
      },
    ],
  };
}

export function mapPanchangResponseToViewModel(
  value: unknown,
): PanchangViewModelMapping {
  const projected = projectPanchangResponse(value);
  if (!projected.ok) {
    return {
      code: "invalid_panchang_response",
      ok: false,
      paths: projected.errors.map((error) => error.path),
    };
  }
  return { ok: true, value: mapValidatedResponse(projected.value) };
}
