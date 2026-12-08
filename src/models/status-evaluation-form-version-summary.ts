import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the evaluation form. */
export const StatusEvaluationFormVersionSummary = {
  Draft: "DRAFT",
  Active: "ACTIVE",
} as const;
export type StatusEvaluationFormVersionSummary =
  | (typeof StatusEvaluationFormVersionSummary)[keyof typeof StatusEvaluationFormVersionSummary]
  | (string & {});

export const statusEvaluationFormVersionSummarySchema: EnumSchema<StatusEvaluationFormVersionSummary> =
  s.enumOf<StatusEvaluationFormVersionSummary>(StatusEvaluationFormVersionSummary);
