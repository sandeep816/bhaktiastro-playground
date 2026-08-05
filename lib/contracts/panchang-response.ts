import type { JsonObject } from "@/lib/contracts/bhaktiastro-engine";

export interface PanchangNames extends JsonObject {
  name_en: string;
  name_hi: string;
  name_sa: string;
}

export interface PanchangTiming extends JsonObject {
  event: string;
  local_time: string | null;
  timezone_offset: number;
  utc_datetime: string | null;
}

export interface PanchangPlanetSummary extends JsonObject {
  degree_in_rashi: number;
  planet: string;
  rashi_index: number;
  rashi_name_hi: string;
  retrograde: boolean;
  sidereal_longitude: number;
  speed: number;
  tropical_longitude: number;
}

export interface PanchangTithi extends PanchangNames {
  degrees_completed: number;
  degrees_remaining: number;
  end_time_local: string;
  end_time_utc: string;
  paksha: string;
  tithi_number: number;
}

export interface PanchangNakshatra extends PanchangNames {
  degree_within_nakshatra: number;
  degrees_remaining: number;
  end_time_local: string;
  end_time_utc: string;
  index: number;
  pada: number;
  ruling_planet: string;
}

export interface PanchangYoga extends PanchangNames {
  degrees_completed: number;
  degrees_remaining: number;
  end_time_local: string;
  end_time_utc: string;
  yoga_index: number;
}

export interface PanchangKarana extends PanchangNames {
  degrees_completed: number;
  degrees_remaining: number;
  end_time_local: string;
  end_time_utc: string;
  half_tithi_index: number;
  karana_index: number;
  type: string;
}

export interface PanchangVara extends PanchangNames {
  index: number;
  ruling_planet: string;
}

export interface PanchangResponse extends JsonObject {
  karana: PanchangKarana;
  moon: PanchangPlanetSummary;
  moonrise: PanchangTiming;
  moonset: PanchangTiming;
  nakshatra: PanchangNakshatra;
  sun: PanchangPlanetSummary;
  sunrise: PanchangTiming;
  sunset: PanchangTiming;
  tithi: PanchangTithi;
  vara: PanchangVara;
  yoga: PanchangYoga;
}

export interface PanchangResponseValidationError {
  code: "invalid_response_field";
  path: string[];
}

export type PanchangResponseProjection =
  | { ok: true; value: PanchangResponse }
  | { errors: PanchangResponseValidationError[]; ok: false };
