import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status describing the status for the upload job. The following are Valid Values: CREATED: The
 * upload job has been created, but has not started processing yet. IN_PROGRESS: The upload job is
 * currently in progress, ingesting and processing the profile data. PARTIALLY_SUCCEEDED: The upload
 * job has successfully completed the ingestion and processing of all profile data. SUCCEEDED: The
 * upload job has successfully completed the ingestion and processing of all profile data. FAILED:
 * The upload job has failed to complete. STOPPED: The upload job has been manually stopped or
 * terminated before comple
 */
export const StatusAmazonConnectServiceUploadJobsApi = {
  Created: "CREATED",
  InProgress: "IN_PROGRESS",
  PartiallySucceeded: "PARTIALLY_SUCCEEDED",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Stopped: "STOPPED",
} as const;
export type StatusAmazonConnectServiceUploadJobsApi =
  | (typeof StatusAmazonConnectServiceUploadJobsApi)[keyof typeof StatusAmazonConnectServiceUploadJobsApi]
  | (string & {});

export const statusAmazonConnectServiceUploadJobsApiSchema: EnumSchema<StatusAmazonConnectServiceUploadJobsApi> =
  s.enumOf<StatusAmazonConnectServiceUploadJobsApi>(StatusAmazonConnectServiceUploadJobsApi);
