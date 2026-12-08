import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityResolutionJobSchema, type IdentityResolutionJob } from "./identity-resolution-job.js";

export type ListIdentityResolutionJobsResponse = {
  /** A list of Identity Resolution Jobs. */
  identityResolutionJobsList?: IdentityResolutionJob[];
  /** If there are additional results, this is the token for the next set of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIdentityResolutionJobsResponseSchema: Schema<ListIdentityResolutionJobsResponse> =
  s.object<ListIdentityResolutionJobsResponse>(
    {
      identityResolutionJobsList: s.optional(s.array(s.lazy(() => identityResolutionJobSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        identityResolutionJobsList: "IdentityResolutionJobsList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
