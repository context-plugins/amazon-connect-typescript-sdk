import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the metric. */
export const TypeMetricSummary = {
  AwsManaged: "AWS_MANAGED",
  CustomerManaged: "CUSTOMER_MANAGED",
} as const;
export type TypeMetricSummary = (typeof TypeMetricSummary)[keyof typeof TypeMetricSummary] | (string & {});

export const typeMetricSummarySchema: EnumSchema<TypeMetricSummary> =
  s.enumOf<TypeMetricSummary>(TypeMetricSummary);
