import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricFilterSchema, type MetricFilter } from "./metric-filter.js";

export type CalculationComponent = {
  /** The alias used to reference this component in the calculation expression. */
  alias: string;
  /**
   * The name of an AWS-managed metric used in this calculation component (for example,
   * CONTACTS_HANDLED). Mutually exclusive with MetricId.
   */
  metricName?: string;
  /**
   * The ARN of an AWS-managed metric used in this calculation component. Mutually exclusive with
   * MetricName.
   */
  metricId?: string;
  /** The filters applied to the calculation component. */
  metricFilters?: MetricFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const calculationComponentSchema: Schema<CalculationComponent> = s.object<CalculationComponent>(
  {
    alias: s.string(),
    metricName: s.optional(s.string()),
    metricId: s.optional(s.string()),
    metricFilters: s.optional(s.array(s.lazy(() => metricFilterSchema))),
    _keysMap: {
      alias: "Alias",
      metricName: "MetricName",
      metricId: "MetricId",
      metricFilters: "MetricFilters",
    },
  },
  { additionalProperties: s.json() },
);
