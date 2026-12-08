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

export type EvaluationFormSingleSelectQuestionOption = {
  /** The identifier of the answer option. An identifier must be unique within the question. */
  refId: string;
  /** The title of the answer option. */
  text: string;
  /** The score assigned to the answer option. */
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

export const evaluationFormSingleSelectQuestionOptionSchema: Schema<EvaluationFormSingleSelectQuestionOption> =
  s.object<EvaluationFormSingleSelectQuestionOption>(
    {
      refId: s.string(),
      text: s.string(),
      score: s.optional(s.int()),
      automaticFail: s.optional(s.boolean()),
      automaticFailConfiguration: s.optional(s.lazy(() => automaticFailConfigurationSchema)),
      pointsConfiguration: s.optional(s.lazy(() => questionOptionPointsConfigurationSchema)),
      _keysMap: {
        refId: "RefId",
        text: "Text",
        score: "Score",
        automaticFail: "AutomaticFail",
        automaticFailConfiguration: "AutomaticFailConfiguration",
        pointsConfiguration: "PointsConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
