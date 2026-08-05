export type JsonPrimitive = boolean | null | number | string;

export type JsonValue = JsonPrimitive | JsonObject | JsonValue[];

export interface JsonObject {
  [key: string]: JsonValue;
}

export interface EngineHealthResponse extends JsonObject {
  app: string;
  status: "ok";
  version: string;
}

export interface PanchangRequest {
  ayanamsa?: "lahiri";
  day: number;
  hour?: number;
  language?: "en" | "hi";
  latitude: number;
  longitude: number;
  minute?: number;
  month: number;
  second?: number;
  timezone_offset?: number;
  year: number;
}

// Full Panchang response typing is deferred to the Panchang integration task.
// The proxy currently enforces a finite JSON object transport boundary.
export type PanchangResponse = JsonObject;

export interface EngineFrameworkValidationIssue extends JsonObject {
  loc: (number | string)[];
  msg: string;
  type: string;
}

export interface EngineFrameworkValidationResponse extends JsonObject {
  detail: EngineFrameworkValidationIssue[];
}

export interface EngineTechnicalErrorDetail extends JsonObject {
  code: string;
  path: (number | string)[];
}

export interface EngineTechnicalError extends JsonObject {
  details: EngineTechnicalErrorDetail[];
  error: string;
  message: string;
  schema_version: "1.0";
}

export type PlaygroundProxyErrorCode =
  | "engine_configuration_invalid"
  | "engine_response_invalid"
  | "engine_transport_failed"
  | "invalid_request_body";

export interface PlaygroundProxyErrorDetail {
  code: string;
  path: (number | string)[];
}

export interface PlaygroundProxyError {
  details: PlaygroundProxyErrorDetail[];
  error: PlaygroundProxyErrorCode;
  message: string;
  schema_version: "1.0";
  source: "playground_proxy";
}
