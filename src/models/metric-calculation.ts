import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { calculationComponentSchema, type CalculationComponent } from "./calculation-component.js";

export type MetricCalculation = {
  /**
   * The list of component metrics referenced in the calculation formula. Each component has an
   * alias used in the formula expression.
   */
  calculationComponents: CalculationComponent[];
  /**
   * The formula expression that defines how the metric is calculated. Uses component aliases (for
   * example, 100 * SUM(M1) / SUM(M2)).
   */
  calculation: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricCalculationSchema: Schema<MetricCalculation> = s.object<MetricCalculation>(
  {
    calculationComponents: s.array(s.lazy(() => calculationComponentSchema)),
    calculation: s.string(),
    _keysMap: {
      calculationComponents: "CalculationComponents",
      calculation: "Calculation",
    },
  },
  { additionalProperties: s.json() },
);
