import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the contact auto-evaluation. */
export const AutoEvaluationStatus = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type AutoEvaluationStatus =
  | (typeof AutoEvaluationStatus)[keyof typeof AutoEvaluationStatus]
  | (string & {});

export const autoEvaluationStatusSchema: EnumSchema<AutoEvaluationStatus> =
  s.enumOf<AutoEvaluationStatus>(AutoEvaluationStatus);
