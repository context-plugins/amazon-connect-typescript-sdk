import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { objectTypeFieldSchema, type ObjectTypeField } from "./object-type-field.js";
import { resultsSummarySchema, type ResultsSummary } from "./results-summary.js";
import {
  statusAmazonConnectServiceUploadJobsApiSchema,
  type StatusAmazonConnectServiceUploadJobsApi,
} from "./status-amazon-connect-service-upload-jobs-api.js";
import { statusReasonSchema, type StatusReason } from "./status-reason.js";

export type GetUploadJobResponse = {
  /** The unique identifier of the upload job. */
  jobId?: string;
  /** The unique name of the upload job. Could be a file name to identify the upload job. */
  displayName?: string;
  /**
   * The status describing the status for the upload job. The following are Valid Values: CREATED:
   * The upload job has been created, but has not started processing yet. IN_PROGRESS: The upload
   * job is currently in progress, ingesting and processing the profile data. PARTIALLY_SUCCEEDED:
   * The upload job has successfully completed the ingestion and processing of all profile data.
   * SUCCEEDED: The upload job has successfully completed the ingestion and processing of all
   * profile data. FAILED: The upload job has failed to complete. STOPPED: The upload job has been
   * manually stopped or terminated before comple
   */
  status?: StatusAmazonConnectServiceUploadJobsApi;
  /**
   * The reason for the current status of the upload job. Possible reasons: VALIDATION_FAILURE: The
   * upload job has encountered an error or issue and was unable to complete the profile data
   * ingestion. INTERNAL_FAILURE: Failure caused from service side
   */
  statusReason?: StatusReason;
  /** The timestamp when the upload job was created. */
  createdAt?: Date;
  /** The timestamp when the upload job was completed. */
  completedAt?: Date;
  /** The mapping between CSV Columns and Profile Object attributes for the upload job. */
  fields?: Record<string, ObjectTypeField>;
  /** The unique key columns used for de-duping the keys in the upload job. */
  uniqueKey?: string;
  resultsSummary?: ResultsSummary;
  /** The expiry duration for the profiles ingested with the upload job. */
  dataExpiry?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getUploadJobResponseSchema: Schema<GetUploadJobResponse> = s.object<GetUploadJobResponse>(
  {
    jobId: s.optional(s.string()),
    displayName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAmazonConnectServiceUploadJobsApiSchema)),
    statusReason: s.optional(s.lazy(() => statusReasonSchema)),
    createdAt: s.optional(s.dateTime()),
    completedAt: s.optional(s.dateTime()),
    fields: s.optional(
      s.record(
        s.string(),
        s.lazy(() => objectTypeFieldSchema),
      ),
    ),
    uniqueKey: s.optional(s.string()),
    resultsSummary: s.optional(s.lazy(() => resultsSummarySchema)),
    dataExpiry: s.optional(s.int()),
    _keysMap: {
      jobId: "JobId",
      displayName: "DisplayName",
      status: "Status",
      statusReason: "StatusReason",
      createdAt: "CreatedAt",
      completedAt: "CompletedAt",
      fields: "Fields",
      uniqueKey: "UniqueKey",
      resultsSummary: "ResultsSummary",
      dataExpiry: "DataExpiry",
    },
  },
  { additionalProperties: s.json() },
);
