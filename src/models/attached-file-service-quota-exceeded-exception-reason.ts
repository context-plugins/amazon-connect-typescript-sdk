import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Total file size of all files or total number of files exceeds the service quota */
export const AttachedFileServiceQuotaExceededExceptionReason = {
  TotalFileSizeExceeded: "TOTAL_FILE_SIZE_EXCEEDED",
  TotalFileCountExceeded: "TOTAL_FILE_COUNT_EXCEEDED",
} as const;
export type AttachedFileServiceQuotaExceededExceptionReason =
  | (typeof AttachedFileServiceQuotaExceededExceptionReason)[keyof typeof AttachedFileServiceQuotaExceededExceptionReason]
  | (string & {});

export const attachedFileServiceQuotaExceededExceptionReasonSchema: EnumSchema<AttachedFileServiceQuotaExceededExceptionReason> =
  s.enumOf<AttachedFileServiceQuotaExceededExceptionReason>(AttachedFileServiceQuotaExceededExceptionReason);
