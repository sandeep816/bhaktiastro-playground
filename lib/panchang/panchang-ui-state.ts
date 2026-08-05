import type {
  PanchangErrorMapping,
  PanchangUiError,
} from "@/lib/panchang/panchang-error-mapping";
import type { PanchangViewModel } from "@/lib/panchang/panchang-view-model";

type ErrorState<K extends PanchangErrorMapping["state"]> = {
  error: PanchangUiError;
  status: K;
};

export type PanchangUiState =
  | { status: "idle" }
  | { status: "validating" }
  | { status: "submitting" }
  | { result: PanchangViewModel; status: "success" }
  | ErrorState<"validation_error">
  | ErrorState<"engine_validation_error">
  | ErrorState<"engine_technical_error">
  | ErrorState<"proxy_error">
  | ErrorState<"unavailable">;

export function toPanchangErrorState(
  mapping: PanchangErrorMapping,
): PanchangUiState {
  return { error: mapping.error, status: mapping.state };
}
