import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method used to create the metric. Valid values: SERVICE_LEVEL_BUILDER (created with the
 * guided service-level experience) | METRIC_BUILDER (created with the free-form metric builder).
 */
export const CreationMethod = {
  ServiceLevelBuilder: "SERVICE_LEVEL_BUILDER",
  MetricBuilder: "METRIC_BUILDER",
} as const;
export type CreationMethod = (typeof CreationMethod)[keyof typeof CreationMethod] | (string & {});

export const creationMethodSchema: EnumSchema<CreationMethod> = s.enumOf<CreationMethod>(CreationMethod);
