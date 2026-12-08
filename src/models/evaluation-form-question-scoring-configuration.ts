import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormScoreThresholdSchema,
  type EvaluationFormScoreThreshold,
} from "./evaluation-form-score-threshold.js";
import {
  questionPointsConfigurationSchema,
  type QuestionPointsConfiguration,
} from "./question-points-configuration.js";

export type EvaluationFormQuestionScoringConfiguration = {
  pointsConfiguration?: QuestionPointsConfiguration;
  /** The flag to exclude the question from scoring. */
  isExcludedFromScoring?: boolean;
  /** The score thresholds for performance categories. */
  scoreThresholds?: EvaluationFormScoreThreshold[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormQuestionScoringConfigurationSchema: Schema<EvaluationFormQuestionScoringConfiguration> =
  s.object<EvaluationFormQuestionScoringConfiguration>(
    {
      pointsConfiguration: s.optional(s.lazy(() => questionPointsConfigurationSchema)),
      isExcludedFromScoring: s.optional(s.boolean()),
      scoreThresholds: s.optional(s.array(s.lazy(() => evaluationFormScoreThresholdSchema))),
      _keysMap: {
        pointsConfiguration: "PointsConfiguration",
        isExcludedFromScoring: "IsExcludedFromScoring",
        scoreThresholds: "ScoreThresholds",
      },
    },
    { additionalProperties: s.json() },
  );
