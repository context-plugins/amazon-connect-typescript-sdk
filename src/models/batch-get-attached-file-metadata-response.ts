import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attachedFileErrorSchema, type AttachedFileError } from "./attached-file-error.js";
import { attachedFileSchema, type AttachedFile } from "./attached-file.js";

export type BatchGetAttachedFileMetadataResponse = {
  /** List of attached files that were successfully retrieved. */
  files?: AttachedFile[];
  /** List of errors of attached files that could not be retrieved. */
  errors?: AttachedFileError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchGetAttachedFileMetadataResponseSchema: Schema<BatchGetAttachedFileMetadataResponse> =
  s.object<BatchGetAttachedFileMetadataResponse>(
    {
      files: s.optional(s.array(s.lazy(() => attachedFileSchema))),
      errors: s.optional(s.array(s.lazy(() => attachedFileErrorSchema))),
      _keysMap: {
        files: "Files",
        errors: "Errors",
      },
    },
    { additionalProperties: s.json() },
  );
