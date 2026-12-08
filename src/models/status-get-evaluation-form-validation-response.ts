import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the validation process. Valid values: IN_PROGRESS, COMPLETED, FAILED. */
export const StatusGetEvaluationFormValidationResponse = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusGetEvaluationFormValidationResponse =
  | (typeof StatusGetEvaluationFormValidationResponse)[keyof typeof StatusGetEvaluationFormValidationResponse]
  | (string & {});

export const statusGetEvaluationFormValidationResponseSchema: EnumSchema<StatusGetEvaluationFormValidationResponse> =
  s.enumOf<StatusGetEvaluationFormValidationResponse>(StatusGetEvaluationFormValidationResponse);
