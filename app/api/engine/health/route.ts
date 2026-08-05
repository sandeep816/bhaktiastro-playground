import {
  isEngineHealthResponse,
  isJsonObject,
} from "@/lib/contracts/bhaktiastro-engine-guards";
import { getEngineHealth } from "@/lib/server/bhaktiastro-engine-client";
import {
  engineProxyFailure,
  jsonProxyResponse,
  playgroundProxyError,
} from "@/lib/server/engine-proxy-response";

export async function GET() {
  try {
    const response = await getEngineHealth();

    if (response.status === 200 && !isEngineHealthResponse(response.body)) {
      return playgroundProxyError(
        502,
        "engine_response_invalid",
        "The Engine returned an invalid health response.",
      );
    }

    if (!isJsonObject(response.body)) {
      return playgroundProxyError(
        502,
        "engine_response_invalid",
        "The Engine returned an invalid health response.",
      );
    }

    return jsonProxyResponse(response.body, response.status);
  } catch (error: unknown) {
    return engineProxyFailure(error);
  }
}
