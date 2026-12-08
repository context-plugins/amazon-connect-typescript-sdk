import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createdByInfoSchema, type CreatedByInfo } from "./created-by-info.js";
import { fileStatusSchema, type FileStatus } from "./file-status.js";
import { uploadUrlMetadataSchema, type UploadUrlMetadata } from "./upload-url-metadata.js";

export type StartAttachedFileUploadResponse = {
  /** The unique identifier of the attached file resource (ARN). */
  fileArn?: string;
  /** The unique identifier of the attached file resource. */
  fileId?: string;
  /**
   * The time of Creation of the file resource as an ISO timestamp. It's specified in ISO 8601
   * format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2024-05-03T02:41:28.172Z.
   */
  creationTime?: string;
  /** The current status of the attached file. */
  fileStatus?: FileStatus;
  /** Exactly one member is set. */
  createdBy?: CreatedByInfo;
  uploadUrlMetadata?: UploadUrlMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAttachedFileUploadResponseSchema: Schema<StartAttachedFileUploadResponse> =
  s.object<StartAttachedFileUploadResponse>(
    {
      fileArn: s.optional(s.string()),
      fileId: s.optional(s.string()),
      creationTime: s.optional(s.string()),
      fileStatus: s.optional(s.lazy(() => fileStatusSchema)),
      createdBy: s.optional(s.lazy(() => createdByInfoSchema)),
      uploadUrlMetadata: s.optional(s.lazy(() => uploadUrlMetadataSchema)),
      _keysMap: {
        fileArn: "FileArn",
        fileId: "FileId",
        creationTime: "CreationTime",
        fileStatus: "FileStatus",
        createdBy: "CreatedBy",
        uploadUrlMetadata: "UploadUrlMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
