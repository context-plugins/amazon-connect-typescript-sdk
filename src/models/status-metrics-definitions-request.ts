import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The publish status of the metric. Set to PUBLISHED to make the metric available for use in
 * dashboards and reports, or SAVED to keep it in draft state.
 */
export const StatusMetricsDefinitionsRequest = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusMetricsDefinitionsRequest =
  | (typeof StatusMetricsDefinitionsRequest)[keyof typeof StatusMetricsDefinitionsRequest]
  | (string & {});

export const statusMetricsDefinitionsRequestSchema: EnumSchema<StatusMetricsDefinitionsRequest> =
  s.enumOf<StatusMetricsDefinitionsRequest>(StatusMetricsDefinitionsRequest);
