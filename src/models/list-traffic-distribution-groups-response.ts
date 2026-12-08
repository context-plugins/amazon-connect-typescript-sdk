import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trafficDistributionGroupSummarySchema,
  type TrafficDistributionGroupSummary,
} from "./traffic-distribution-group-summary.js";

export type ListTrafficDistributionGroupsResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** A list of traffic distribution groups. */
  trafficDistributionGroupSummaryList?: TrafficDistributionGroupSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTrafficDistributionGroupsResponseSchema: Schema<ListTrafficDistributionGroupsResponse> =
  s.object<ListTrafficDistributionGroupsResponse>(
    {
      nextToken: s.optional(s.string()),
      trafficDistributionGroupSummaryList: s.optional(
        s.array(s.lazy(() => trafficDistributionGroupSummarySchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        trafficDistributionGroupSummaryList: "TrafficDistributionGroupSummaryList",
      },
    },
    { additionalProperties: s.json() },
  );
