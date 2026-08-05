import "server-only";

import type {
  JsonValue,
  PanchangRequest,
} from "@/lib/contracts/bhaktiastro-engine";
import { isJsonValue } from "@/lib/contracts/bhaktiastro-engine-guards";
import { getEngineConfiguration } from "@/lib/server/engine-config";

const ENGINE_REQUEST_TIMEOUT_MS = 10_000;

export class EngineTransportError extends Error {
  readonly kind: "network" | "timeout";
  readonly name = "EngineTransportError";

  constructor(kind: "network" | "timeout") {
    super(
      kind === "timeout"
        ? "The Engine request timed out."
        : "The Engine request could not be completed.",
    );
    this.kind = kind;
  }
}

export class EngineResponseError extends Error {
  readonly name = "EngineResponseError";
}

export interface EngineHttpResponse {
  body: JsonValue;
  status: number;
}

function hasJsonContentType(response: Response): boolean {
  const contentType = response.headers.get("content-type");

  if (contentType === null) {
    return false;
  }

  const mediaType = contentType.split(";", 1)[0]?.trim().toLowerCase() ?? "";
  return mediaType === "application/json" || mediaType.endsWith("+json");
}

async function parseEngineJson(response: Response): Promise<JsonValue> {
  if (!hasJsonContentType(response)) {
    throw new EngineResponseError("The Engine response was not JSON.");
  }

  const text = await response.text();
  let value: unknown;

  try {
    value = JSON.parse(text);
  } catch {
    throw new EngineResponseError("The Engine returned malformed JSON.");
  }

  if (!isJsonValue(value)) {
    throw new EngineResponseError(
      "The Engine response was not finite JSON data.",
    );
  }

  return value;
}

async function requestEngine(
  path: string,
  init: RequestInit,
): Promise<EngineHttpResponse> {
  const { baseUrl } = getEngineConfiguration();
  const signal = AbortSignal.timeout(ENGINE_REQUEST_TIMEOUT_MS);
  let response: Response;

  try {
    response = await fetch(new URL(path, `${baseUrl}/`), {
      ...init,
      cache: "no-store",
      headers: {
        Accept: "application/json",
        ...init.headers,
      },
      redirect: "error",
      signal,
    });
  } catch {
    throw new EngineTransportError(signal.aborted ? "timeout" : "network");
  }

  return {
    body: await parseEngineJson(response),
    status: response.status,
  };
}

export function getEngineHealth(): Promise<EngineHttpResponse> {
  return requestEngine("api/v1/health", { method: "GET" });
}

export function postEnginePanchang(
  request: PanchangRequest,
): Promise<EngineHttpResponse> {
  return requestEngine("api/v1/panchang", {
    body: JSON.stringify(request),
    headers: { "Content-Type": "application/json" },
    method: "POST",
  });
}
