import "server-only";

const ENGINE_URL_VARIABLE = "BHAKTIASTRO_ENGINE_URL";

export class EngineConfigurationError extends Error {
  readonly name = "EngineConfigurationError";
}

export interface EngineConfiguration {
  baseUrl: string;
}

export function getEngineConfiguration(): EngineConfiguration {
  const rawValue = process.env[ENGINE_URL_VARIABLE];

  if (rawValue === undefined || rawValue.trim() === "") {
    throw new EngineConfigurationError(
      `${ENGINE_URL_VARIABLE} must be configured.`,
    );
  }

  let parsedUrl: URL;

  try {
    parsedUrl = new URL(rawValue.trim());
  } catch {
    throw new EngineConfigurationError(
      `${ENGINE_URL_VARIABLE} must be a valid URL.`,
    );
  }

  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    throw new EngineConfigurationError(
      `${ENGINE_URL_VARIABLE} must use HTTP or HTTPS.`,
    );
  }

  if (
    parsedUrl.username !== "" ||
    parsedUrl.password !== "" ||
    parsedUrl.search !== "" ||
    parsedUrl.hash !== "" ||
    (parsedUrl.pathname !== "" && parsedUrl.pathname !== "/")
  ) {
    throw new EngineConfigurationError(
      `${ENGINE_URL_VARIABLE} must be an origin without credentials, a path, query, or fragment.`,
    );
  }

  if (
    process.env.NODE_ENV === "production" &&
    parsedUrl.protocol !== "https:"
  ) {
    throw new EngineConfigurationError(
      `${ENGINE_URL_VARIABLE} must use HTTPS in production.`,
    );
  }

  return { baseUrl: parsedUrl.origin };
}
