import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { createdByInfoSchema, type CreatedByInfo } from "./created-by-info.js";
import {
  fileUseCaseTypeAttachedFilesRequestSchema,
  type FileUseCaseTypeAttachedFilesRequest,
} from "./file-use-case-type-attached-files-request.js";

export type AttachedFilesRequestStartAttachedFileUpload = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If not provided, the Amazon Web Services SDK populates this field. For more information about
   * idempotency, see Making retries safe with idempotent APIs.
   */
  clientToken?: string;
  /** A case-sensitive name of the attached file being uploaded. */
  fileName: string;
  /** The size of the attached file in bytes. */
  fileSizeInBytes: number;
  /**
   * Optional override for the expiry of the pre-signed S3 URL in seconds. The default value is 300.
   */
  urlExpiryInSeconds?: number;
  /** The use case for the file. Only ATTACHMENTS are supported. */
  fileUseCaseType: FileUseCaseTypeAttachedFilesRequest;
  /** Exactly one member is set. */
  createdBy?: CreatedByInfo;
  /**
   * The tags used to organize, track, or control access for this resource. For example, { "Tags":
   * {"key1":"value1", "key2":"value2"} }.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedFilesRequestStartAttachedFileUploadSchema: Schema<AttachedFilesRequestStartAttachedFileUpload> =
  s.object<AttachedFilesRequestStartAttachedFileUpload>(
    {
      clientToken: s.optional(s.string()),
      fileName: s.string(),
      fileSizeInBytes: s.int(),
      urlExpiryInSeconds: s.optional(s.int()),
      fileUseCaseType: fileUseCaseTypeAttachedFilesRequestSchema,
      createdBy: s.optional(s.lazy(() => createdByInfoSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
      _keysMap: {
        clientToken: "ClientToken",
        fileName: "FileName",
        fileSizeInBytes: "FileSizeInBytes",
        urlExpiryInSeconds: "UrlExpiryInSeconds",
        fileUseCaseType: "FileUseCaseType",
        createdBy: "CreatedBy",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
