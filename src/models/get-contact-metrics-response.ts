import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { contactMetricResultSchema, type ContactMetricResult } from "./contact-metric-result.js";

export type GetContactMetricsResponse = {
  /**
   * A list of metric results containing the calculated values for each requested metric. Each
   * result includes the metric name and its corresponding value. For example, POSITION_IN_QUEUE
   * returns a numeric value representing the contact's position in queue, and ESTIMATED_WAIT_TIME
   * returns the predicted wait time in seconds.
   */
  metricResults?: ContactMetricResult[];
  /**
   * The unique identifier of the contact for which metrics were retrieved. This matches the
   * ContactId provided in the request.
   */
  id?: string;
  /** The ARN of the contact for which metrics were retrieved. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getContactMetricsResponseSchema: Schema<GetContactMetricsResponse> =
  s.object<GetContactMetricsResponse>(
    {
      metricResults: s.optional(s.array(s.lazy(() => contactMetricResultSchema))),
      id: s.optional(s.string()),
      arn: s.optional(s.string()),
      _keysMap: {
        metricResults: "MetricResults",
        id: "Id",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
