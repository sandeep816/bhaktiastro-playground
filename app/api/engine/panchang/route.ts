import {
  isEngineFrameworkValidationResponse,
  isEngineTechnicalError,
  parsePanchangRequest,
  sanitizeFrameworkValidationResponse,
} from "@/lib/contracts/bhaktiastro-engine-guards";
import { projectPanchangResponse } from "@/lib/contracts/panchang-response-guards";
import { postEnginePanchang } from "@/lib/server/bhaktiastro-engine-client";
import {
  engineProxyFailure,
  jsonProxyResponse,
  playgroundProxyError,
} from "@/lib/server/engine-proxy-response";

function hasJsonContentType(request: Request): boolean {
  const contentType = request.headers.get("content-type");

  if (contentType === null) {
    return false;
  }

  const mediaType = contentType.split(";", 1)[0]?.trim().toLowerCase() ?? "";
  return mediaType === "application/json" || mediaType.endsWith("+json");
}

export async function POST(request: Request) {
  if (!hasJsonContentType(request)) {
    return playgroundProxyError(
      400,
      "invalid_request_body",
      "A JSON request body is required.",
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return playgroundProxyError(
      400,
      "invalid_request_body",
      "The request body must contain valid JSON.",
    );
  }

  const parsedRequest = parsePanchangRequest(body);

  if (!parsedRequest.ok) {
    return playgroundProxyError(
      400,
      "invalid_request_body",
      "The Panchang request body is invalid.",
      parsedRequest.details,
    );
  }

  try {
    const response = await postEnginePanchang(parsedRequest.value);

    if (response.status === 200) {
      const projected = projectPanchangResponse(response.body);

      if (projected.ok) {
        return jsonProxyResponse(projected.value, response.status);
      }

      return playgroundProxyError(
        502,
        "engine_response_invalid",
        "The Engine returned an invalid Panchang response.",
        projected.errors,
      );
    }

    if (
      response.status === 422 &&
      isEngineFrameworkValidationResponse(response.body)
    ) {
      return jsonProxyResponse(
        sanitizeFrameworkValidationResponse(response.body),
        response.status,
      );
    }

    if (response.status !== 422 && isEngineTechnicalError(response.body)) {
      return jsonProxyResponse(response.body, response.status);
    }

    return playgroundProxyError(
      502,
      "engine_response_invalid",
      "The Engine returned an invalid Panchang response.",
    );
  } catch (error: unknown) {
    return engineProxyFailure(error);
  }
}
