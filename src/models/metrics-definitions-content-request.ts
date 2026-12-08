import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricCalculationSchema, type MetricCalculation } from "./metric-calculation.js";
import { positiveTrendIndicatorSchema, type PositiveTrendIndicator } from "./positive-trend-indicator.js";
import {
  unitAmazonConnectServiceContentApiSchema,
  type UnitAmazonConnectServiceContentApi,
} from "./unit-amazon-connect-service-content-api.js";

export type MetricsDefinitionsContentRequest = {
  metricCalculation?: MetricCalculation;
  /** The updated display unit for the metric. */
  unit?: UnitAmazonConnectServiceContentApi;
  /**
   * How an increase in the metric value should be interpreted. Valid values: POSITIVE, NEUTRAL,
   * NEGATIVE.
   */
  positiveTrendIndicator?: PositiveTrendIndicator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsDefinitionsContentRequestSchema: Schema<MetricsDefinitionsContentRequest> =
  s.object<MetricsDefinitionsContentRequest>(
    {
      metricCalculation: s.optional(s.lazy(() => metricCalculationSchema)),
      unit: s.optional(s.lazy(() => unitAmazonConnectServiceContentApiSchema)),
      positiveTrendIndicator: s.optional(s.lazy(() => positiveTrendIndicatorSchema)),
      _keysMap: {
        metricCalculation: "MetricCalculation",
        unit: "Unit",
        positiveTrendIndicator: "PositiveTrendIndicator",
      },
    },
    { additionalProperties: s.json() },
  );
