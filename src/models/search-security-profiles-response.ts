import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  securityProfileSearchSummarySchema,
  type SecurityProfileSearchSummary,
} from "./security-profile-search-summary.js";

export type SearchSecurityProfilesResponse = {
  /** Information about the security profiles. */
  securityProfiles?: SecurityProfileSearchSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** The total number of security profiles which matched your search query. */
  approximateTotalCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchSecurityProfilesResponseSchema: Schema<SearchSecurityProfilesResponse> =
  s.object<SearchSecurityProfilesResponse>(
    {
      securityProfiles: s.optional(s.array(s.lazy(() => securityProfileSearchSummarySchema))),
      nextToken: s.optional(s.string()),
      approximateTotalCount: s.optional(s.int()),
      _keysMap: {
        securityProfiles: "SecurityProfiles",
        nextToken: "NextToken",
        approximateTotalCount: "ApproximateTotalCount",
      },
    },
    { additionalProperties: s.json() },
  );
