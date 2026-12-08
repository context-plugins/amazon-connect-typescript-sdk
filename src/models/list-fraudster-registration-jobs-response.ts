import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fraudsterRegistrationJobSummarySchema,
  type FraudsterRegistrationJobSummary,
} from "./fraudster-registration-job-summary.js";

export type ListFraudsterRegistrationJobsResponse = {
  /** A list containing details about each specified fraudster registration job. */
  jobSummaries?: FraudsterRegistrationJobSummary[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged. Each pagination token expires after 24 hours.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listFraudsterRegistrationJobsResponseSchema: Schema<ListFraudsterRegistrationJobsResponse> =
  s.object<ListFraudsterRegistrationJobsResponse>(
    {
      jobSummaries: s.optional(s.array(s.lazy(() => fraudsterRegistrationJobSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        jobSummaries: "JobSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
