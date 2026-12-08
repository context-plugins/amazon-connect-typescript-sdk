import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { securityProfileSummarySchema, type SecurityProfileSummary } from "./security-profile-summary.js";

export type ListSecurityProfilesResponse = {
  /** Information about the security profiles. */
  securityProfileSummaryList?: SecurityProfileSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSecurityProfilesResponseSchema: Schema<ListSecurityProfilesResponse> =
  s.object<ListSecurityProfilesResponse>(
    {
      securityProfileSummaryList: s.optional(s.array(s.lazy(() => securityProfileSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        securityProfileSummaryList: "SecurityProfileSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
