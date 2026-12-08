import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusReasonUploadJobItemSchema,
  type StatusReasonUploadJobItem,
} from "./status-reason-upload-job-item.js";
import { statusUploadJobItemSchema, type StatusUploadJobItem } from "./status-upload-job-item.js";

export type UploadJobItem = {
  /** The unique identifier of the upload job. */
  jobId?: string;
  /** The name of the upload job. */
  displayName?: string;
  /** The current status of the upload job. */
  status?: StatusUploadJobItem;
  /** The reason for the current status of the upload job. */
  statusReason?: StatusReasonUploadJobItem;
  /** The timestamp when the upload job was created. */
  createdAt?: Date;
  /** The timestamp when the upload job was completed. */
  completedAt?: Date;
  /** The expiry duration for the profiles ingested with the upload job. */
  dataExpiry?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const uploadJobItemSchema: Schema<UploadJobItem> = s.object<UploadJobItem>(
  {
    jobId: s.optional(s.string()),
    displayName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusUploadJobItemSchema)),
    statusReason: s.optional(s.lazy(() => statusReasonUploadJobItemSchema)),
    createdAt: s.optional(s.dateTime()),
    completedAt: s.optional(s.dateTime()),
    dataExpiry: s.optional(s.int()),
    _keysMap: {
      jobId: "JobId",
      displayName: "DisplayName",
      status: "Status",
      statusReason: "StatusReason",
      createdAt: "CreatedAt",
      completedAt: "CompletedAt",
      dataExpiry: "DataExpiry",
    },
  },
  { additionalProperties: s.json() },
);
