import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The publish status of the metric. Valid values: PUBLISHED | SAVED. */
export const StatusMetricDefinition = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusMetricDefinition =
  | (typeof StatusMetricDefinition)[keyof typeof StatusMetricDefinition]
  | (string & {});

export const statusMetricDefinitionSchema: EnumSchema<StatusMetricDefinition> =
  s.enumOf<StatusMetricDefinition>(StatusMetricDefinition);
