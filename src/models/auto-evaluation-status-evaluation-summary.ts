import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the contact auto evaluation. */
export const AutoEvaluationStatusEvaluationSummary = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Succeeded: "SUCCEEDED",
} as const;
export type AutoEvaluationStatusEvaluationSummary =
  | (typeof AutoEvaluationStatusEvaluationSummary)[keyof typeof AutoEvaluationStatusEvaluationSummary]
  | (string & {});

export const autoEvaluationStatusEvaluationSummarySchema: EnumSchema<AutoEvaluationStatusEvaluationSummary> =
  s.enumOf<AutoEvaluationStatusEvaluationSummary>(AutoEvaluationStatusEvaluationSummary);
