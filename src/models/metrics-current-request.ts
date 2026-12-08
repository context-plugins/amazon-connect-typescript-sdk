import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  currentMetricSortCriteriaSchema,
  type CurrentMetricSortCriteria,
} from "./current-metric-sort-criteria.js";
import { currentMetricSchema, type CurrentMetric } from "./current-metric.js";
import { filtersSchema, type Filters } from "./filters.js";
import { groupingSchema, type Grouping } from "./grouping.js";

export type MetricsCurrentRequest = {
  filters: Filters;
  /**
   * Defines the level of aggregation for metrics data by a dimension(s). Its similar to sorting
   * items into buckets based on a common characteristic, then counting or calculating something for
   * each bucket. For example, when grouped by QUEUE, the metrics returned apply to each queue
   * rather than aggregated for all queues. The grouping list is an ordered list, with the first
   * item in the list defined as the primary grouping. If no grouping is included in the request,
   * the aggregation happens at the instance-level. If you group by CHANNEL, you should include a
   * Channels filter. VOICE, CHAT, and TASK chann
   */
  groupings?: Grouping[];
  /**
   * The metrics to retrieve. Specify the name or metricId, and unit for each metric. The following
   * metrics are available. For a description of all the metrics, see Metrics definitions in the
   * Connect Customer Administrator Guide. MetricId should be used to reference custom metrics or
   * out of the box metrics as Arn. If using MetricId, the limit is 10 MetricId per request.
   * AGENTS_AFTER_CONTACT_WORK Unit: COUNT Name in real-time metrics report: ACW AGENTS_AVAILABLE
   * Unit: COUNT Name in real-time metrics report: Available AGENTS_ERROR Unit: COUNT Name in
   * real-time metrics report: Error AGENTS_NON_PRODUCT
   */
  currentMetrics: CurrentMetric[];
  /**
   * The token for the next set of results. Use the value returned in the previous response in the
   * next request to retrieve the next set of results. The token expires after 5 minutes from the
   * time it is created. Subsequent requests that use the token must use the same request parameters
   * as the request that generated the token.
   */
  nextToken?: string;
  /** The maximum number of results to return per page. */
  maxResults?: number;
  /**
   * The way to sort the resulting response based on metrics. You can enter one sort criteria. By
   * default resources are sorted based on AGENTS_ONLINE, DESCENDING. The metric collection is
   * sorted based on the input metrics. Note the following: Sorting on SLOTS_ACTIVE and
   * SLOTS_AVAILABLE is not supported.
   */
  sortCriteria?: CurrentMetricSortCriteria[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricsCurrentRequestSchema: Schema<MetricsCurrentRequest> = s.object<MetricsCurrentRequest>(
  {
    filters: filtersSchema,
    groupings: s.optional(s.array(s.lazy(() => groupingSchema))),
    currentMetrics: s.array(s.lazy(() => currentMetricSchema)),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    sortCriteria: s.optional(s.array(s.lazy(() => currentMetricSortCriteriaSchema))),
    _keysMap: {
      filters: "Filters",
      groupings: "Groupings",
      currentMetrics: "CurrentMetrics",
      nextToken: "NextToken",
      maxResults: "MaxResults",
      sortCriteria: "SortCriteria",
    },
  },
  { additionalProperties: s.json() },
);
