import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { uploadMetadataSchema, type UploadMetadata } from "./upload-metadata.js";

export type StartAttachmentUploadResponse = {
  /** A unique identifier for the attachment. */
  attachmentId?: string;
  uploadMetadata?: UploadMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAttachmentUploadResponseSchema: Schema<StartAttachmentUploadResponse> =
  s.object<StartAttachmentUploadResponse>(
    {
      attachmentId: s.optional(s.string()),
      uploadMetadata: s.optional(s.lazy(() => uploadMetadataSchema)),
      _keysMap: {
        attachmentId: "AttachmentId",
        uploadMetadata: "UploadMetadata",
      },
    },
    { additionalProperties: s.json() },
  );
