import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The reason for the current status of the upload job. Possible reasons: VALIDATION_FAILURE: The
 * upload job has encountered an error or issue and was unable to complete the profile data
 * ingestion. INTERNAL_FAILURE: Failure caused from service side
 */
export const StatusReason = {
  ValidationFailure: "VALIDATION_FAILURE",
  InternalFailure: "INTERNAL_FAILURE",
} as const;
export type StatusReason = (typeof StatusReason)[keyof typeof StatusReason] | (string & {});

export const statusReasonSchema: EnumSchema<StatusReason> = s.enumOf<StatusReason>(StatusReason);
