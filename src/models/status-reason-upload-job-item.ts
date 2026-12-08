import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The reason for the current status of the upload job. */
export const StatusReasonUploadJobItem = {
  ValidationFailure: "VALIDATION_FAILURE",
  InternalFailure: "INTERNAL_FAILURE",
} as const;
export type StatusReasonUploadJobItem =
  | (typeof StatusReasonUploadJobItem)[keyof typeof StatusReasonUploadJobItem]
  | (string & {});

export const statusReasonUploadJobItemSchema: EnumSchema<StatusReasonUploadJobItem> =
  s.enumOf<StatusReasonUploadJobItem>(StatusReasonUploadJobItem);
