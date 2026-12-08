import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeListMetrics = {
  AwsManaged: "AWS_MANAGED",
  CustomerManaged: "CUSTOMER_MANAGED",
} as const;
export type TypeListMetrics = (typeof TypeListMetrics)[keyof typeof TypeListMetrics] | (string & {});

export const typeListMetricsSchema: EnumSchema<TypeListMetrics> = s.enumOf<TypeListMetrics>(TypeListMetrics);
