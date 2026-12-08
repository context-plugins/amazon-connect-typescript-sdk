import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trafficDistributionGroupUserSummarySchema,
  type TrafficDistributionGroupUserSummary,
} from "./traffic-distribution-group-user-summary.js";

export type ListTrafficDistributionGroupUsersResponse = {
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** A list of traffic distribution group users. */
  trafficDistributionGroupUserSummaryList?: TrafficDistributionGroupUserSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTrafficDistributionGroupUsersResponseSchema: Schema<ListTrafficDistributionGroupUsersResponse> =
  s.object<ListTrafficDistributionGroupUsersResponse>(
    {
      nextToken: s.optional(s.string()),
      trafficDistributionGroupUserSummaryList: s.optional(
        s.array(s.lazy(() => trafficDistributionGroupUserSummarySchema)),
      ),
      _keysMap: {
        nextToken: "NextToken",
        trafficDistributionGroupUserSummaryList: "TrafficDistributionGroupUserSummaryList",
      },
    },
    { additionalProperties: s.json() },
  );
