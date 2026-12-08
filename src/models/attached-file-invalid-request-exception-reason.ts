import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reason why the StartAttachedFiledUpload request was invalid. */
export const AttachedFileInvalidRequestExceptionReason = {
  InvalidFileSize: "INVALID_FILE_SIZE",
  InvalidFileType: "INVALID_FILE_TYPE",
  InvalidFileName: "INVALID_FILE_NAME",
} as const;
export type AttachedFileInvalidRequestExceptionReason =
  | (typeof AttachedFileInvalidRequestExceptionReason)[keyof typeof AttachedFileInvalidRequestExceptionReason]
  | (string & {});

export const attachedFileInvalidRequestExceptionReasonSchema: EnumSchema<AttachedFileInvalidRequestExceptionReason> =
  s.enumOf<AttachedFileInvalidRequestExceptionReason>(AttachedFileInvalidRequestExceptionReason);
