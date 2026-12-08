import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetricFilterV2 = {
  /**
   * The key to use for filtering data. Valid metric filter keys: ANSWERING_MACHINE_DETECTION_STATUS
   * CASE_STATUS DISCONNECT_REASON FLOWS_ACTION_IDENTIFIER FLOWS_NEXT_ACTION_IDENTIFIER
   * FLOWS_OUTCOME_TYPE FLOWS_RESOURCE_TYPE INITIATION_METHOD
   */
  metricFilterKey?: string;
  /**
   * The values to use for filtering data. Values for metric-level filters can be either a fixed set
   * of values or a customized list, depending on the use case. For valid values of metric-level
   * filters INITIATION_METHOD, DISCONNECT_REASON, and ANSWERING_MACHINE_DETECTION_STATUS, see
   * ContactTraceRecord in the Connect Customer Administrator Guide. For valid values of the
   * metric-level filter FLOWS_OUTCOME_TYPE, see the description for the Flow outcome metric in the
   * Connect Customer Administrator Guide. For valid values of the metric-level filter
   * BOT_CONVERSATION_OUTCOME_TYPE, see the description for th
   */
  metricFilterValues?: string[];
  /**
   * If set to true, the API response contains results that filter out the results matched by the
   * metric-level filters condition. By default, Negate is set to false.
   */
  negate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricFilterV2Schema: Schema<MetricFilterV2> = s.object<MetricFilterV2>(
  {
    metricFilterKey: s.optional(s.string()),
    metricFilterValues: s.optional(s.array(s.string())),
    negate: s.optional(s.boolean()),
    _keysMap: {
      metricFilterKey: "MetricFilterKey",
      metricFilterValues: "MetricFilterValues",
      negate: "Negate",
    },
  },
  { additionalProperties: s.json() },
);
