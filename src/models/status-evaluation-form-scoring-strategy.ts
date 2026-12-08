import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scoring status of the evaluation form. */
export const StatusEvaluationFormScoringStrategy = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatusEvaluationFormScoringStrategy =
  | (typeof StatusEvaluationFormScoringStrategy)[keyof typeof StatusEvaluationFormScoringStrategy]
  | (string & {});

export const statusEvaluationFormScoringStrategySchema: EnumSchema<StatusEvaluationFormScoringStrategy> =
  s.enumOf<StatusEvaluationFormScoringStrategy>(StatusEvaluationFormScoringStrategy);
