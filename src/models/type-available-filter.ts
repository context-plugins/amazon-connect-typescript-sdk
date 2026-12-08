import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the filter. Valid values: METRIC_LEVEL | RESOURCE_LEVEL. */
export const TypeAvailableFilter = {
  MetricLevel: "METRIC_LEVEL",
  ResourceLevel: "RESOURCE_LEVEL",
} as const;
export type TypeAvailableFilter =
  | (typeof TypeAvailableFilter)[keyof typeof TypeAvailableFilter]
  | (string & {});

export const typeAvailableFilterSchema: EnumSchema<TypeAvailableFilter> =
  s.enumOf<TypeAvailableFilter>(TypeAvailableFilter);
