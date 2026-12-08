import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  automaticFailConfigurationSchema,
  type AutomaticFailConfiguration,
} from "./automatic-fail-configuration.js";
import {
  questionOptionPointsConfigurationSchema,
  type QuestionOptionPointsConfiguration,
} from "./question-option-points-configuration.js";

export type EvaluationFormNumericQuestionOption = {
  /** The minimum answer value of the range option. */
  minValue: number;
  /** The maximum answer value of the range option. */
  maxValue: number;
  /** The score assigned to answer values within the range option. */
  score?: number;
  /**
   * The flag to mark the option as automatic fail. If an automatic fail answer is provided, the
   * overall evaluation gets a score of 0.
   */
  automaticFail?: boolean;
  automaticFailConfiguration?: AutomaticFailConfiguration;
  pointsConfiguration?: QuestionOptionPointsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormNumericQuestionOptionSchema: Schema<EvaluationFormNumericQuestionOption> =
  s.object<EvaluationFormNumericQuestionOption>(
    {
      minValue: s.int(),
      maxValue: s.int(),
      score: s.optional(s.int()),
      automaticFail: s.optional(s.boolean()),
      automaticFailConfiguration: s.optional(s.lazy(() => automaticFailConfigurationSchema)),
      pointsConfiguration: s.optional(s.lazy(() => questionOptionPointsConfigurationSchema)),
      _keysMap: {
        minValue: "MinValue",
        maxValue: "MaxValue",
        score: "Score",
        automaticFail: "AutomaticFail",
        automaticFailConfiguration: "AutomaticFailConfiguration",
        pointsConfiguration: "PointsConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
