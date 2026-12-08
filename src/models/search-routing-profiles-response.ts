import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { routingProfileSchema, type RoutingProfile } from "./routing-profile.js";

export type SearchRoutingProfilesResponse = {
  /** Information about the routing profiles. */
  routingProfiles?: RoutingProfile[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of routing profiles which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchRoutingProfilesResponseSchema: Schema<SearchRoutingProfilesResponse> =
  s.object<SearchRoutingProfilesResponse>(
    {
      routingProfiles: s.optional(s.array(s.lazy(() => routingProfileSchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        routingProfiles: "RoutingProfiles",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
