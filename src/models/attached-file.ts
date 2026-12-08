import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createdByInfoSchema, type CreatedByInfo } from "./created-by-info.js";
import { fileStatusSchema, type FileStatus } from "./file-status.js";
import { fileUseCaseTypeSchema, type FileUseCaseType } from "./file-use-case-type.js";

export type AttachedFile = {
  /**
   * The time of Creation of the file resource as an ISO timestamp. It's specified in ISO 8601
   * format: yyyy-MM-ddThh:mm:ss.SSSZ. For example, 2024-05-03T02:41:28.172Z.
   */
  creationTime: string;
  /** The unique identifier of the attached file resource (ARN). */
  fileArn: string;
  /** The unique identifier of the attached file resource. */
  fileId: string;
  /** A case-sensitive name of the attached file being uploaded. */
  fileName: string;
  /** The size of the attached file in bytes. */
  fileSizeInBytes: number;
  /** The current status of the attached file. */
  fileStatus: FileStatus;
  /** Exactly one member is set. */
  createdBy?: CreatedByInfo;
  /** The use case for the file. */
  fileUseCaseType?: FileUseCaseType;
  /**
   * The resource to which the attached file is (being) uploaded to. The supported resources are
   * Cases, Email, and Task. This value must be a valid ARN.
   */
  associatedResourceArn?: string;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedFileSchema: Schema<AttachedFile> = s.object<AttachedFile>(
  {
    creationTime: s.string(),
    fileArn: s.string(),
    fileId: s.string(),
    fileName: s.string(),
    fileSizeInBytes: s.int(),
    fileStatus: fileStatusSchema,
    createdBy: s.optional(s.lazy(() => createdByInfoSchema)),
    fileUseCaseType: s.optional(s.lazy(() => fileUseCaseTypeSchema)),
    associatedResourceArn: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    _keysMap: {
      creationTime: "CreationTime",
      fileArn: "FileArn",
      fileId: "FileId",
      fileName: "FileName",
      fileSizeInBytes: "FileSizeInBytes",
      fileStatus: "FileStatus",
      createdBy: "CreatedBy",
      fileUseCaseType: "FileUseCaseType",
      associatedResourceArn: "AssociatedResourceArn",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
