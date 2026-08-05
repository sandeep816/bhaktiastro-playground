import { isJsonObject } from "@/lib/contracts/bhaktiastro-engine-guards";
import type {
  PanchangKarana,
  PanchangNakshatra,
  PanchangNames,
  PanchangPlanetSummary,
  PanchangResponse,
  PanchangResponseProjection,
  PanchangTiming,
  PanchangTithi,
  PanchangVara,
  PanchangYoga,
} from "@/lib/contracts/panchang-response";

type Projection<T> =
  | { ok: true; value: T }
  | { errors: { code: "invalid_response_field"; path: string[] }[]; ok: false };

function invalid<T>(path: string[]): Projection<T> {
  return {
    errors: [{ code: "invalid_response_field", path }],
    ok: false,
  };
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isInteger(value: unknown): value is number {
  return isFiniteNumber(value) && Number.isInteger(value);
}

function isIntegerInRange(
  value: unknown,
  minimum: number,
  maximum: number,
): value is number {
  return (
    isFiniteNumber(value) &&
    Number.isInteger(value) &&
    value >= minimum &&
    value <= maximum
  );
}

function projectNames(
  value: unknown,
  path: string[],
): Projection<PanchangNames> {
  if (
    !isJsonObject(value) ||
    typeof value.name_en !== "string" ||
    typeof value.name_hi !== "string" ||
    typeof value.name_sa !== "string"
  ) {
    return invalid(path);
  }

  return {
    ok: true,
    value: {
      name_en: value.name_en,
      name_hi: value.name_hi,
      name_sa: value.name_sa,
    },
  };
}

function projectTiming(
  value: unknown,
  path: string[],
): Projection<PanchangTiming> {
  if (
    !isJsonObject(value) ||
    typeof value.event !== "string" ||
    (value.local_time !== null && typeof value.local_time !== "string") ||
    !isFiniteNumber(value.timezone_offset) ||
    (value.utc_datetime !== null && typeof value.utc_datetime !== "string")
  ) {
    return invalid(path);
  }

  return {
    ok: true,
    value: {
      event: value.event,
      local_time: value.local_time,
      timezone_offset: value.timezone_offset,
      utc_datetime: value.utc_datetime,
    },
  };
}

function projectPlanet(
  value: unknown,
  path: string[],
): Projection<PanchangPlanetSummary> {
  if (
    !isJsonObject(value) ||
    !isFiniteNumber(value.degree_in_rashi) ||
    typeof value.planet !== "string" ||
    !isInteger(value.rashi_index) ||
    typeof value.rashi_name_hi !== "string" ||
    typeof value.retrograde !== "boolean" ||
    !isFiniteNumber(value.sidereal_longitude) ||
    !isFiniteNumber(value.speed) ||
    !isFiniteNumber(value.tropical_longitude)
  ) {
    return invalid(path);
  }

  return {
    ok: true,
    value: {
      degree_in_rashi: value.degree_in_rashi,
      planet: value.planet,
      rashi_index: value.rashi_index,
      rashi_name_hi: value.rashi_name_hi,
      retrograde: value.retrograde,
      sidereal_longitude: value.sidereal_longitude,
      speed: value.speed,
      tropical_longitude: value.tropical_longitude,
    },
  };
}

function projectTithi(
  value: unknown,
  path: string[],
): Projection<PanchangTithi> {
  const names = projectNames(value, path);
  if (
    !names.ok ||
    !isJsonObject(value) ||
    !isFiniteNumber(value.degrees_completed) ||
    !isFiniteNumber(value.degrees_remaining) ||
    typeof value.end_time_local !== "string" ||
    typeof value.end_time_utc !== "string" ||
    typeof value.paksha !== "string" ||
    !isIntegerInRange(value.tithi_number, 1, 30)
  ) {
    return invalid(path);
  }
  return {
    ok: true,
    value: {
      ...names.value,
      degrees_completed: value.degrees_completed,
      degrees_remaining: value.degrees_remaining,
      end_time_local: value.end_time_local,
      end_time_utc: value.end_time_utc,
      paksha: value.paksha,
      tithi_number: value.tithi_number,
    },
  };
}

function projectNakshatra(
  value: unknown,
  path: string[],
): Projection<PanchangNakshatra> {
  const names = projectNames(value, path);
  if (
    !names.ok ||
    !isJsonObject(value) ||
    !isFiniteNumber(value.degree_within_nakshatra) ||
    !isFiniteNumber(value.degrees_remaining) ||
    typeof value.end_time_local !== "string" ||
    typeof value.end_time_utc !== "string" ||
    !isIntegerInRange(value.index, 0, 26) ||
    !isIntegerInRange(value.pada, 1, 4) ||
    typeof value.ruling_planet !== "string"
  ) {
    return invalid(path);
  }
  return {
    ok: true,
    value: {
      ...names.value,
      degree_within_nakshatra: value.degree_within_nakshatra,
      degrees_remaining: value.degrees_remaining,
      end_time_local: value.end_time_local,
      end_time_utc: value.end_time_utc,
      index: value.index,
      pada: value.pada,
      ruling_planet: value.ruling_planet,
    },
  };
}

function projectYoga(value: unknown, path: string[]): Projection<PanchangYoga> {
  const names = projectNames(value, path);
  if (
    !names.ok ||
    !isJsonObject(value) ||
    !isFiniteNumber(value.degrees_completed) ||
    !isFiniteNumber(value.degrees_remaining) ||
    typeof value.end_time_local !== "string" ||
    typeof value.end_time_utc !== "string" ||
    !isIntegerInRange(value.yoga_index, 1, 27)
  ) {
    return invalid(path);
  }
  return {
    ok: true,
    value: {
      ...names.value,
      degrees_completed: value.degrees_completed,
      degrees_remaining: value.degrees_remaining,
      end_time_local: value.end_time_local,
      end_time_utc: value.end_time_utc,
      yoga_index: value.yoga_index,
    },
  };
}

function projectKarana(
  value: unknown,
  path: string[],
): Projection<PanchangKarana> {
  const names = projectNames(value, path);
  if (
    !names.ok ||
    !isJsonObject(value) ||
    !isFiniteNumber(value.degrees_completed) ||
    !isFiniteNumber(value.degrees_remaining) ||
    typeof value.end_time_local !== "string" ||
    typeof value.end_time_utc !== "string" ||
    !isIntegerInRange(value.half_tithi_index, 0, 59) ||
    !isInteger(value.karana_index) ||
    typeof value.type !== "string"
  ) {
    return invalid(path);
  }
  return {
    ok: true,
    value: {
      ...names.value,
      degrees_completed: value.degrees_completed,
      degrees_remaining: value.degrees_remaining,
      end_time_local: value.end_time_local,
      end_time_utc: value.end_time_utc,
      half_tithi_index: value.half_tithi_index,
      karana_index: value.karana_index,
      type: value.type,
    },
  };
}

function projectVara(value: unknown, path: string[]): Projection<PanchangVara> {
  const names = projectNames(value, path);
  if (
    !names.ok ||
    !isJsonObject(value) ||
    !isIntegerInRange(value.index, 1, 7) ||
    typeof value.ruling_planet !== "string"
  ) {
    return invalid(path);
  }
  return {
    ok: true,
    value: {
      ...names.value,
      index: value.index,
      ruling_planet: value.ruling_planet,
    },
  };
}

export function projectPanchangResponse(
  value: unknown,
): PanchangResponseProjection {
  if (!isJsonObject(value)) {
    return invalid([]);
  }

  const karana = projectKarana(value.karana, ["karana"]);
  const moon = projectPlanet(value.moon, ["moon"]);
  const moonrise = projectTiming(value.moonrise, ["moonrise"]);
  const moonset = projectTiming(value.moonset, ["moonset"]);
  const nakshatra = projectNakshatra(value.nakshatra, ["nakshatra"]);
  const sun = projectPlanet(value.sun, ["sun"]);
  const sunrise = projectTiming(value.sunrise, ["sunrise"]);
  const sunset = projectTiming(value.sunset, ["sunset"]);
  const tithi = projectTithi(value.tithi, ["tithi"]);
  const vara = projectVara(value.vara, ["vara"]);
  const yoga = projectYoga(value.yoga, ["yoga"]);
  const projections = [
    karana,
    moon,
    moonrise,
    moonset,
    nakshatra,
    sun,
    sunrise,
    sunset,
    tithi,
    vara,
    yoga,
  ];
  const failed = projections.find((projection) => !projection.ok);

  if (failed !== undefined && !failed.ok) {
    return failed;
  }

  if (
    !karana.ok ||
    !moon.ok ||
    !moonrise.ok ||
    !moonset.ok ||
    !nakshatra.ok ||
    !sun.ok ||
    !sunrise.ok ||
    !sunset.ok ||
    !tithi.ok ||
    !vara.ok ||
    !yoga.ok
  ) {
    return invalid([]);
  }

  const response: PanchangResponse = {
    karana: karana.value,
    moon: moon.value,
    moonrise: moonrise.value,
    moonset: moonset.value,
    nakshatra: nakshatra.value,
    sun: sun.value,
    sunrise: sunrise.value,
    sunset: sunset.value,
    tithi: tithi.value,
    vara: vara.value,
    yoga: yoga.value,
  };

  return { ok: true, value: response };
}
