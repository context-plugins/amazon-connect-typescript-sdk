import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportingLocationSchema, type ExportingLocation } from "./exporting-location.js";
import { jobStatsSchema, type JobStats } from "./job-stats.js";
import {
  statusAmazonConnectServiceIdentityResolutionJobsApiSchema,
  type StatusAmazonConnectServiceIdentityResolutionJobsApi,
} from "./status-amazon-connect-service-identity-resolution-jobs-api.js";

export type IdentityResolutionJob = {
  /** The unique name of the domain. */
  domainName?: string;
  /** The unique identifier of the Identity Resolution Job. */
  jobId?: string;
  /**
   * The status of the Identity Resolution Job. PENDING: The Identity Resolution Job is scheduled
   * but has not started yet. If you turn off the Identity Resolution feature in your domain, jobs
   * in the PENDING state are deleted. PREPROCESSING: The Identity Resolution Job is loading your
   * data. FIND_MATCHING: The Identity Resolution Job is using the machine learning model to
   * identify profiles that belong to the same matching group. MERGING: The Identity Resolution Job
   * is merging duplicate profiles. COMPLETED: The Identity Resolution Job completed successfully.
   * PARTIAL_SUCCESS: There's a system error and
   */
  status?: StatusAmazonConnectServiceIdentityResolutionJobsApi;
  /** The timestamp of when the job was started or will be started. */
  jobStartTime?: Date;
  /** The timestamp of when the job was completed. */
  jobEndTime?: Date;
  jobStats?: JobStats;
  exportingLocation?: ExportingLocation;
  /** The error messages that are generated when the Identity Resolution Job runs. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const identityResolutionJobSchema: Schema<IdentityResolutionJob> = s.object<IdentityResolutionJob>(
  {
    domainName: s.optional(s.string()),
    jobId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonConnectServiceIdentityResolutionJobsApiSchema)),
    jobStartTime: s.optional(s.dateTime()),
    jobEndTime: s.optional(s.dateTime()),
    jobStats: s.optional(s.lazy(() => jobStatsSchema)),
    exportingLocation: s.optional(s.lazy(() => exportingLocationSchema)),
    message: s.optional(s.string()),
    _keysMap: {
      domainName: "DomainName",
      jobId: "JobId",
      status: "Status",
      jobStartTime: "JobStartTime",
      jobEndTime: "JobEndTime",
      jobStats: "JobStats",
      exportingLocation: "ExportingLocation",
      message: "Message",
    },
  },
  { additionalProperties: s.json() },
);
