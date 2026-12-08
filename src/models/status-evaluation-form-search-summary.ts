import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the evaluation form. */
export const StatusEvaluationFormSearchSummary = {
  Draft: "DRAFT",
  Active: "ACTIVE",
} as const;
export type StatusEvaluationFormSearchSummary =
  | (typeof StatusEvaluationFormSearchSummary)[keyof typeof StatusEvaluationFormSearchSummary]
  | (string & {});

export const statusEvaluationFormSearchSummarySchema: EnumSchema<StatusEvaluationFormSearchSummary> =
  s.enumOf<StatusEvaluationFormSearchSummary>(StatusEvaluationFormSearchSummary);
