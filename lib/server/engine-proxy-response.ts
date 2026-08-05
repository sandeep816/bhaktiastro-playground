import "server-only";

import { NextResponse } from "next/server";

import type {
  JsonValue,
  PlaygroundProxyError,
  PlaygroundProxyErrorCode,
  PlaygroundProxyErrorDetail,
} from "@/lib/contracts/bhaktiastro-engine";
import {
  EngineResponseError,
  EngineTransportError,
} from "@/lib/server/bhaktiastro-engine-client";
import { EngineConfigurationError } from "@/lib/server/engine-config";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

export function jsonProxyResponse(
  body: JsonValue,
  status: number,
): NextResponse {
  return NextResponse.json(body, {
    headers: NO_STORE_HEADERS,
    status,
  });
}

export function playgroundProxyError(
  status: number,
  error: PlaygroundProxyErrorCode,
  message: string,
  details: PlaygroundProxyErrorDetail[] = [],
): NextResponse {
  const body: PlaygroundProxyError = {
    details,
    error,
    message,
    schema_version: "1.0",
    source: "playground_proxy",
  };

  return NextResponse.json(body, {
    headers: NO_STORE_HEADERS,
    status,
  });
}

export function engineProxyFailure(error: unknown): NextResponse {
  if (error instanceof EngineConfigurationError) {
    return playgroundProxyError(
      500,
      "engine_configuration_invalid",
      "The Engine connection is not configured.",
    );
  }

  if (error instanceof EngineTransportError) {
    return playgroundProxyError(
      502,
      "engine_transport_failed",
      error.kind === "timeout"
        ? "The Engine request timed out."
        : "The Engine could not be reached.",
    );
  }

  if (error instanceof EngineResponseError) {
    return playgroundProxyError(
      502,
      "engine_response_invalid",
      "The Engine returned an invalid response.",
    );
  }

  return playgroundProxyError(
    502,
    "engine_response_invalid",
    "The Engine request failed unexpectedly.",
  );
}
