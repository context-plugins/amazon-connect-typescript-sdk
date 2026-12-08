import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userDataFiltersSchema, type UserDataFilters } from "./user-data-filters.js";

export type MetricsUserdataRequest = {
  filters: UserDataFilters;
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

export const metricsUserdataRequestSchema: Schema<MetricsUserdataRequest> = s.object<MetricsUserdataRequest>(
  {
    filters: userDataFiltersSchema,
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      filters: "Filters",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
