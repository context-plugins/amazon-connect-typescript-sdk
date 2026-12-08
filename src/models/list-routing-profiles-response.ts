import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingProfileSummarySchema, type RoutingProfileSummary } from "./routing-profile-summary.js";

export type ListRoutingProfilesResponse = {
  /** Information about the routing profiles. */
  routingProfileSummaryList?: RoutingProfileSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRoutingProfilesResponseSchema: Schema<ListRoutingProfilesResponse> =
  s.object<ListRoutingProfilesResponse>(
    {
      routingProfileSummaryList: s.optional(s.array(s.lazy(() => routingProfileSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        routingProfileSummaryList: "RoutingProfileSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
