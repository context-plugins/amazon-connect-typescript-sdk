import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormScoreThresholdSchema,
  type EvaluationFormScoreThreshold,
} from "./evaluation-form-score-threshold.js";
import { modeSchema, type Mode } from "./mode.js";
import {
  statusEvaluationFormScoringStrategySchema,
  type StatusEvaluationFormScoringStrategy,
} from "./status-evaluation-form-scoring-strategy.js";

export type EvaluationFormScoringStrategy = {
  /** The scoring mode of the evaluation form. */
  mode: Mode;
  /** The scoring status of the evaluation form. */
  status: StatusEvaluationFormScoringStrategy;
  /** The score thresholds for performance categories. */
  scoreThresholds?: EvaluationFormScoreThreshold[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormScoringStrategySchema: Schema<EvaluationFormScoringStrategy> =
  s.object<EvaluationFormScoringStrategy>(
    {
      mode: modeSchema,
      status: statusEvaluationFormScoringStrategySchema,
      scoreThresholds: s.optional(s.array(s.lazy(() => evaluationFormScoreThresholdSchema))),
      _keysMap: {
        mode: "Mode",
        status: "Status",
        scoreThresholds: "ScoreThresholds",
      },
    },
    { additionalProperties: s.json() },
  );
