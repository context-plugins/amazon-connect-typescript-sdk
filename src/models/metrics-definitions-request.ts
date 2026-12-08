import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricCalculationSchema, type MetricCalculation } from "./metric-calculation.js";
import { positiveTrendIndicatorSchema, type PositiveTrendIndicator } from "./positive-trend-indicator.js";
import {
  statusMetricsDefinitionsRequestSchema,
  type StatusMetricsDefinitionsRequest,
} from "./status-metrics-definitions-request.js";
import { unitIntegerSchema, type UnitInteger } from "./unit-integer.js";

export type MetricsDefinitionsRequest = {
  /** The name of the metric. */
  name: string;
  metricCalculation: MetricCalculation;
  /** The display unit for the metric's data. */
  unit: UnitInteger;
  /**
   * The publish status of the metric. Set to PUBLISHED to make the metric available for use in
   * dashboards and reports, or SAVED to keep it in draft state.
   */
  status?: StatusMetricsDefinitionsRequest;
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** The description of the metric. */
  description?: string;
  /**
   * How an increase in the metric value should be interpreted. Valid values: POSITIVE, NEUTRAL,
   * NEGATIVE.
   */
  positiveTrendIndicator?: PositiveTrendIndicator;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsDefinitionsRequestSchema: Schema<MetricsDefinitionsRequest> =
  s.object<MetricsDefinitionsRequest>(
    {
      name: s.string(),
      metricCalculation: metricCalculationSchema,
      unit: unitIntegerSchema,
      status: s.optional(s.lazy(() => statusMetricsDefinitionsRequestSchema)),
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      positiveTrendIndicator: s.optional(s.lazy(() => positiveTrendIndicatorSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        name: "Name",
        metricCalculation: "MetricCalculation",
        unit: "Unit",
        status: "Status",
        clientToken: "ClientToken",
        description: "Description",
        positiveTrendIndicator: "PositiveTrendIndicator",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
