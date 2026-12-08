import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoMergingSchema, type AutoMerging } from "./auto-merging.js";
import { exportingLocationSchema, type ExportingLocation } from "./exporting-location.js";
import { jobStatsSchema, type JobStats } from "./job-stats.js";
import {
  statusAmazonConnectServiceIdentityResolutionJobsApiSchema,
  type StatusAmazonConnectServiceIdentityResolutionJobsApi,
} from "./status-amazon-connect-service-identity-resolution-jobs-api.js";

export type GetIdentityResolutionJobResponse = {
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
  /** The error messages that are generated when the Identity Resolution Job runs. */
  message?: string;
  /** The timestamp of when the Identity Resolution Job was started or will be started. */
  jobStartTime?: Date;
  /** The timestamp of when the Identity Resolution Job was completed. */
  jobEndTime?: Date;
  /** The timestamp of when the Identity Resolution Job was most recently edited. */
  lastUpdatedAt?: Date;
  /** The timestamp of when the Identity Resolution Job will expire. */
  jobExpirationTime?: Date;
  autoMerging?: AutoMerging;
  exportingLocation?: ExportingLocation;
  jobStats?: JobStats;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIdentityResolutionJobResponseSchema: Schema<GetIdentityResolutionJobResponse> =
  s.object<GetIdentityResolutionJobResponse>(
    {
      domainName: s.optional(s.string()),
      jobId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAmazonConnectServiceIdentityResolutionJobsApiSchema)),
      message: s.optional(s.string()),
      jobStartTime: s.optional(s.dateTime()),
      jobEndTime: s.optional(s.dateTime()),
      lastUpdatedAt: s.optional(s.dateTime()),
      jobExpirationTime: s.optional(s.dateTime()),
      autoMerging: s.optional(s.lazy(() => autoMergingSchema)),
      exportingLocation: s.optional(s.lazy(() => exportingLocationSchema)),
      jobStats: s.optional(s.lazy(() => jobStatsSchema)),
      _keysMap: {
        domainName: "DomainName",
        jobId: "JobId",
        status: "Status",
        message: "Message",
        jobStartTime: "JobStartTime",
        jobEndTime: "JobEndTime",
        lastUpdatedAt: "LastUpdatedAt",
        jobExpirationTime: "JobExpirationTime",
        autoMerging: "AutoMerging",
        exportingLocation: "ExportingLocation",
        jobStats: "JobStats",
      },
    },
    { additionalProperties: s.json() },
  );
