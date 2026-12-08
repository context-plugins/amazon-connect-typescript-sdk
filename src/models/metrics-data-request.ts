import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterV2Schema, type FilterV2 } from "./filter-v2.js";
import { intervalDetailsSchema, type IntervalDetails } from "./interval-details.js";
import { metricV2Schema, type MetricV2 } from "./metric-v2.js";

export type MetricsDataRequest = {
  /**
   * The Amazon Resource Name (ARN) of the resource. This includes the instanceId an Connect
   * Customer instance.
   */
  resourceArn: string;
  /**
   * The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the
   * retrieval of historical metrics data. The time must be before the end time timestamp. The start
   * and end time depends on the IntervalPeriod selected. By default the time range between start
   * and end time is 35 days. Historical metrics are available for 3 months.
   */
  startTime: Date;
  /**
   * The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the
   * retrieval of historical metrics data. The time must be later than the start time timestamp. It
   * cannot be later than the current timestamp.
   */
  endTime: Date;
  interval?: IntervalDetails;
  /**
   * Filtering is an operation that selects records that match a set of specified criteria. By
   * narrowing the dataset before aggregation, filters ensure that only relevant records are
   * included in the computation. Filter keys The following are valid filter keys for a
   * GetMetricDataV2 request: AGENT | AI_AGENT | AI_AGENT_ID | AI_AGENT_NAME | AI_AGENT_NAME_VERSION
   * | AI_AGENT_TYPE | AI_PROMPT | AI_PROMPT_ID | AI_PROMPT_NAME | AI_PROMPT_TYPE | AI_TOOL_ID |
   * AI_TOOL_NAME | AI_TOOL_TYPE | AI_USE_CASE | AGENT_HIERARCHY_LEVEL_ONE |
   * AGENT_HIERARCHY_LEVEL_TWO | AGENT_HIERARCHY_LEVEL_THREE | AGENT_HIERARCHY_LEVEL
   */
  filters: FilterV2[];
  /**
   * The grouping applied to the metrics that are returned. For example, when results are grouped by
   * queue, the metrics returned are grouped by queue. The values that are returned apply to the
   * metrics for each queue. They are not aggregated for all queues. If no grouping is specified, a
   * summary of all metrics is returned. Valid grouping keys: AGENT | AI_AGENT | AI_AGENT_ID |
   * AI_AGENT_NAME | AI_AGENT_NAME_VERSION | AI_AGENT_TYPE | AI_PROMPT | AI_PROMPT_ID |
   * AI_PROMPT_NAME | AI_PROMPT_NAME_VERSION | AI_PROMPT_TYPE | AI_TOOL_ID | AI_TOOL_NAME |
   * AI_TOOL_TYPE | AI_USE_CASE | AGENT_HIERARCHY_LEVEL_ONE |
   */
  groupings?: string[];
  /**
   * The metrics to retrieve. Specify the name or metricId, groupings, and filters for each metric.
   * The following historical metrics are available. For a description of each metric, see Metrics
   * definition in the Connect Customer Administrator Guide. MetricId should be used to reference
   * custom metrics or out of the box metrics as Arn. If using MetricId, the limit is 20 MetricId
   * per request. ABANDONMENT_RATE Unit: Percent Valid groupings and filters: Queue, Channel,
   * Routing Profile, Agent, Agent Hierarchy, Feature, contact/segmentAttributes/connect:Subtype, Q
   * in Connect UI name: Abandonment rate AGEN
   */
  metrics: MetricV2[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results.
   */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsDataRequestSchema: Schema<MetricsDataRequest> = s.object<MetricsDataRequest>(
  {
    resourceArn: s.string(),
    startTime: s.dateTime(),
    endTime: s.dateTime(),
    interval: s.optional(s.lazy(() => intervalDetailsSchema)),
    filters: s.array(s.lazy(() => filterV2Schema)),
    groupings: s.optional(s.array(s.string())),
    metrics: s.array(s.lazy(() => metricV2Schema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      resourceArn: "ResourceArn",
      startTime: "StartTime",
      endTime: "EndTime",
      interval: "Interval",
      filters: "Filters",
      groupings: "Groupings",
      metrics: "Metrics",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
