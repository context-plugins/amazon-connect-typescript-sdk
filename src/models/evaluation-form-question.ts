import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  evaluationFormItemEnablementConfigurationSchema,
  type EvaluationFormItemEnablementConfiguration,
} from "./evaluation-form-item-enablement-configuration.js";
import {
  evaluationFormMetricConfigurationSchema,
  type EvaluationFormMetricConfiguration,
} from "./evaluation-form-metric-configuration.js";
import {
  evaluationFormQuestionScoringConfigurationSchema,
  type EvaluationFormQuestionScoringConfiguration,
} from "./evaluation-form-question-scoring-configuration.js";
import {
  evaluationFormQuestionTypePropertiesSchema,
  type EvaluationFormQuestionTypeProperties,
} from "./evaluation-form-question-type-properties.js";
import { questionTypeSchema, type QuestionType } from "./question-type.js";

export type EvaluationFormQuestion = {
  /** The title of the question. */
  title: string;
  /** The instructions of the section. */
  instructions?: string;
  /** The identifier of the question. An identifier must be unique within the evaluation form. */
  refId: string;
  /** The flag to enable not applicable answers to the question. */
  notApplicableEnabled?: boolean;
  /** The type of the question. */
  questionType: QuestionType;
  /** Exactly one member is set. */
  questionTypeProperties?: EvaluationFormQuestionTypeProperties;
  enablement?: EvaluationFormItemEnablementConfiguration;
  /** The scoring weight of the section. */
  weight?: number;
  scoringConfiguration?: EvaluationFormQuestionScoringConfiguration;
  metricConfiguration?: EvaluationFormMetricConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const evaluationFormQuestionSchema: Schema<EvaluationFormQuestion> = s.object<EvaluationFormQuestion>(
  {
    title: s.string(),
    instructions: s.optional(s.string()),
    refId: s.string(),
    notApplicableEnabled: s.optional(s.boolean()),
    questionType: questionTypeSchema,
    questionTypeProperties: s.optional(s.lazy(() => evaluationFormQuestionTypePropertiesSchema)),
    enablement: s.optional(s.lazy(() => evaluationFormItemEnablementConfigurationSchema)),
    weight: s.optional(s.float64()),
    scoringConfiguration: s.optional(s.lazy(() => evaluationFormQuestionScoringConfigurationSchema)),
    metricConfiguration: s.optional(s.lazy(() => evaluationFormMetricConfigurationSchema)),
    _keysMap: {
      title: "Title",
      instructions: "Instructions",
      refId: "RefId",
      notApplicableEnabled: "NotApplicableEnabled",
      questionType: "QuestionType",
      questionTypeProperties: "QuestionTypeProperties",
      enablement: "Enablement",
      weight: "Weight",
      scoringConfiguration: "ScoringConfiguration",
      metricConfiguration: "MetricConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
