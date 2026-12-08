import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the Identity Resolution Job. PENDING: The Identity Resolution Job is scheduled but
 * has not started yet. If you turn off the Identity Resolution feature in your domain, jobs in the
 * PENDING state are deleted. PREPROCESSING: The Identity Resolution Job is loading your data.
 * FIND_MATCHING: The Identity Resolution Job is using the machine learning model to identify
 * profiles that belong to the same matching group. MERGING: The Identity Resolution Job is merging
 * duplicate profiles. COMPLETED: The Identity Resolution Job completed successfully.
 * PARTIAL_SUCCESS: There's a system error and
 */
export const StatusAmazonConnectServiceIdentityResolutionJobsApi = {
  Pending: "PENDING",
  Preprocessing: "PREPROCESSING",
  FindMatching: "FIND_MATCHING",
  Merging: "MERGING",
  Completed: "COMPLETED",
  PartialSuccess: "PARTIAL_SUCCESS",
  Failed: "FAILED",
} as const;
export type StatusAmazonConnectServiceIdentityResolutionJobsApi =
  | (typeof StatusAmazonConnectServiceIdentityResolutionJobsApi)[keyof typeof StatusAmazonConnectServiceIdentityResolutionJobsApi]
  | (string & {});

export const statusAmazonConnectServiceIdentityResolutionJobsApiSchema: EnumSchema<StatusAmazonConnectServiceIdentityResolutionJobsApi> =
  s.enumOf<StatusAmazonConnectServiceIdentityResolutionJobsApi>(
    StatusAmazonConnectServiceIdentityResolutionJobsApi,
  );
