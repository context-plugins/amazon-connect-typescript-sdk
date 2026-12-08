import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the metric. Valid values: AWS_MANAGED | CUSTOMER_MANAGED. */
export const TypeMetricDefinition = {
  AwsManaged: "AWS_MANAGED",
  CustomerManaged: "CUSTOMER_MANAGED",
} as const;
export type TypeMetricDefinition =
  | (typeof TypeMetricDefinition)[keyof typeof TypeMetricDefinition]
  | (string & {});

export const typeMetricDefinitionSchema: EnumSchema<TypeMetricDefinition> =
  s.enumOf<TypeMetricDefinition>(TypeMetricDefinition);
