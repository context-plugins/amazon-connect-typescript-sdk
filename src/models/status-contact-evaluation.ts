import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the evaluation. */
export const StatusContactEvaluation = {
  Complete: "COMPLETE",
  InProgress: "IN_PROGRESS",
  Deleted: "DELETED",
} as const;
export type StatusContactEvaluation =
  | (typeof StatusContactEvaluation)[keyof typeof StatusContactEvaluation]
  | (string & {});

export const statusContactEvaluationSchema: EnumSchema<StatusContactEvaluation> =
  s.enumOf<StatusContactEvaluation>(StatusContactEvaluation);
