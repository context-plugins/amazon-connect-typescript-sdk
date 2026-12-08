import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createdByInfoSchema, type CreatedByInfo } from "./created-by-info.js";
import { downloadUrlMetadataSchema, type DownloadUrlMetadata } from "./download-url-metadata.js";
import { fileStatusSchema, type FileStatus } from "./file-status.js";
import { fileUseCaseTypeSchema, type FileUseCaseType } from "./file-use-case-type.js";

export type GetAttachedFileResponse = {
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
  /** A case-sensitive name of the attached file being uploaded. */
  fileName?: string;
  /** The size of the attached file in bytes. */
  fileSizeInBytes: number;
  /**
   * The resource to which the attached file is (being) uploaded to. The supported resources are
   * Cases, Email, and Task.
   */
  associatedResourceArn?: string;
  /** The use case for the file. */
  fileUseCaseType?: FileUseCaseType;
  /** Exactly one member is set. */
  createdBy?: CreatedByInfo;
  downloadUrlMetadata?: DownloadUrlMetadata;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAttachedFileResponseSchema: Schema<GetAttachedFileResponse> =
  s.object<GetAttachedFileResponse>(
    {
      fileArn: s.optional(s.string()),
      fileId: s.optional(s.string()),
      creationTime: s.optional(s.string()),
      fileStatus: s.optional(s.lazy(() => fileStatusSchema)),
      fileName: s.optional(s.string()),
      fileSizeInBytes: s.int(),
      associatedResourceArn: s.optional(s.string()),
      fileUseCaseType: s.optional(s.lazy(() => fileUseCaseTypeSchema)),
      createdBy: s.optional(s.lazy(() => createdByInfoSchema)),
      downloadUrlMetadata: s.optional(s.lazy(() => downloadUrlMetadataSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        fileArn: "FileArn",
        fileId: "FileId",
        creationTime: "CreationTime",
        fileStatus: "FileStatus",
        fileName: "FileName",
        fileSizeInBytes: "FileSizeInBytes",
        associatedResourceArn: "AssociatedResourceArn",
        fileUseCaseType: "FileUseCaseType",
        createdBy: "CreatedBy",
        downloadUrlMetadata: "DownloadUrlMetadata",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
