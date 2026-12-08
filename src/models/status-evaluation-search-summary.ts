import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the evaluation. */
export const StatusEvaluationSearchSummary = {
  Draft: "DRAFT",
  Submitted: "SUBMITTED",
  ReviewRequested: "REVIEW_REQUESTED",
  UnderReview: "UNDER_REVIEW",
} as const;
export type StatusEvaluationSearchSummary =
  | (typeof StatusEvaluationSearchSummary)[keyof typeof StatusEvaluationSearchSummary]
  | (string & {});

export const statusEvaluationSearchSummarySchema: EnumSchema<StatusEvaluationSearchSummary> =
  s.enumOf<StatusEvaluationSearchSummary>(StatusEvaluationSearchSummary);
