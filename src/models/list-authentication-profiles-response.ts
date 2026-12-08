import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationProfileSummarySchema,
  type AuthenticationProfileSummary,
} from "./authentication-profile-summary.js";

export type ListAuthenticationProfilesResponse = {
  /** A summary of a given authentication profile. */
  authenticationProfileSummaryList?: AuthenticationProfileSummary[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAuthenticationProfilesResponseSchema: Schema<ListAuthenticationProfilesResponse> =
  s.object<ListAuthenticationProfilesResponse>(
    {
      authenticationProfileSummaryList: s.optional(s.array(s.lazy(() => authenticationProfileSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        authenticationProfileSummaryList: "AuthenticationProfileSummaryList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
