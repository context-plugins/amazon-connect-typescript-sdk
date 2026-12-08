import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EvaluationFormMetricConfiguration = {
  /**
   * The type of metric. Currently, only BUSINESS_OUTCOME is supported.
   *
   * @default "BUSINESS_OUTCOME"
   */
  metricType?: "BUSINESS_OUTCOME";
  /**
   * The name of the metric. Valid values are: SALE_SUCCESS – Sale success. CSAT – Customer
   * satisfaction. CHURN_PROPENSITY – Churn propensity. SELF_SERVICE_SUCCESS – Self-service success.
   * PARTIAL_SELF_SERVICE_SUCCESS – Partial self-service success.
   */
  metricName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormMetricConfigurationSchema: Schema<EvaluationFormMetricConfiguration> =
  s.object<EvaluationFormMetricConfiguration>(
    {
      metricType: s.defaulted(s.literal("BUSINESS_OUTCOME"), "BUSINESS_OUTCOME"),
      metricName: s.string(),
      _keysMap: {
        metricType: "MetricType",
        metricName: "MetricName",
      },
    },
    { additionalProperties: s.json() },
  );
