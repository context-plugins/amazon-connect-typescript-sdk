import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttachedFileError = {
  /** Status code describing the failure. */
  errorCode?: string;
  /** Why the attached file couldn't be retrieved. */
  errorMessage?: string;
  /** The unique identifier of the attached file resource. */
  fileId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attachedFileErrorSchema: Schema<AttachedFileError> = s.object<AttachedFileError>(
  {
    errorCode: s.optional(s.string()),
    errorMessage: s.optional(s.string()),
    fileId: s.optional(s.string()),
    _keysMap: {
      errorCode: "ErrorCode",
      errorMessage: "ErrorMessage",
      fileId: "FileId",
    },
  },
  { additionalProperties: s.json() },
);
